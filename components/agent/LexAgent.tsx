"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Sparkles, X, Mic, ArrowUp, Volume2, VolumeX } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };
type Phase = "idle" | "listening" | "thinking" | "speaking";

const GREETING =
  "Hi, I'm Lex, CodeLexer's AI guide. Tell me what you're building, or the problem you're facing, and I'll show you how we'd solve it. You can talk to me, or type below.";

const QUICK = [
  "I want to build a new product",
  "I need an AI feature",
  "Modernise a legacy system",
];

/**
 * Split a reply into speak-friendly chunks so the first sentence can start
 * playing while the rest are still being synthesised. The first chunk is a
 * single sentence (fast to generate); tiny fragments merge into the previous.
 */
function chunkForSpeech(text: string): string[] {
  const parts = text.match(/[^.!?…]+[.!?…]+|\S[^.!?…]*$/g) || [text];
  const out: string[] = [];
  for (const raw of parts) {
    const s = raw.trim();
    if (!s) continue;
    if (out.length > 0 && out[out.length - 1].length < 36) {
      out[out.length - 1] = `${out[out.length - 1]} ${s}`;
    } else {
      out.push(s);
    }
  }
  return out.length ? out : [text];
}

// Pin the overlay to a dark palette so it reads in either site theme.
const darkScope = {
  "--bg": "#08090C", "--bg-1": "#0C0E13", "--bg-2": "#12151B", "--bg-3": "#171B23",
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0", "--tok-str": "#7EE0B8", "--tok-kw": "#E07CC8",
  color: "#EEF1F6",
} as CSSProperties;

