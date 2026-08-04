import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContactForm } from "./ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell us the problem other teams called impossible. A senior engineer replies within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="pt-[clamp(48px,9vh,96px)] pb-[clamp(48px,9vh,96px)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left, the pitch */}
          <div>
            <Eyebrow>Start a project</Eyebrow>
            <h1 className="mt-5 max-w-[14ch] text-[length:var(--step-4)] font-semibold">
              Tell us the problem other teams called{" "}
              <span className="grad-ink">impossible.</span>
            </h1>
            <p className="mt-6 max-w-[44ch] text-[length:var(--step-1)] text-ink-2">
              Share as much or as little as you have. If it&apos;s a fit, we&apos;ll set up a
              30-minute technical scoping call, engineers only, no sales.
            </p>

            <dl className="mt-10 flex flex-col gap-5 border-t border-line pt-8">
              <div>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-3">Direct</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.contactEmail}`} className="text-ink-2 hover:text-accent">
                    {site.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-3">Response</dt>
                <dd className="mt-1 text-ink-2">Within one business day.</dd>
              </div>
              <div id="call">
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-3">Markets</dt>
                <dd className="mt-1 text-ink-2">US · UK · EU · GCC · APAC, we work in your timezone.</dd>
              </div>
            </dl>
          </div>

          {/* Right, the form */}
          <div className="rounded-[var(--r-xl)] border border-line bg-surface/60 p-6 backdrop-blur-[10px] sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
