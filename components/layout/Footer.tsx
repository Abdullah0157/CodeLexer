import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

/** Footer, quiet, complete. Sitemap in miniature + the brand line. */
export function Footer() {
  return (
    <footer className="relative z-[1] mt-10 border-t border-line py-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="h-20" />
            <p className="mt-4 max-w-[36ch] text-[0.9rem] text-ink-2">{site.tagline}</p>
            <p className="mt-2 font-mono text-[0.72rem] text-ink-3">
              build → products · platforms · AI · enterprise
            </p>
          </div>

          <nav aria-label="Services" className="flex flex-col gap-2">
            <span className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">
              Services
            </span>
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="text-[0.88rem] text-ink-2 transition-colors hover:text-ink"
              >
                {s.name}
              </Link>
            ))}
          </nav>

          <nav aria-label="Company" className="flex flex-col gap-2">
            <span className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">
              Company
            </span>
            {[
              { label: "About", href: "/company/about" },
              { label: "Work", href: "/work" },
              { label: "Careers", href: "/careers" },
              { label: "Insights", href: "/insights" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[0.88rem] text-ink-2 transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[0.72rem] text-ink-3">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="flex gap-4">
            <Link href="/legal/privacy" className="hover:text-ink-2">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-ink-2">Terms</Link>
            <Link href="/legal/security" className="hover:text-ink-2">Security</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
