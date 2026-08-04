/**
 * EarthGlobe, a lightweight CSS globe (rotating earth texture, no
 * WebGL), inspired by the JobStream globe. Pure CSS animation, so it's
 * far smoother than a second WebGL context. Decorative market pins
 * pulse over the front hemisphere. Reduced-motion stops all animation.
 */

// Hand-placed pins over the front hemisphere (decorative, not exact).
const pins = [
  { top: "30%", left: "34%" },
  { top: "26%", left: "52%" },
  { top: "40%", left: "44%" },
  { top: "52%", left: "58%" },
  { top: "58%", left: "38%" },
  { top: "44%", left: "66%" },
  { top: "36%", left: "24%" },
];

export function EarthGlobe() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[820px]">
      {/* Ambient glow */}
      <div aria-hidden className="absolute inset-[-8%] rounded-full opacity-60 blur-[80px]"
        style={{ background: "radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%)" }} />

      {/* Sphere */}
      <div className="absolute inset-0 overflow-hidden rounded-full border border-line-2"
        style={{ boxShadow: "0 30px 90px -30px rgba(0,0,0,.6), inset 0 0 60px rgba(0,0,0,.4)" }}>
        {/* Rotating earth texture */}
        <div
          aria-hidden
          className="earth-tex absolute inset-0 h-full w-[200%]"
          style={{
            backgroundImage: "url('/images/earth_texture.png')",
            backgroundSize: "50% 100%",
            backgroundRepeat: "repeat-x",
            opacity: 0.55,
            filter: "brightness(0.7) saturate(0.9) hue-rotate(-8deg)",
          }}
        />
        {/* Blue tint to sit in the dark palette */}
        <div aria-hidden className="absolute inset-0 mix-blend-color"
          style={{ background: "color-mix(in srgb, var(--accent) 55%, transparent)" }} />
        {/* Lighting: shadow bottom-right, light top-left */}
        <div aria-hidden className="absolute inset-0"
          style={{ background: "linear-gradient(145deg, rgba(255,255,255,.14), transparent 45%, rgba(0,0,0,.6))" }} />
        {/* Specular highlight */}
        <div aria-hidden className="absolute left-[18%] top-[12%] h-[28%] w-[28%] rounded-full opacity-40 blur-[26px]"
          style={{ background: "radial-gradient(circle, #fff, transparent 70%)" }} />
        {/* Rim */}
        <div aria-hidden className="absolute inset-0 rounded-full"
          style={{ boxShadow: "inset -18px -18px 50px rgba(0,0,0,.85), inset 14px 14px 40px rgba(139,124,255,.12)" }} />
      </div>

      {/* Market pins */}
      {pins.map((p, i) => (
        <span key={i} aria-hidden className="absolute" style={{ top: p.top, left: p.left }}>
          <span className="pin-pulse absolute -inset-1.5 rounded-full" style={{ background: "var(--accent)", animationDelay: `${i * 0.3}s` }} />
          <span className="relative block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent)" }} />
        </span>
      ))}
    </div>
  );
}
