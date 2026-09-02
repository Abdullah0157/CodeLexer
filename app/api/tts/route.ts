export const runtime = "nodejs";
export const maxDuration = 30;

/** Tells Gemini's TTS model to read the text out rather than reply to it. */
const NARRATE = "Read the following aloud exactly as written, with no commentary, no preamble: ";

/**
 * Text-to-speech for Lex. Uses a real, human-sounding voice engine when
 * a key is present, ElevenLabs first, then OpenAI TTS, and returns the
 * audio to the client to play. If neither key is set, responds 503 and
 * the client falls back to the browser's built-in voice.
 */
export async function POST(req: Request) {
  let text = "";
  try {
    const body = (await req.json()) as { text?: string };
    text = (body?.text ?? "").toString().slice(0, 1200).trim();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }
  if (!text) return new Response("No text", { status: 400 });

  const eleven = process.env.ELEVENLABS_API_KEY;
  const openai = process.env.OPENAI_API_KEY;
  const gemini = process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY_FALLBACK;

  // ElevenLabs, the most natural voice.
  if (eleven) {
    const voiceId = process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM"; // "Rachel", warm, professional
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?optimize_streaming_latency=2&output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: { "xi-api-key": eleven, "Content-Type": "application/json", Accept: "audio/mpeg" },
        body: JSON.stringify({
          text,
          model_id: process.env.ELEVENLABS_MODEL || "eleven_turbo_v2_5",
          voice_settings: { stability: 0.4, similarity_boost: 0.85, style: 0.25, use_speaker_boost: true },
        }),
      }
    );
    if (!res.ok || !res.body) return new Response("TTS provider error", { status: 502 });
    return new Response(res.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  }

  // OpenAI TTS, also very natural.
  if (openai) {
    const res = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: { Authorization: `Bearer ${openai}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_TTS_MODEL || "tts-1-hd",
        voice: process.env.OPENAI_TTS_VOICE || "nova",
        input: text,
        response_format: "mp3",
      }),
    });
    if (!res.ok || !res.body) return new Response("TTS provider error", { status: 502 });
    return new Response(res.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  }

  // Gemini TTS, natural neural voice using the key we already have.
  if (gemini) {
    const model = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
    // Warm, human prebuilt voice. Override with GEMINI_TTS_VOICE.
    // Other warm options: Achird (friendly), Algieba (smooth), Vindemiatrix (gentle).
    const voiceName = process.env.GEMINI_TTS_VOICE || "Sulafat";
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${gemini}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Gemini's TTS model narrates a transcript. Handed bare text it
          // tries to *answer* instead, and Google rejects the whole call with
          // INVALID_ARGUMENT ("Model tried to generate text, but it should
          // only be used for TTS"), which silently drops Lex to the robotic
          // browser voice. An explicit narration instruction fixes it.
          // Verified live: the instruction is not spoken, returned audio
          // length matches the text on its own.
          contents: [{ parts: [{ text: `${NARRATE}${text}` }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
          },
        }),
      }
    );
    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] } }[];
      };
      const inline = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (inline?.data) {
        const pcm = Buffer.from(inline.data, "base64");
        const rate = Number(/rate=(\d+)/.exec(inline.mimeType || "")?.[1] ?? 24000);
        const wav = pcmToWav(pcm, rate);
        return new Response(new Uint8Array(wav), {
          headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" },
        });
      }
    }
    // fall through to 503 if Gemini TTS failed
  }

  return Response.json({ error: "no_tts_provider" }, { status: 503 });
}

/** Wrap raw 16-bit mono PCM in a minimal WAV header so browsers can play it. */
function pcmToWav(pcm: Buffer, sampleRate: number): Buffer {
  const channels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}
