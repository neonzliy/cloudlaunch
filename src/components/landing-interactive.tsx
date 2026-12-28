"use client";

import { useState, type FormEvent } from "react";
import { CALENDLY_URL } from "@/lib/constants";

type SpendTier = "under_1k" | "1k_3k" | "3k_15k" | "15k_plus";
type CreditStatus = "not_applied" | "active" | "expired";

function getRunwayRecommendation(
  spend: SpendTier,
  creditStatus: CreditStatus
): string {
  if (creditStatus === "not_applied") {
    return "Start with Stage 01: $10K+ in credits (4–12+ months runway).";
  }
  if (creditStatus === "active" && (spend === "under_1k" || spend === "1k_3k")) {
    return "Monitor burn; review spend options 60 days before expiry.";
  }
  if (creditStatus === "active" && (spend === "3k_15k" || spend === "15k_plus")) {
    return "Plan your Stage 02 transition now for 20%–35% off.";
  }
  if (creditStatus === "expired" && spend === "3k_15k") {
    return "Start with Stage 02: save roughly $9K–$45K/year.";
  }
  if (creditStatus === "expired" && spend === "15k_plus") {
    return "Start with Stage 02: cut 20%–35% off monthly bills.";
  }
  return "Optimize idle resources; unlock Stage 02 savings at $3K+/mo.";
}

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-5xl mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-serif text-2xl font-medium tracking-tight text-ink leading-none shrink-0"
        >
          base261
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
          >
            <a href="#deliverables" className="hover:text-ink transition-colors">
              What We Deliver
            </a>
            <a href="#runway-check" className="hover:text-ink transition-colors">
              Runway Check
            </a>
            <a href="#contact" className="hover:text-ink transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2.5 bg-forest text-paper text-sm font-medium rounded-none border border-forest hover:bg-[#162c23] hover:border-[#162c23] transition-colors whitespace-nowrap"
            >
              Book a 15-min call
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline text-ink rounded-none hover:border-ink transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    strokeWidth={1.5}
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hairline bg-paper px-6 py-4"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-3.5 text-sm font-medium text-muted">
            <a
              href="#deliverables"
              onClick={() => setMenuOpen(false)}
              className="hover:text-ink transition-colors"
            >
              What We Deliver
            </a>
            <a
              href="#runway-check"
              onClick={() => setMenuOpen(false)}
              className="hover:text-ink transition-colors"
            >
              Runway Check
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-ink transition-colors"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function RunwayCheck() {
  const [spend, setSpend] = useState<SpendTier>("3k_15k");
  const [creditStatus, setCreditStatus] = useState<CreditStatus>("expired");

  const recommendation = getRunwayRecommendation(spend, creditStatus);

  return (
    <div className="bg-surface border border-hairline rounded-none p-7 sm:p-10 md:p-12">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-4">
        INTERACTIVE RUNWAY CHECK
      </p>
      <h2 className="font-serif text-3xl md:text-[42px] font-normal tracking-tight text-ink leading-[1.15] max-w-2xl">
        Find your starting point in 10 seconds.
      </h2>

      <div className="mt-9 grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="runway-spend"
            className="text-[13px] font-medium text-ink"
          >
            Monthly cloud spend
          </label>
          <select
            id="runway-spend"
            value={spend}
            onChange={(e) => setSpend(e.target.value as SpendTier)}
            className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink focus:outline-none focus:border-forest transition-colors cursor-pointer"
          >
            <option value="under_1k">Under $1K</option>
            <option value="1k_3k">$1K–$3K</option>
            <option value="3k_15k">$3K–$15K</option>
            <option value="15k_plus">$15K+</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="runway-credits"
            className="text-[13px] font-medium text-ink"
          >
            Credit status
          </label>
          <select
            id="runway-credits"
            value={creditStatus}
            onChange={(e) => setCreditStatus(e.target.value as CreditStatus)}
            className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink focus:outline-none focus:border-forest transition-colors cursor-pointer"
          >
            <option value="not_applied">Haven&apos;t applied</option>
            <option value="active">Credits active</option>
            <option value="expired">Credits expired or paying full rate</option>
          </select>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-hairline flex flex-col items-start gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted mb-2">
            Recommended starting point
          </p>
          <p
            aria-live="polite"
            className="font-serif text-2xl md:text-[30px] font-normal text-ink leading-[1.3]"
          >
            {recommendation}
          </p>
        </div>

        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-5 py-3 bg-forest text-paper text-sm font-medium rounded-none border border-forest hover:bg-[#162c23] hover:border-[#162c23] transition-colors"
        >
          Book a 15-min review &rarr;
        </a>
      </div>
    </div>
  );
}

export function EditorialContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [stage, setStage] = useState("Scaling · $3K–$15K/mo");
  const [note, setNote] = useState("");
  const [calendlyFallbackUrl, setCalendlyFallbackUrl] = useState<string | null>(
    null
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const params = new URLSearchParams();
    if (trimmedName) params.set("name", trimmedName);
    if (trimmedEmail) params.set("email", trimmedEmail);

    const qs = params.toString();
    const targetUrl = qs ? `${CALENDLY_URL}?${qs}` : CALENDLY_URL;

    window.open(targetUrl, "_blank", "noopener,noreferrer");
    setCalendlyFallbackUrl(targetUrl);

    // Keep existing /api/contact backend submission in parallel (non-blocking)
    if (trimmedName && trimmedEmail) {
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          company: company.trim(),
          stage,
          note: note.trim(),
        }),
      }).catch(() => {
        // Calendly redirect already handled client-side
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-hairline rounded-none p-7 sm:p-9 space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="text-[13px] font-medium text-ink"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink placeholder:text-muted/60 focus:outline-none focus:border-forest transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="text-[13px] font-medium text-ink"
          >
            Work email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink placeholder:text-muted/60 focus:outline-none focus:border-forest transition-colors"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-company"
            className="text-[13px] font-medium text-ink"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Labs"
            className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink placeholder:text-muted/60 focus:outline-none focus:border-forest transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-stage"
            className="text-[13px] font-medium text-ink"
          >
            Stage / Monthly Spend
          </label>
          <select
            id="contact-stage"
            name="stage"
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink focus:outline-none focus:border-forest transition-colors cursor-pointer"
          >
            <option value="Pre-seed · Under $1K/mo">
              Pre-seed · Under $1K/mo
            </option>
            <option value="Early · $1K–$3K/mo">Early · $1K–$3K/mo</option>
            <option value="Scaling · $3K–$15K/mo">Scaling · $3K–$15K/mo</option>
            <option value="Growth · $15K+/mo">Growth · $15K+/mo</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-note"
          className="text-[13px] font-medium text-ink"
        >
          Optional note
        </label>
        <textarea
          id="contact-note"
          name="note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Cloud provider, current credit status, or upcoming infrastructure milestones"
          className="w-full px-3.5 py-3 bg-paper border border-hairline rounded-none text-[15px] text-ink placeholder:text-muted/60 focus:outline-none focus:border-forest transition-colors resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full px-5 py-3.5 bg-forest text-paper text-sm font-medium rounded-none border border-forest hover:bg-[#162c23] hover:border-[#162c23] transition-colors cursor-pointer"
      >
        Request 15-min review
      </button>

      {calendlyFallbackUrl && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 bg-paper border border-forest rounded-none text-sm text-ink leading-relaxed"
        >
          Opening Calendly in a new tab to confirm your 15-minute review. If
          your browser blocked the popup,{" "}
          <a
            href={calendlyFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest font-semibold underline underline-offset-2"
          >
            continue to Calendly here
          </a>
          .
        </div>
      )}
    </form>
  );
}
