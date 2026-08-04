import type { CSSProperties } from "react";
import {
  Brain, Landmark, Cross, Factory, Boxes, Scale, GraduationCap,
  Building2, ShoppingCart, Rocket, TrendingUp, Globe, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "ai-companies": Brain,
  fintech: Landmark,
  healthcare: Cross,
  manufacturing: Factory,
  enterprise: Boxes,
  government: Scale,
  education: GraduationCap,
  "real-estate": Building2,
  "e-commerce": ShoppingCart,
  startups: Rocket,
  scaleups: TrendingUp,
  "fortune-500": Globe,
};

/** Shared gradient, mount once per page (referenced by every IndustryArt). */
export function IndustryArtDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute h-0 w-0 overflow-hidden">
      <defs>
        <linearGradient id="indGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8CEFF" />
          <stop offset="0.55" stopColor="#8B7CFF" />
          <stop offset="1" stopColor="#E07CC8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * IndustryArt, a crisp, infinitely-scalable neon illustration: a lucide
 * glyph rendered in a violet→magenta gradient with a glow bloom, sitting
 * on a holographic base platform (echoes the reference deck).
 */
export function IndustryArt({ slug, size = 116, className = "" }: { slug: string; size?: number; className?: string }) {
  const Icon = icons[slug] ?? Boxes;
  return (
    <div className={`relative grid place-items-center ${className}`}>
      {/* holographic base */}
      <svg viewBox="0 0 220 74" fill="none" aria-hidden className="pointer-events-none absolute bottom-[4%] w-[88%]">
        <ellipse cx="110" cy="48" rx="96" ry="24" fill="#8B7CFF" opacity="0.10" />
        <ellipse cx="110" cy="48" rx="76" ry="18" stroke="#8B7CFF" strokeOpacity="0.5" strokeWidth="1.2" />
        <ellipse cx="110" cy="48" rx="52" ry="13" stroke="#8B7CFF" strokeOpacity="0.34" strokeWidth="1.1" />
        <ellipse cx="110" cy="48" rx="28" ry="8" stroke="#E07CC8" strokeOpacity="0.42" strokeWidth="1" />
        <circle cx="110" cy="48" r="3.5" fill="#EFEAFF" />
        <path d="M78 48 V16" stroke="#8B7CFF" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M142 48 V20" stroke="#8B7CFF" strokeOpacity="0.22" strokeWidth="1" />
      </svg>

      {/* glow bloom */}
      <Icon size={size} strokeWidth={1.35} stroke="url(#indGrad)" aria-hidden
        className="absolute -translate-y-[12%]" style={{ filter: "blur(12px)", opacity: 0.55 } as CSSProperties} />
      {/* crisp icon */}
      <Icon size={size} strokeWidth={1.5} stroke="url(#indGrad)" aria-hidden
        className="relative -translate-y-[12%]" style={{ filter: "drop-shadow(0 0 10px rgba(139,124,255,0.6))" }} />
    </div>
  );
}