export function LexAgent() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [voiceOn, setVoiceOn] = useState(true);
  const [sttOn, setSttOn] = useState(false);

  const busyRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const greetedRef = useRef(false);
  const voiceOnRef = useRef(voiceOn);
  voiceOnRef.current = voiceOn;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ttsModeRef = useRef<"auto" | "browser">("auto");
  const markRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const acRef = useRef<AudioContext | null>(null);
  const speakSeqRef = useRef(0);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    setSttOn(!!(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const stopSpeaking = useCallback(() => {
    speakSeqRef.current++; // invalidate any in-flight sentence queue
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
    cancelAnimationFrame(rafRef.current);
    markRef.current?.style.setProperty("--amp", "0");
    setPulse(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    try { acRef.current?.close(); } catch {}
    acRef.current = null;
  }, []);

  // Browser voice, last-resort fallback. Picks the most natural voice available.
  const browserSpeak = useCallback((clean: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 0.98;
    u.pitch = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const score = (v: SpeechSynthesisVoice) => {
      const n = v.name.toLowerCase();
      let s = 0;
      if (/natural|neural|premium|enhanced/.test(n)) s += 6;
      if (/google/.test(n)) s += 4;
      if (/samantha|aria|jenny|sonia|libby|ava|nova|serena/.test(n)) s += 3;
      if (v.localService === false) s += 1;
      return s;
    };
    const best = voices
      .filter((v) => v.lang.toLowerCase().startsWith("en"))
      .sort((a, b) => score(b) - score(a))[0];
    if (best) u.voice = best;
    u.onstart = () => { setPhase("speaking"); setPulse(true); };
    u.onend = () => {
      setPulse(false);
      if (window.speechSynthesis && !window.speechSynthesis.speaking) setPhase((p) => (p === "speaking" ? "idle" : p));
    };
    window.speechSynthesis.speak(u);
  }, []);

  // Fetch one chunk of speech. Returns an object URL, or null (and flips to
  // the browser voice) when no server voice provider is available.
  const fetchTts = useCallback(async (text: string): Promise<string | null> => {
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("audio")) return URL.createObjectURL(await res.blob());
      ttsModeRef.current = "browser"; // 503, no provider
      return null;
    } catch {
      ttsModeRef.current = "browser";
      return null;
    }
  }, []);

  // Play one audio URL, driving the mark from its amplitude. Resolves true if
  // it actually played, false if autoplay was blocked (→ browser fallback).
  const playUrl = useCallback((url: string, seq: number) => new Promise<boolean>((resolve) => {
    if (seq !== speakSeqRef.current || !voiceOnRef.current) { URL.revokeObjectURL(url); resolve(true); return; }
    const a = new Audio(url);
    audioRef.current = a;
    let analyser: AnalyserNode | null = null;
    let data: Uint8Array<ArrayBuffer> | null = null;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const AC = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
      const ctx = new AC();
      acRef.current = ctx;
      const srcNode = ctx.createMediaElementSource(a);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      srcNode.connect(analyser);
      analyser.connect(ctx.destination);
      data = new Uint8Array(new ArrayBuffer(analyser.fftSize));
    } catch { analyser = null; }
    const tick = () => {
      if (analyser && data) {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; }
        markRef.current?.style.setProperty("--amp", String(Math.min(1, Math.sqrt(sum / data.length) * 3.4)));
      }
      if (audioRef.current === a && !a.paused && !a.ended) rafRef.current = requestAnimationFrame(tick);
      else markRef.current?.style.setProperty("--amp", "0");
    };
    const cleanup = () => {
      cancelAnimationFrame(rafRef.current);
      markRef.current?.style.setProperty("--amp", "0");
      try { acRef.current?.close(); } catch {}
      acRef.current = null;
      URL.revokeObjectURL(url);
      if (audioRef.current === a) audioRef.current = null;
    };
    a.onplay = () => {
      setPhase("speaking");
      acRef.current?.resume?.();
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    a.onended = () => { cleanup(); resolve(true); };
    a.onerror = () => { cleanup(); resolve(true); };
    a.play().catch(() => { cleanup(); resolve(false); });
  }), []);

  // Speak with a human voice engine (server TTS), sentence by sentence so the
  // first words are heard fast, falling back to the browser voice.
  const speak = useCallback(async (text: string) => {
    if (!voiceOnRef.current) return;
    const clean = text.replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    stopSpeaking();
    const seq = speakSeqRef.current;
    if (ttsModeRef.current === "auto") {
      const chunks = chunkForSpeech(clean);
      // Pipeline: fetch the next 1-2 chunks while the current one plays.
      const pending: (Promise<string | null> | undefined)[] = [];
      const prefetch = (i: number) => { if (i >= 0 && i < chunks.length && !pending[i]) pending[i] = fetchTts(chunks[i]); };
      prefetch(0); prefetch(1);
      let anyPlayed = false;
      for (let i = 0; i < chunks.length; i++) {
        if (seq !== speakSeqRef.current || !voiceOnRef.current) return;
        const url = await (pending[i] as Promise<string | null>);
        prefetch(i + 1); prefetch(i + 2);
        if (!url) {
          if ((ttsModeRef.current as string) === "browser" && !anyPlayed) break; // no provider → browser voice
          continue;
        }
        if (seq !== speakSeqRef.current || !voiceOnRef.current) { URL.revokeObjectURL(url); return; }
        const played = await playUrl(url, seq);
        if (!played && !anyPlayed) break; // autoplay blocked on first chunk → browser voice
        anyPlayed = true;
      }
      if (anyPlayed) {
        if (seq === speakSeqRef.current) setPhase((p) => (p === "speaking" ? "idle" : p));
        return;
      }
    }
    browserSpeak(clean);
  }, [stopSpeaking, browserSpeak, fetchTts, playUrl]);

  const send = useCallback(async (text: string) => {
    const content = text.trim();
    if (!content || busyRef.current) return;
    stopSpeaking();
    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    busyRef.current = true;
    setPhase("thinking");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) {
        let msg = "The AI guide isn't connected yet, please reach us through the contact page.";
        try { const j = await res.json(); if (j?.error) msg = j.error; } catch {}
        setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: msg }; return c; });
        speak(msg);
        setPhase("idle");
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: acc }; return c; });
      }
      if (acc.trim()) speak(acc);
      else setPhase("idle");
    } catch {
      setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: "Something went wrong on my end. Please try again." }; return c; });
      setPhase("idle");
    } finally {
      busyRef.current = false;
    }
  }, [messages, stopSpeaking, speak]);

  // Proactive greeting when opened.
  useEffect(() => {
    if (open && !greetedRef.current) {
      greetedRef.current = true;
      const t = setTimeout(() => speak(GREETING), 450);
      return () => clearTimeout(t);
    }
    if (!open) stopSpeaking();
  }, [open, speak, stopSpeaking]);

  const startListening = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    stopSpeaking();
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = "";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interim += r[0].transcript;
      }
      setInput(finalText + interim);
    };
    rec.onend = () => {
      setPhase("idle");
      recRef.current = null;
      const t = finalText.trim();
      if (t) send(t);
    };
    rec.onerror = () => { setPhase("idle"); recRef.current = null; };
    recRef.current = rec;
    setPhase("listening");
    rec.start();
  }, [stopSpeaking, send]);

  const toggleMic = () => {
    if (phase === "listening") recRef.current?.stop();
    else startListening();
  };

  const phaseLabel =
    phase === "listening" ? "Listening…" : phase === "thinking" ? "Thinking…" : phase === "speaking" ? "Speaking…" : "Ready when you are";

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Talk to Lex, the AI guide"
        className="group fixed bottom-5 right-5 z-[70] flex items-center gap-2.5 rounded-full py-2.5 pl-2.5 pr-4 text-white shadow-[0_16px_40px_-12px_var(--accent)] transition-transform hover:scale-[1.03]"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
      >
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/lex-mark.png" alt="" className="lex-spin h-6 w-6" />
          <span className="absolute inset-0 animate-ping rounded-full border border-white/40" />
        </span>
        <span className="font-mono text-[0.78rem] font-medium">Ask Lex</span>
      </button>

      {/* Immersive overlay */}
      {open ? (
        <div
          role="dialog"
          aria-label="Lex, CodeLexer AI guide"
          className="fixed inset-0 z-[90] flex flex-col overflow-hidden"
          style={darkScope}
        >
          {/* Backdrop */}
          <div aria-hidden className="absolute inset-0 -z-10"
            style={{ background: "radial-gradient(80vw 80vh at 50% 30%, #12131E, #08090C 72%)" }} />
          <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.4]"
            style={{
              background: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
              backgroundSize: "46px 46px",
              maskImage: "radial-gradient(70vw 70vh at 50% 35%, #000, transparent 78%)",
              WebkitMaskImage: "radial-gradient(70vw 70vh at 50% 35%, #000, transparent 78%)",
            }} />

          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 sm:px-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/lex-mark.png" alt="" className="h-8 w-8" />
            <div className="leading-tight">
              <p className="font-display text-[0.95rem] font-semibold text-ink">Lex</p>
              <p className="font-mono text-[0.64rem] text-ink-3">CodeLexer AI guide</p>
            </div>
            <button type="button" onClick={() => setVoiceOn((v) => { if (v) stopSpeaking(); return !v; })}
              aria-label={voiceOn ? "Mute voice" : "Unmute voice"}
              className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-accent hover:text-ink">
              {voiceOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-accent hover:text-ink">
              <X size={16} />
            </button>
          </div>

          {/* Orb */}
          <div className="relative flex flex-col items-center pt-2">
            <div className="relative grid h-56 w-56 place-items-center">
              {/* framing rings */}
              <span aria-hidden className="absolute h-52 w-52 rounded-full border" style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, transparent)" }} />
              <span aria-hidden className="absolute h-44 w-44 rounded-full border" style={{ borderColor: "color-mix(in srgb, var(--accent) 28%, transparent)" }} />
              {/* active-state ripples */}
              {phase === "listening" || phase === "speaking"
                ? [0, 1, 2].map((i) => (
                    <span key={i} aria-hidden className="orb-ripple absolute h-36 w-36 rounded-full border"
                      style={{ borderColor: "var(--accent)", animationDelay: `${i * 0.6}s` }} />
                  ))
                : null}
              {/* central glow */}
              <span aria-hidden className="absolute h-32 w-32 rounded-full"
                style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, transparent), transparent 70%)", filter: "blur(16px)" }} />
              {/* blurred bloom */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/lex-mark.png" alt="" aria-hidden className="absolute h-[56%] w-[56%] object-contain" style={{ filter: "blur(14px)", opacity: 0.5 }} />
              {/* spinning + voice-reactive mark */}
              <div className="lex-spin absolute grid h-[60%] w-[60%] place-items-center" data-phase={phase}>
                <div ref={markRef} className={pulse ? "lex-pulse-on h-full w-full" : "h-full w-full"}
                  style={{ transform: "scale(calc(1 + var(--amp, 0) * 0.16))", filter: "drop-shadow(0 0 calc(12px + var(--amp, 0) * 30px) color-mix(in srgb, var(--accent) 75%, transparent))" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/lex-mark.png" alt="Lex" className="h-full w-full object-contain" />
                </div>
              </div>
            </div>
            <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">{phaseLabel}</p>
          </div>

          {/* Transcript */}
          <div ref={scrollRef} className="mx-auto mt-4 w-full max-w-[720px] flex-1 space-y-3 overflow-y-auto px-5 pb-4">
            <div className="mx-auto max-w-[90%] rounded-2xl border border-line bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] px-4 py-3 text-center text-[0.95rem] leading-relaxed text-ink-2">
              {GREETING}
            </div>
            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-[0.92rem] leading-relaxed text-white"
                  style={{ background: "linear-gradient(135deg, var(--accent-2), var(--accent))" }}>
                  {m.content}
                </div>
              ) : (
                <div key={i} className="max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-tl-sm border border-line bg-[color-mix(in_srgb,white_4%,transparent)] px-4 py-2.5 text-[0.92rem] leading-relaxed text-ink">
                  {m.content ? m.content : <TypingDots />}
                </div>
              )
            )}
          </div>

          {/* Composer */}
          <div className="mx-auto w-full max-w-[720px] px-5 pb-[max(20px,env(safe-area-inset-bottom))]">
            {messages.length === 0 ? (
              <div className="mb-3 flex flex-wrap justify-center gap-2">
                {QUICK.map((q) => (
                  <button key={q} type="button" onClick={() => send(q)}
                    className="rounded-full border border-line bg-[color-mix(in_srgb,white_4%,transparent)] px-3.5 py-1.5 text-[0.78rem] text-ink-2 transition-colors hover:border-accent hover:text-ink">
                    {q}
                  </button>
                ))}
              </div>
            ) : null}

            <form onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-end gap-2.5 rounded-[16px] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] p-2">
              {sttOn ? (
                <button type="button" onClick={toggleMic} aria-label={phase === "listening" ? "Stop listening" : "Speak"}
                  className={`grid h-11 w-11 flex-none place-items-center rounded-[12px] text-white transition-all ${phase === "listening" ? "scale-105" : ""}`}
                  style={{ background: phase === "listening" ? "linear-gradient(135deg, var(--tok-kw), var(--accent))" : "linear-gradient(135deg, var(--accent), var(--accent-2))", boxShadow: phase === "listening" ? "0 0 22px -2px var(--accent)" : "none" }}>
                  <Mic size={18} />
                </button>
              ) : null}
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                rows={1}
                placeholder={sttOn ? "Talk, or type your question…" : "Type your question…"}
                className="max-h-32 flex-1 resize-none bg-transparent px-2 py-2.5 text-[0.92rem] text-ink outline-none placeholder:text-ink-3"
              />
              <button type="submit" disabled={!input.trim()} aria-label="Send"
                className="grid h-11 w-11 flex-none place-items-center rounded-[12px] text-white transition-opacity disabled:opacity-40"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}>
                <ArrowUp size={18} />
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-center font-mono text-[0.68rem] text-ink-3">
              <Link href="/contact" onClick={() => setOpen(false)} className="transition-colors hover:text-accent">Start a project →</Link>
              <Link href="/work" onClick={() => setOpen(false)} className="transition-colors hover:text-accent">See our work →</Link>
              <Link href="/services" onClick={() => setOpen(false)} className="transition-colors hover:text-accent">Explore services →</Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1.5 py-1" aria-label="Lex is thinking">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-2 w-2 animate-bounce rounded-full"
          style={{ background: "var(--accent)", animationDelay: `${i * 0.16}s` }} />
      ))}
    </span>
  );
}
