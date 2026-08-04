import type { ReactNode } from "react";

/**
 * Per-service illustrations, richer line-art in the brand gradient
 * (violet→magenta) with a glow, one per service. Abstract, not
 * photoreal. If a real render exists at /public/services/<slug>.png,
 * ServiceCard uses that instead (these are the always-there default).
 */

let gid = 0;
function Frame({ children }: { children: ReactNode }) {
  const id = `il${gid++}`;
  return (
    <svg viewBox="0 0 200 150" fill="none" className="h-full w-full" aria-hidden
      style={{ filter: "drop-shadow(0 0 7px color-mix(in srgb, var(--accent) 45%, transparent))" }}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--tok-kw)" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id}g)`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

const mint = "var(--tok-str)";
const mag = "var(--tok-kw)";
const acc = "var(--accent)";
const dot = (x: number, y: number, r = 2.6, fill = acc) => <circle cx={x} cy={y} r={r} fill={fill} stroke="none" key={`${x}-${y}`} />;

export const illustrations: Record<string, () => ReactNode> = {
  "software-engineering": () => (
    <Frame>
      <rect x="40" y="26" width="120" height="86" rx="9" />
      <path d="M40 44 H160" opacity="0.6" />
      <path d="M74 66 L62 80 L74 94" />
      <path d="M126 66 L138 80 L126 94" />
      <path d="M94 100 L108 60" stroke={mag} strokeWidth="2.4" />
      {dot(50, 35, 2, mag)}{dot(58, 35, 2, mint)}{dot(66, 35, 2, acc)}
      {dot(60, 124)}{dot(100, 124, 2.6, mint)}{dot(140, 124, 2.6, mag)}
      <path d="M60 124 H140" opacity="0.35" />
    </Frame>
  ),
  "web-development": () => (
    <Frame>
      <rect x="34" y="28" width="132" height="88" rx="9" />
      <path d="M34 48 H166" opacity="0.6" />
      {dot(46, 38, 2, mag)}{dot(54, 38, 2, mint)}{dot(62, 38, 2, acc)}
      <rect x="48" y="60" width="46" height="9" rx="4" fill={acc} opacity="0.5" stroke="none" />
      <rect x="48" y="76" width="70" height="6" rx="3" fill="var(--ink-3)" opacity="0.5" stroke="none" />
      <rect x="48" y="88" width="40" height="6" rx="3" fill="var(--ink-3)" opacity="0.4" stroke="none" />
      <rect x="124" y="60" width="34" height="40" rx="6" stroke={mint} />
      <path d="M130 80 l7 -8 6 6 8 -12" stroke={mint} strokeWidth="1.6" />
      {dot(150, 108, 3, mag)}
    </Frame>
  ),
  "mobile-development": () => (
    <Frame>
      <rect x="70" y="18" width="60" height="114" rx="12" />
      <path d="M90 26 H110" opacity="0.6" />
      <rect x="80" y="40" width="40" height="24" rx="5" fill={acc} opacity="0.4" stroke="none" />
      <path d="M84 58 l7 -8 6 5 8 -10 5 6" stroke={mint} strokeWidth="1.6" />
      <rect x="80" y="72" width="40" height="7" rx="3" fill={mint} opacity="0.7" stroke="none" />
      <rect x="80" y="84" width="28" height="6" rx="3" fill="var(--ink-3)" opacity="0.5" stroke="none" />
      <rect x="80" y="96" width="34" height="6" rx="3" fill="var(--ink-3)" opacity="0.4" stroke="none" />
      <circle cx="100" cy="118" r="5" stroke={mag} />
    </Frame>
  ),
  "artificial-intelligence": () => (
    <Frame>
      <circle cx="100" cy="72" r="12" />
      <circle cx="100" cy="72" r="22" stroke={mag} strokeWidth="1.3" opacity="0.7" />
      <circle cx="100" cy="72" r="34" strokeWidth="1" opacity="0.35" />
      {([[52,40],[150,42],[42,92],[158,96],[100,120],[70,116],[132,116]] as const).map(([x,y],i)=>(
        <g key={i}>
          <line x1="100" y1="72" x2={x} y2={y} strokeWidth="1.2" opacity="0.5" />
          {dot(x, y, 4, i % 2 ? mint : acc)}
        </g>
      ))}
      {dot(100, 72, 3.4, mint)}
    </Frame>
  ),
  "cloud-devops": () => (
    <Frame>
      <path d="M62 66 a17 17 0 0 1 3 -33 a23 23 0 0 1 44 4 a15 15 0 0 1 19 29 Z" />
      <path d="M100 58 V96 M100 58 L90 70 M100 58 L110 70" stroke={mint} strokeWidth="2.4" />
      <rect x="70" y="98" width="60" height="12" rx="3" strokeWidth="1.6" />
      <rect x="78" y="116" width="44" height="10" rx="3" stroke={mag} strokeWidth="1.6" opacity="0.85" />
      {dot(76, 104, 1.8, mint)}{dot(84, 121, 1.8, mag)}
      {dot(48, 40, 2, acc)}{dot(150, 44, 2, mag)}
    </Frame>
  ),
  cybersecurity: () => (
    <Frame>
      <path d="M100 20 L142 38 V74 C142 100 122 118 100 126 C78 118 58 100 58 74 V38 Z" />
      <path d="M100 30 L134 44 V74 C134 95 118 110 100 117" stroke={mag} strokeWidth="1.2" opacity="0.6" />
      <rect x="88" y="70" width="24" height="20" rx="4" fill={acc} opacity="0.5" stroke="none" />
      <path d="M92 70 V63 a8 8 0 0 1 16 0 V70" stroke={mint} />
      {dot(100, 80, 2.6, mint)}
    </Frame>
  ),
  "ui-ux-design": () => (
    <Frame>
      <rect x="40" y="34" width="66" height="84" rx="8" transform="rotate(-7 73 76)" />
      <rect x="96" y="38" width="62" height="78" rx="8" stroke={mint} transform="rotate(6 127 77)" />
      <g transform="rotate(6 127 77)">
        <circle cx="128" cy="60" r="10" stroke={mag} />
        <rect x="110" y="82" width="36" height="6" rx="3" fill={acc} opacity="0.4" stroke="none" />
        <rect x="110" y="94" width="24" height="6" rx="3" fill="var(--ink-3)" opacity="0.4" stroke="none" />
      </g>
      <path d="M58 62 l6 -8 6 6" stroke={mint} strokeWidth="1.6" transform="rotate(-7 73 76)" />
      {dot(150, 108, 3, mag)}
    </Frame>
  ),
  "data-engineering": () => (
    <Frame>
      <ellipse cx="74" cy="42" rx="26" ry="9" />
      <path d="M48 42 V92 a26 9 0 0 0 52 0 V42" />
      <path d="M48 62 a26 9 0 0 0 52 0" strokeWidth="1.3" opacity="0.55" />
      <path d="M48 77 a26 9 0 0 0 52 0" strokeWidth="1.3" opacity="0.45" />
      <rect x="118" y="84" width="10" height="28" rx="2" fill={acc} opacity="0.6" stroke="none" />
      <rect x="133" y="70" width="10" height="42" rx="2" fill={mint} opacity="0.8" stroke="none" />
      <rect x="148" y="56" width="10" height="56" rx="2" fill={mag} opacity="0.7" stroke="none" />
      <path d="M100 66 H116" strokeWidth="1.3" opacity="0.6" />
    </Frame>
  ),
  consulting: () => (
    <Frame>
      <path d="M46 112 C 78 112, 78 52, 108 52 S 148 40, 158 32" strokeDasharray="1 9" />
      {dot(46, 112, 5)}
      {dot(88, 78, 4.5, mint)}
      {dot(108, 52, 4.5, acc)}
      <circle cx="156" cy="34" r="8" stroke={mag} strokeWidth="2.4" />
      <path d="M153 24 L158 34 L153 44" stroke={mag} strokeWidth="2" />
      <path d="M52 60 l6 -8 6 6" opacity="0.6" strokeWidth="1.6" />
    </Frame>
  ),
  "managed-it": () => (
    <Frame>
      <path d="M100 44 l7 3 8 -2 4 7 7 4 -2 8 3 7 -6 5 -3 8 -8 -1 -6 5 -6 -5 -8 1 -3 -8 -6 -5 3 -7 -2 -8 7 -4 4 -7 8 2 Z" />
      <circle cx="100" cy="66" r="9" stroke={mint} />
      {dot(100, 66, 2.4, mint)}
      <path d="M36 120 H72 l6 -14 8 26 7 -18 5 6 H164" stroke={mag} strokeWidth="2" />
      {dot(48, 120, 2, acc)}{dot(150, 120, 2, mint)}
    </Frame>
  ),
};
