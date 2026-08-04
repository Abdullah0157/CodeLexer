"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "./Logo";

/**
 * Nav, transparent over the hero, solidifies to glass on scroll.
 * Persistent "Start a project" CTA (the single conversion goal).
 * Mobile → full-screen drawer. Full keyboard operability; the mega-
 * menu is a Phase-2 enhancement, links resolve to hubs for now.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-nav,40)] border-b transition-colors duration-300",
        scrolled
          ? "border-line bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-[14px] backdrop-saturate-150"
          : "border-transparent bg-transparent"
      )}
    >
      {scrolled ? <span aria-hidden className="nav-underglow" /> : null}
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[var(--container)] items-center justify-between gap-4 px-[clamp(18px,4vw,40px)] py-3"
      >
        <Link href="/" aria-label={`${site.name} home`} className="brand-link flex items-center gap-2.5">
          <Logo variant="mark" className="brand-mark h-8" priority />
          <span
            className="brand-word font-display text-[1.15rem] font-semibold tracking-[-0.01em] transition-[text-shadow] duration-300"
            style={{
              backgroundImage: "linear-gradient(92deg, var(--accent), var(--tok-kw) 60%, var(--accent-2))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            CodeLexer
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                data-active={isActive(item.href)}
                className="nav-link font-mono text-[0.82rem] text-ink-2"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            aria-label="Open search (Command K)"
            onClick={() => window.dispatchEvent(new Event("open-command"))}
            className="flex items-center gap-2 rounded-[10px] border border-line bg-inset px-2.5 py-1.5 font-mono text-[0.72rem] text-ink-3 transition-colors hover:border-line-2 hover:text-ink-2"
          >
            <span aria-hidden>⌘</span>K
          </button>
          <ThemeToggle />
          <Button href={site.cta.href} size="sm" arrow>
            {site.cta.label}
          </Button>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          className="md:hidden font-mono text-[0.8rem] text-ink border border-line-2 rounded-[10px] px-3 py-2"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕ close" : "☰ menu"}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open ? (
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 top-[57px] z-[var(--z-drawer,60)] bg-bg/95 backdrop-blur-[14px] md:hidden"
        >
          <ul className="flex flex-col gap-1 px-[clamp(18px,4vw,40px)] py-6">
            {site.nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="reveal is-in block border-b border-line py-4 font-display text-2xl"
                  style={{ ["--reveal-delay" as string]: `${i * 50}ms` }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 px-[clamp(18px,4vw,40px)]">
            <ThemeToggle />
            <Button href={site.cta.href} arrow onClick={() => setOpen(false)}>
              {site.cta.label}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
