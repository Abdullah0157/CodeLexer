"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { motion } from "framer-motion";
import * as Lucide from "lucide-react";
import { Code2 } from "lucide-react";
import { techIconMap, techColors } from "@/lib/techIcons";

/** Cards + chips are always dark (per the tech grid) so brand colour pops. */
const darkScope = {
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0",
  color: "#EEF1F6",
} as CSSProperties;

/** Sub-service name → lucide icon name. Keyword fallback keeps new names covered. */
const SUB_ICON: Record<string, string> = {
  "AI Agents": "Bot", "AI Automation": "Workflow", "AWS": "Cloud", "Analytics": "LineChart",
  "Android": "Smartphone", "Architecture Design": "Network", "Azure": "Cloud", "Branding": "Palette",
  "Business Intelligence": "BarChart3", "Business Portals": "LayoutDashboard", "CI/CD": "GitBranch",
  "CRM": "Users", "CTO-as-a-Service": "Compass", "Chatbots": "MessageSquare", "Cloud Operations": "CloudCog",
  "Compliance": "ShieldCheck", "Computer Vision": "Eye", "Corporate Websites": "Globe",
  "Cross-platform": "Layers", "Custom Software": "Code2", "Customer Portals": "UserRound",
  "Dashboards": "Gauge", "Data Engineering": "Database", "Data Warehousing": "Warehouse",
  "Digital Transformation": "Rocket", "Docker": "Container", "E-commerce": "ShoppingCart",
  "ERP": "Building2", "Enterprise Apps": "Building2", "Flutter": "Smartphone", "Generative AI": "Sparkles",
  "Google Cloud": "Cloud", "Help Desk": "LifeBuoy", "Infrastructure Automation": "Cog",
  "Infrastructure Management": "Server", "Kubernetes": "Boxes", "Machine Learning": "BrainCircuit",
  "Monitoring": "Activity", "Penetration Testing": "ShieldAlert", "Product Design": "PenTool",
  "Progressive Web Apps": "MonitorSmartphone", "Prototypes": "Shapes", "React Native": "Smartphone",
  "SaaS": "CloudCog", "Security Assessments": "ShieldCheck", "Security Monitoring": "Radar",
  "Technology Strategy": "Map", "UX Research": "Search", "Wireframes": "PencilRuler", "iOS": "Smartphone",
};

function resolveIcon(name: string): string {
  if (SUB_ICON[name]) return SUB_ICON[name];
  const k = name.toLowerCase();
  if (k.includes("ai") || k.includes("ml")) return "Sparkles";
  if (k.includes("cloud")) return "Cloud";
  if (k.includes("security") || k.includes("compliance")) return "ShieldCheck";
  if (k.includes("data")) return "Database";
  if (k.includes("web") || k.includes("portal")) return "Globe";
  if (k.includes("app") || k.includes("mobile")) return "Smartphone";
  if (k.includes("design")) return "PenTool";
  return "Boxes";
}

function Lu({ name, size = 20 }: { name: string; size?: number }) {
  const C = (Lucide as unknown as Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>>)[name] ?? Lucide.Boxes;
  return <C size={size} strokeWidth={1.8} />;
}

function CapCard({ name, desc, i }: { name: string; desc?: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 6}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="tech-card group relative h-full overflow-hidden rounded-[20px] p-6"
    >
      <span aria-hidden className="tech-spot pointer-events-none absolute inset-0 rounded-[20px]" />
      {/* watermark index */}
      <span aria-hidden className="pointer-events-none absolute -right-1 -top-3 font-display text-[5.5rem] font-bold leading-none text-white/[0.04]">
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="relative z-[1] flex h-full flex-col">
        <span className="grid h-12 w-12 flex-none place-items-center rounded-[14px] text-white"
          style={{ background: "linear-gradient(140deg, color-mix(in srgb, var(--accent) 62%, transparent), color-mix(in srgb, var(--accent-2) 58%, transparent))", boxShadow: "0 0 22px -4px var(--accent)" }}>
          <Lu name={resolveIcon(name)} size={22} />
        </span>
        <h3 className="mt-5 text-[length:var(--step-1)] font-semibold text-ink">{name}</h3>
        {desc ? <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{desc}</p> : null}
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-ink-3 transition-colors group-hover:text-accent">
          Explore <Lucide.ArrowUpRight size={13} />
        </span>
      </div>
    </motion.div>
  );
}

export function CapabilityGrid({ items }: { items: { name: string; desc?: string }[] }) {
  return (
    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={darkScope}>
      {items.map((s, i) => (
        <CapCard key={s.name} name={s.name} desc={s.desc} i={i} />
      ))}
    </div>
  );
}

export function StackShowcase({ stack }: { stack: string[] }) {
  return (
    <div className="mt-9 flex flex-wrap gap-3" style={darkScope}>
      {stack.map((t) => {
        const Icon = techIconMap[t] ?? Code2;
        const color = techColors[t] ?? "#8B7CFF";
        return (
          <span key={t} className="tech-chip inline-flex items-center gap-2.5 whitespace-nowrap rounded-[14px] border px-4 py-3"
            style={{ borderColor: "rgba(255,255,255,0.09)", background: "linear-gradient(160deg, #14151F, #0B0C13)" }}>
            <span className="grid h-7 w-7 flex-none place-items-center rounded-[8px]"
              style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 26%, transparent)` }}>
              <Icon size={15} style={{ color }} aria-hidden />
            </span>
            <span className="font-mono text-[0.9rem] text-[#EEF1F6]">{t}</span>
          </span>
        );
      })}
    </div>
  );
}
