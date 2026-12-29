import { CALENDLY_URL } from "@/lib/constants";
import {
  EditorialContactForm,
  LandingHeader,
  RunwayCheck,
} from "@/components/landing-interactive";
import { JsonLd } from "./page-jsonld";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#fafaf8] text-[#1a1a1a]">
      <LandingHeader />
      <JsonLd />

      <main className="flex-1">
        {/* Section 1 — Hero */}
        <section className="pt-24 pb-24 md:pt-32 md:pb-28 px-6 bg-[#1a1a1a]">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono-label !text-gray-500 mb-6">
              Venture Partner &amp; Infrastructure Advisory
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-[76px] font-normal text-white leading-[1.04] mb-7 font-heading max-w-4xl">
              More runway for{" "}
              <span className="italic text-white/90">every stage.</span>
            </h1>
            <p className="text-base md:text-[19px] font-normal text-gray-400 mb-10 max-w-2xl leading-[1.65]">
              We help early-stage startups access $10K+ in cloud credits, then
              cut recurring infrastructure bills by 20%–35% as they scale.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#deliverables"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-gray-200 text-[#1a1a1a] text-sm font-medium rounded-lg transition"
              >
                See what we deliver
              </a>
              <a
                href="#runway-check"
                className="inline-flex items-center gap-2 text-gray-400 text-sm font-medium hover:text-white transition"
              >
                Check your fit
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>

            {/* 3-Stat Horizontal Ledger */}
            <div
              aria-label="Key outcomes"
              className="mt-16 md:mt-20 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
            >
              <div className="border border-white/10 rounded-xl p-6">
                <p className="text-4xl md:text-[44px] font-normal text-white font-heading leading-none">
                  $10K+
                </p>
                <p className="text-gray-400 text-sm mt-3">
                  Starting cloud credits
                </p>
              </div>
              <div className="border border-white/10 rounded-xl p-6">
                <p className="text-4xl md:text-[44px] font-normal text-white font-heading leading-none">
                  20%–35%
                </p>
                <p className="text-gray-400 text-sm mt-3">
                  Post-credit spend reduction
                </p>
              </div>
              <div className="border border-white/10 rounded-xl p-6">
                <p className="text-4xl md:text-[44px] font-normal text-white font-heading leading-none">
                  100%
                </p>
                <p className="text-gray-400 text-sm mt-3">
                  Account ownership stays yours
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 — What We Deliver */}
        <section id="deliverables" className="scroll-mt-20 py-24 md:py-32 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <p className="font-mono-label mb-4">What We Deliver</p>
              <h2 className="text-3xl md:text-[48px] font-normal text-[#1a1a1a] font-heading max-w-2xl leading-[1.1]">
                Built around where your team is today.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-14">
              {/* Stage 01 */}
              <article className="flex flex-col justify-between">
                <div>
                  <div className="w-full h-px bg-gray-300 mb-8" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <p className="font-mono-label">Stage 01 · Launching</p>
                    <p className="text-xs text-gray-500">
                      For Pre-Seed &amp; Early Teams
                    </p>
                  </div>
                  <h3 className="text-2xl md:text-[30px] font-normal text-[#1a1a1a] font-heading mb-6 leading-snug">
                    Unlock $10K+ in cloud credits
                  </h3>
                  <ul className="space-y-3 text-[15px] text-gray-500 leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0" />
                      <span>Application readiness review</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0" />
                      <span>Alignment with startup credit tiers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0" />
                      <span>Zero account passwords or keys requested</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-[#1a1a1a] font-medium hover:text-gray-500 transition text-sm w-fit"
                >
                  Check eligibility &rarr;
                </a>
              </article>

              {/* Stage 02 */}
              <article className="flex flex-col justify-between">
                <div>
                  <div className="w-full h-px bg-gray-300 mb-8" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <p className="font-mono-label">Stage 02 · In Production</p>
                    <p className="text-xs text-gray-500">
                      For Scaling Teams $3K+/mo
                    </p>
                  </div>
                  <h3 className="text-2xl md:text-[30px] font-normal text-[#1a1a1a] font-heading mb-6 leading-snug">
                    Cut recurring bills by 20%–35%
                  </h3>
                  <ul className="space-y-3 text-[15px] text-gray-500 leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0" />
                      <span>15-minute spend baseline review</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0" />
                      <span>
                        Zero-downtime partner matching for volume discounts or
                        automated commitments
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0" />
                      <span>$0 fee to your team</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-[#1a1a1a] font-medium hover:text-gray-500 transition text-sm w-fit"
                >
                  Review current spend &rarr;
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3 — Interactive Runway Check */}
        <section id="runway-check" className="scroll-mt-20 pb-24 md:pb-32 px-6">
          <div className="max-w-5xl mx-auto">
            <RunwayCheck />
          </div>
        </section>

        {/* Section 4 — Contact */}
        <section id="contact" className="scroll-mt-20 pb-28 md:pb-32 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="border-t border-gray-300 pt-20">
              <div className="grid md:grid-cols-2 gap-16 items-start">
                <div>
                  <p className="font-mono-label mb-4">Contact</p>
                  <h2 className="text-3xl md:text-[44px] font-normal text-[#1a1a1a] mb-6 font-heading leading-[1.12]">
                    Start with a 15-minute review.
                  </h2>
                  <p className="text-gray-500 leading-relaxed text-[15px] mb-10">
                    Share where your team is building and we will follow up with
                    a clear starting point for your next 12 months of cloud
                    runway.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <p className="font-mono-label mb-2">Direct email</p>
                      <a
                        href="mailto:team@base261.com"
                        className="text-[#1a1a1a] font-medium hover:text-gray-500 transition"
                      >
                        team@base261.com
                      </a>
                    </div>

                    <div>
                      <a
                        href={CALENDLY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#1a1a1a] font-medium hover:text-gray-500 transition text-sm"
                      >
                        Schedule directly on Calendly &rarr;
                      </a>
                    </div>
                  </div>
                </div>

                <EditorialContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Single-Row Footer */}
      <footer className="bg-[#1a1a1a] py-10 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="text-white text-[19px] tracking-[-0.03em]">
            <span className="font-semibold">base</span>
            <span className="font-light text-white/75">261</span>
          </div>
          <p className="text-xs text-gray-500">&copy; 2026 base261</p>
        </div>
      </footer>
    </div>
  );
}
