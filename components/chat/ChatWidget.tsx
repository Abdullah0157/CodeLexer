"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, X, ArrowUp } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What can CodeLexer build for me?",
  "I need an AI feature in my product",
  "How do you work with new clients?",
];

const GREETING =
  "Hi, I'm Lex, CodeLexer's AI guide. Tell me what you're trying to build or the problem you're facing, and I'll show you how we'd solve it.";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok || !res.body) {
        let msg = "Sorry, I'm not available right now. Please use the contact page and the team will get back to you.";
        try {
          const j = await res.json();
          if (j?.error) msg = j.error;
        } catch {}
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: msg };
          return copy;
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "Something went wrong on my end. Please try again in a moment.",
        };
        return copy;
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close AI guide" : "Ask Lex, the AI guide"}
        className="group fixed bottom-5 right-5 z-[70] grid h-14 w-14 place-items-center rounded-full text-white shadow-[0_16px_40px_-12px_var(--accent)] transition-transform hover:scale-105 active:scale-95"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
        {!open ? (
          <span className="absolute right-0 top-0 h-3 w-3 animate-ping rounded-full bg-[var(--tok-str)]" />
        ) : null}
      </button>

      {/* Panel */}
      {open ? (
        <div
          role="dialog"
          aria-label="CodeLexer AI guide"
          className="fixed bottom-24 right-5 z-[70] flex h-[min(72vh,600px)] w-[min(92vw,390px)] flex-col overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)]"
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 border-b border-line px-4 py-3.5"
            style={{ background: "linear-gradient(120deg, color-mix(in srgb, var(--accent) 14%, var(--bg-1)), var(--bg-1))" }}
          >
            <span
              className="grid h-9 w-9 place-items-center rounded-full text-white shadow-[0_0_18px_var(--accent)]"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
            >
              <Sparkles size={17} />
            </span>
            <div className="leading-tight">
              <p className="font-display text-[0.95rem] font-semibold text-ink">Lex</p>
              <p className="font-mono text-[0.66rem] text-ink-3">CodeLexer AI guide</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="ml-auto grid h-8 w-8 place-items-center rounded-full text-ink-3 transition-colors hover:bg-inset hover:text-ink"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {/* Greeting */}
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-line bg-inset px-3.5 py-2.5 text-[0.88rem] leading-relaxed text-ink-2">
              {GREETING}
            </div>

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-[0.88rem] leading-relaxed text-white"
                  style={{ background: "linear-gradient(135deg, var(--accent-2), var(--accent))" }}>
                  {m.content}
                </div>
              ) : (
                <div key={i} className="max-w-[92%] whitespace-pre-wrap rounded-2xl rounded-tl-sm border border-line bg-inset px-3.5 py-2.5 text-[0.88rem] leading-relaxed text-ink-2">
                  {m.content || (busy && i === messages.length - 1 ? <TypingDots /> : "")}
                </div>
              )
            )}
          </div>

          {/* Suggestions (only before first message) */}
          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)}
                  className="rounded-full border border-line bg-inset px-3 py-1.5 text-left text-[0.74rem] text-ink-2 transition-colors hover:border-accent hover:text-ink">
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          {/* Composer */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-end gap-2 border-t border-line p-3"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
              }}
              rows={1}
              placeholder="Ask about your project…"
              className="max-h-28 flex-1 resize-none rounded-[12px] border border-line bg-bg-1 px-3 py-2.5 text-[0.88rem] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-accent"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="grid h-10 w-10 flex-none place-items-center rounded-[12px] text-white transition-opacity disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
            >
              <ArrowUp size={18} />
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-3"
          style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </span>
  );
}
