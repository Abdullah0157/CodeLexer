import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "CodeLexer, Elite Software Engineering Company";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image. Branded, self-contained (default font). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090C",
          backgroundImage:
            "radial-gradient(1000px 500px at 85% -10%, rgba(139,124,255,0.28), transparent 60%)",
          padding: "72px",
          color: "#EEF1F6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "linear-gradient(150deg,#8B7CFF,#E07CC8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {">_"}
          </div>
          <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>CodeLexer</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 900 }}>
            We engineer software for the companies building tomorrow.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#A7B0BF" }}>
            Complex engineering. Elegant execution.
          </div>
        </div>

        <div style={{ fontSize: 22, color: "#6B7482", fontFamily: "monospace" }}>
          build → products · platforms · AI systems · enterprise
        </div>
      </div>
    ),
    { ...size }
  );
}
