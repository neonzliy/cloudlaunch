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
    <header className="sticky top-0 z-50 w-full bg-[#1a1a1a]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="text-[19px] text-white tracking-[-0.03em] shrink-0"
        >
          <span className="font-semibold">base</span>
          <span className="font-light text-white/75">261</span>
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13px] font-normal text-gray-400"
          >
            <a href="#deliverables" className="hover:text-white transition">
              What We Deliver
            </a>
            <a href="#runway-check" className="hover:text-white transition">
              Runway Check
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 bg-white hover:bg-gray-200 text-[#1a1a1a] text-[13px] font-medium rounded-lg transition whitespace-nowrap"
            >
              Book a 15-min call
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="md:hidden p-2 text-white"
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
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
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
          className="md:hidden bg-[#1a1a1a] border-t border-white/10 px-6 py-5"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-4 text-sm text-gray-400">
            <a
              href="#deliverables"
              onClick={() => setMenuOpen(false)}
              className="hover:text-white transition"
            >
              What We Deliver
            </a>
            <a
              href="#runway-check"
              onClick={() => setMenuOpen(false)}
              className="hover:text-white transition"
            >
              Runway Check
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-white transition"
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
    <div className="bg-[#1a1a1a] rounded-2xl p-8 md:p-14 text-white">
      <p className="font-mono-label !text-gray-500 mb-4">
        Interactive Runway Check
      </p>
      <h2 className="text-3xl md:text-[42px] font-normal text-white font-heading max-w-2xl leading-[1.12]">
        Find your starting point in 10 seconds.
      </h2>

      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="runway-spend"
            className="text-[13px] font-medium text-gray-400"
          >
            Monthly cloud spend
          </label>
          <select
            id="runway-spend"
            value={spend}
            onChange={(e) => setSpend(e.target.value as SpendTier)}
            className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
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
            className="text-[13px] font-medium text-gray-400"
          >
            Credit status
          </label>
          <select
            id="runway-credits"
            value={creditStatus}
            onChange={(e) => setCreditStatus(e.target.value as CreditStatus)}
            className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
          >
            <option value="not_applied">Haven&apos;t applied</option>
            <option value="active">Credits active</option>
            <option value="expired">Credits expired or paying full rate</option>
          </select>
        </div>
      </div>

      <div className="mt-8 border border-white/10 rounded-xl p-6 md:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="font-mono-label !text-gray-500 mb-2">
            Recommended starting point
          </p>
          <p
            aria-live="polite"
            className="text-2xl md:text-[28px] font-normal text-white font-heading leading-snug"
          >
            {recommendation}
          </p>
        </div>

        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-5 py-3 bg-white hover:bg-gray-200 text-[#1a1a1a] text-sm font-medium rounded-lg transition shrink-0"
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
      className="bg-[#f0f0ec] rounded-2xl p-8 md:p-10 space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13px] font-medium text-gray-600 mb-1.5"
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
            className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a1a1a]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13px] font-medium text-gray-600 mb-1.5"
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
            className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a1a1a]/20"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-[13px] font-medium text-gray-600 mb-1.5"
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
            className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a1a1a]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-stage"
            className="block text-[13px] font-medium text-gray-600 mb-1.5"
          >
            Stage / Monthly Spend
          </label>
          <select
            id="contact-stage"
            name="stage"
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#1a1a1a]/20 cursor-pointer"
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

      <div>
        <label
          htmlFor="contact-note"
          className="block text-[13px] font-medium text-gray-600 mb-1.5"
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
          className="w-full px-4 py-3 bg-white border-0 rounded-lg text-sm text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a1a1a]/20 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#1a1a1a] hover:bg-[#333] text-white font-medium py-3.5 rounded-lg transition text-sm cursor-pointer"
      >
        Request 15-min review
      </button>

      {calendlyFallbackUrl && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 bg-white border border-gray-300 rounded-lg text-sm text-[#1a1a1a] leading-relaxed"
        >
          Opening Calendly in a new tab to confirm your 15-minute review. If
          your browser blocked the popup,{" "}
          <a
            href={calendlyFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2 hover:text-gray-600 transition"
          >
            continue to Calendly here
          </a>
          .
        </div>
      )}
    </form>
  );
}
