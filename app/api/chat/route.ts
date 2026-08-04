import { buildSystemPrompt } from "@/lib/agentSystem";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = process.env.GEMINI_MODEL || process.env.NEXT_PUBLIC_GEMINI_MODEL || "gemini-2.5-flash";

type ChatMessage = { role: "user" | "assistant"; content: string };

// Same Gemini setup JobStream uses: REST streaming with key rotation.
export async function POST(req: Request) {
  const keys = [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_FALLBACK].filter(Boolean) as string[];
  if (keys.length === 0) {
    return Response.json(
      { error: "The AI guide isn't connected yet, set GEMINI_API_KEY to enable it." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const raw = (body as { messages?: unknown })?.messages;
  const messages: ChatMessage[] = (Array.isArray(raw) ? raw : [])
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-16)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return new Response("A user message is required", { status: 400 });
  }

  const payload = {
    systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
    contents: messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    generationConfig: { temperature: 0.7, topP: 0.95, maxOutputTokens: 1024 },
  };

  // Try each key in turn (rotate on rate-limit / auth / 5xx).
  let upstream: Response | null = null;
  for (const key of keys) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse&key=${key}`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }
      );
      if (res.ok && res.body) { upstream = res; break; }
      const retriable = res.status === 401 || res.status === 403 || res.status === 429 || res.status >= 500;
      if (!retriable) break;
    } catch {
      // network error, try next key
    }
  }

  if (!upstream || !upstream.body) {
    return Response.json({ error: "The AI guide is busy right now, please try again in a moment." }, { status: 502 });
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buf = "";

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          let idx: number;
          while ((idx = buf.indexOf("\n")) >= 0) {
            const line = buf.slice(0, idx).trim();
            buf = buf.slice(idx + 1);
            if (!line.startsWith("data:")) continue;
            const json = line.slice(5).trim();
            if (!json || json === "[DONE]") continue;
            try {
              const obj = JSON.parse(json);
              const parts = obj?.candidates?.[0]?.content?.parts;
              const text = Array.isArray(parts) ? parts.map((p: { text?: string }) => p?.text ?? "").join("") : "";
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              // partial / non-JSON keep-alive line, ignore
            }
          }
        }
      } catch {
        controller.enqueue(encoder.encode("\n\nSorry, I hit a problem just then. Please try again."));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
