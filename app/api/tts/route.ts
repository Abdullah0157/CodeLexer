export const runtime = "nodejs";
export const maxDuration = 30;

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

  return Response.json({ error: "no_tts_provider" }, { status: 503 });
}
