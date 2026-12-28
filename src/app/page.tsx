import { CALENDLY_URL } from "@/lib/constants";
import {
  EditorialContactForm,
  LandingHeader,
  RunwayCheck,
} from "@/components/landing-interactive";
import { JsonLd } from "./page-jsonld";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-paper text-ink">
      <LandingHeader />
      <JsonLd />

      <main className="flex-1">
        {/* Section 1 — Hero */}
        <section className="pt-16 pb-16 md:pt-24 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-4">
              VENTURE PARTNER &amp; INFRASTRUCTURE ADVISORY
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-[68px] font-normal tracking-tight text-ink leading-[1.06] max-w-[16ch]">
              More runway for every stage.
            </h1>
            <p className="mt-6 text-lg text-muted leading-relaxed max-w-2xl">
              We help early-stage startups access $10K+ in cloud credits, then
              cut recurring infrastructure bills by 20%–35% as they scale.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#deliverables"
                className="inline-flex items-center justify-center px-5 py-3 bg-forest text-paper text-sm font-medium rounded-none border border-forest hover:bg-[#162c23] hover:border-[#162c23] transition-colors"
              >
                See what we deliver
              </a>
              <a
                href="#runway-check"
                className="inline-flex items-center justify-center px-5 py-3 bg-transparent text-ink text-sm font-medium rounded-none border border-hairline hover:border-ink hover:bg-surface transition-colors"
              >
                Check your fit
              </a>
            </div>

            {/* 3-Stat Horizontal Ledger */}
            <div
              aria-label="Key outcomes"
              className="mt-14 md:mt-20 pt-9 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-8"
            >
              <div className="sm:pr-4">
                <p className="font-serif text-4xl md:text-[44px] font-medium tracking-tight text-ink leading-none">
                  $10K+
                </p>
                <p className="mt-2.5 text-sm text-muted">
                  Starting cloud credits
                </p>
              </div>
              <div className="pt-6 sm:pt-0 border-t sm:border-t-0 border-hairline sm:pr-4">
                <p className="font-serif text-4xl md:text-[44px] font-medium tracking-tight text-ink leading-none">
                  20%–35%
                </p>
                <p className="mt-2.5 text-sm text-muted">
                  Post-credit spend reduction
                </p>
              </div>
              <div className="pt-6 sm:pt-0 border-t sm:border-t-0 border-hairline">
                <p className="font-serif text-4xl md:text-[44px] font-medium tracking-tight text-ink leading-none">
                  100%
                </p>
                <p className="mt-2.5 text-sm text-muted">
                  Account ownership stays yours
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 — What We Deliver */}
        <section
          id="deliverables"
          className="scroll-mt-20 py-16 md:py-20 px-6 border-t border-hairline"
        >
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-4">
              WHAT WE DELIVER
            </p>
            <h2 className="font-serif text-3xl md:text-[44px] font-normal tracking-tight text-ink leading-[1.15] max-w-2xl">
              Built around where your team is today.
            </h2>

            <div className="mt-12 border-t border-b border-hairline grid md:grid-cols-2">
              {/* Stage 01 */}
              <article className="py-9 md:py-10 md:pr-10 flex flex-col justify-between">
                <div>
                  <div className="pb-5 border-b border-hairline flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-forest">
                      Stage 01 · Launching
                    </span>
                    <span className="text-[13px] text-muted">
                      For Pre-Seed &amp; Early Teams
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl md:text-[28px] font-medium tracking-tight text-ink leading-snug">
                    Unlock $10K+ in cloud credits
                  </h3>

                  <ul className="mt-6 space-y-3 text-[15px] text-muted">
                    <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-forest">
                      Application readiness review
                    </li>
                    <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-forest">
                      Alignment with startup credit tiers
                    </li>
                    <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-forest">
                      Zero account passwords or keys requested
                    </li>
                  </ul>
                </div>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-forest border-b border-transparent hover:border-forest pb-0.5 w-fit transition-colors"
                >
                  Check eligibility &rarr;
                </a>
              </article>

              {/* Stage 02 */}
              <article className="py-9 md:py-10 md:pl-10 border-t md:border-t-0 md:border-l border-hairline flex flex-col justify-between">
                <div>
                  <div className="pb-5 border-b border-hairline flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-forest">
                      Stage 02 · In Production
                    </span>
                    <span className="text-[13px] text-muted">
                      For Scaling Teams $3K+/mo
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl md:text-[28px] font-medium tracking-tight text-ink leading-snug">
                    Cut recurring bills by 20%–35%
                  </h3>

                  <ul className="mt-6 space-y-3 text-[15px] text-muted">
                    <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-forest">
                      15-minute spend baseline review
                    </li>
                    <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-forest">
                      Zero-downtime partner matching for volume discounts or
                      automated commitments
                    </li>
                    <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-forest">
                      $0 fee to your team
                    </li>
                  </ul>
                </div>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-forest border-b border-transparent hover:border-forest pb-0.5 w-fit transition-colors"
                >
                  Review current spend &rarr;
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3 — Interactive Runway Check */}
        <section id="runway-check" className="scroll-mt-20 py-14 md:py-18 px-6">
          <div className="max-w-5xl mx-auto">
            <RunwayCheck />
          </div>
        </section>

        {/* Section 4 — Contact */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 md:py-22 px-6 border-t border-hairline"
        >
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-12 gap-12 md:gap-14 items-start">
              <div className="md:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-4">
                  CONTACT
                </p>
                <h2 className="font-serif text-3xl md:text-[42px] font-normal tracking-tight text-ink leading-[1.15]">
                  Start with a 15-minute review.
                </h2>
                <p className="mt-5 text-base text-muted leading-relaxed">
                  Share where your team is building and we will follow up with a
                  clear starting point for your next 12 months of cloud runway.
                </p>

                <div className="mt-9 pt-8 border-t border-hairline space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted mb-1">
                      Direct email
                    </p>
                    <a
                      href="mailto:team@base261.com"
                      className="text-base font-medium text-ink border-b border-hairline hover:border-ink pb-0.5 transition-colors"
                    >
                      team@base261.com
                    </a>
                  </div>

                  <div>
                    <a
                      href={CALENDLY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-forest border-b border-transparent hover:border-forest pb-0.5 transition-colors"
                    >
                      Schedule directly on Calendly &rarr;
                    </a>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7">
                <EditorialContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Single-Row Footer */}
      <footer className="border-t border-hairline py-7 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <span className="font-serif text-lg font-medium tracking-tight text-ink">
            base261
          </span>
          <span className="text-[13px] text-muted">&copy; 2026 base261</span>
        </div>
      </footer>
    </div>
  );
}
