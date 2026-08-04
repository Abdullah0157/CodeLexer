import Image from "next/image";
import Link from "next/link";
import { TrendingUp, ArrowUpRight, ArrowRight, Code2 } from "lucide-react";
import { techIconMap } from "@/lib/portfolioTechIcons";
import type { PortfolioProject } from "@/content/portfolio";

/**
 * PortfolioCard, a faithful port of the EliteTechlogix portfolio card:
 * image with industry badge, title, description, tech chips with brand
 * icons, a result metric, and a live link. Always a white card (theme-
 * independent), accented in CodeLexer violet.
 */
export function PortfolioCard({ project, priority = false }: { project: PortfolioProject; priority?: boolean }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-[#C9BEF9] hover:shadow-[0_24px_60px_rgba(110,86,240,0.20)]">
      {/* Visual */}
      <div className="relative h-[190px] w-full flex-shrink-0 overflow-hidden">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          priority={priority}
          quality={82}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/90 to-transparent" />
        {/* Industry badge */}
        <div className="absolute left-3 top-3 z-10">
          <span className="rounded-full border border-white/60 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#4B3FB8] shadow-sm backdrop-blur-sm">
            {project.industry}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-5">
        <h3 className="text-xl font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#6E56F0]">
          {project.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-[#64748B]">{project.description}</p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => {
            const Icon = techIconMap[t] ?? Code2;
            return (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-[#F3F0FE] px-2.5 py-1 text-[11px] font-medium text-[#4B3FB8]">
                <Icon size={12} className="flex-shrink-0 text-[#6E56F0]" />
                {t}
              </span>
            );
          })}
        </div>

        {/* Result metric */}
        <div className="flex items-center gap-2 rounded-lg border border-[#E6E0FB] bg-[#F3F0FE] px-3 py-2">
          <TrendingUp size={13} className="flex-shrink-0 text-[#6E56F0]" />
          <span className="text-xs font-semibold text-[#6E56F0]">{project.result}</span>
        </div>

        {/* Links */}
        <div className="mt-auto flex items-center gap-4 pt-1">
          <Link href={`/work/${project.slug}`}
            className="group/link inline-flex items-center gap-1 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#6E56F0]">
            Case study
            <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-0.5" />
          </Link>
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4B3FB8] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#6E56F0]">
              Visit Site <ArrowUpRight size={13} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
