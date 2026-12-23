"use client";

import { useState } from "react";
import Link from "next/link";
import "./homepage-v2.css";

interface FormState {
  owner_name: string;
  business_name: string;
  business_type: string;
  phone: string;
  email: string;
  service_area: string;
  current_website: string;
  notes: string;
  hp_field: string;
}

const INITIAL_STATE: FormState = {
  owner_name: "",
  business_name: "",
  business_type: "",
  phone: "",
  email: "",
  service_area: "",
  current_website: "",
  notes: "",
  hp_field: "",
};

export default function ApplyForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const errors: Record<string, string> = {};
    if (!form.owner_name.trim()) errors.owner_name = "Owner name is required.";
    if (!form.business_name.trim())
      errors.business_name = "Business name is required.";
    if (!form.business_type.trim())
      errors.business_type = "Type of business is required.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      errors.phone = "Valid phone number is required.";
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      errors.email = "Valid email address is required.";
    }
    if (!form.service_area.trim())
      errors.service_area = "Service area is required.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          application_type: "founding_member",
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success || data.email_sent !== true) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            "We could not deliver your application right now. Please call or text (919) 351-9505 or email hello@bookmoar.com."
        );
        return;
      }
      setSubmittedId(data.intake_id || data.application_id || "RECEIVED");
    } catch {
      setSubmitError(
        "Unable to submit right now. Please call or text (919) 351-9505."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bm-v2">
      {/* Top Announcement Bar */}
      <div className="bm-topline">
        FOUNDING CLIENT OFFER: FIRST 5 BUSINESSES — $79/MONTH ($149 ONE-TIME
        SETUP)
      </div>

      {/* Navigation */}
      <header className="bm-wrap bm-nav">
        <Link href="/" className="bm-brand" aria-label="Book Moar home">
          BOOK<span className="bm-red">MOAR</span>
        </Link>

        <nav className="bm-navlinks" aria-label="Main navigation">
          <Link href="/#features">Features</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/#product">Dashboard</Link>
          <Link href="/#pricing">Pricing</Link>
          <a href="https://app.bookmoar.com/login">Sign in</a>
          <Link className="bm-button small secondary" href="/">
            ← Back to home
          </Link>
        </nav>
      </header>

      <main>
        <section className="bm-block" style={{ paddingTop: "56px" }}>
          <div className="bm-wrap">
            <div className="bm-pricing-grid" style={{ alignItems: "start" }}>
              {/* Left Column: Offer Terms */}
              <div>
                <span className="bm-eyebrow">Founding member application</span>
                <h1
                  style={{
                    fontSize: "clamp(48px, 6vw, 76px)",
                    textTransform: "uppercase",
                    lineHeight: 0.94,
                  }}
                >
                  Apply for a<br />
                  <span className="bm-red">founder spot.</span>
                </h1>
                <p className="bm-intro">
                  No payment is collected during application. Tell me about your
                  business below and I&apos;ll personally review your
                  application before we get started.
                </p>

                <div className="bm-founder-card" style={{ marginTop: "28px" }}>
                  <div className="bm-founder-top">
                    <span>FOUNDING MEMBER</span>
                    <span>FIRST 5 BUSINESSES ONLY</span>
                  </div>
                  <div className="bm-founder-body">
                    <div className="bm-strike">Regular rate $97/mo</div>
                    <div className="bm-price">
                      $79<small>/mo</small>
                    </div>
                    <p className="bm-setup">$149 one-time setup</p>
                    <p className="bm-terms">
                      Rate locked while continuously subscribed to the original
                      plan. No long-term contract. No payment collected today.
                    </p>
                    <ul className="bm-checklist">
                      <li>Professional website</li>
                      <li>Online booking</li>
                      <li>Missed-call text back</li>
                      <li>Instant lead follow-up</li>
                      <li>Reviews and reminders</li>
                      <li>Customer dashboard</li>
                      <li>Personal onboarding</li>
                      <li>Direct founder support</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column: Application Form or Confirmation */}
              <div className="border border-[#383633] bg-[#171717] p-6 sm:p-9">
                {submittedId ? (
                  <div className="space-y-5" role="status" aria-live="polite">
                    <span className="bm-eyebrow">Application received</span>
                    <h2 style={{ fontSize: "clamp(36px, 4vw, 52px)" }}>
                      You&apos;re on my list.
                    </h2>
                    <div className="border-l-4 border-[#ff2736] bg-[#121212] p-5 text-[#f5f1e8] text-base leading-relaxed">
                      Thanks for applying! I&apos;ll personally review your
                      application and reach out to discuss getting your business
                      set up. No payment has been collected.
                    </div>
                    <p className="text-xs text-[#b4b0a9]">
                      Reference ID:{" "}
                      <strong className="text-[#f5f1e8] font-mono">
                        {submittedId}
                      </strong>
                    </p>
                    <div className="pt-4 border-t border-[#383633] flex flex-wrap gap-3">
                      <Link href="/" className="bm-button">
                        Return to homepage
                      </Link>
                      <a
                        href="tel:9193519505"
                        className="bm-button secondary"
                      >
                        Call / Text (919) 351-9505
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <span className="bm-eyebrow" style={{ marginBottom: "8px" }}>
                        Step 1 of 1 — Manual Review
                      </span>
                      <h2 style={{ fontSize: "clamp(32px, 3.6vw, 46px)" }}>
                        Business details
                      </h2>
                      <p className="text-sm text-[#b4b0a9] mt-2">
                        Required fields are marked with{" "}
                        <span className="text-[#ff2736]">*</span>.
                      </p>
                    </div>

                    {/* Honeypot */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: "-9999px",
                        opacity: 0,
                        height: 0,
                        overflow: "hidden",
                      }}
                    >
                      <label htmlFor="hp_field">Leave blank</label>
                      <input
                        id="hp_field"
                        name="hp_field"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.hp_field}
                        onChange={handleChange}
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="border border-[#ff2736] bg-[#36191e] text-[#f5f1e8] p-3.5 text-sm"
                      >
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="owner_name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                        >
                          Owner name <span className="text-[#ff2736]">*</span>
                        </label>
                        <input
                          id="owner_name"
                          name="owner_name"
                          type="text"
                          required
                          value={form.owner_name}
                          onChange={handleChange}
                          placeholder="e.g. Jordan Taylor"
                          className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                        />
                        {fieldErrors.owner_name && (
                          <p className="text-xs text-[#ff2736] mt-1">
                            {fieldErrors.owner_name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="business_name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                        >
                          Business name{" "}
                          <span className="text-[#ff2736]">*</span>
                        </label>
                        <input
                          id="business_name"
                          name="business_name"
                          type="text"
                          required
                          value={form.business_name}
                          onChange={handleChange}
                          placeholder="e.g. Triangle Auto Spa"
                          className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                        />
                        {fieldErrors.business_name && (
                          <p className="text-xs text-[#ff2736] mt-1">
                            {fieldErrors.business_name}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="business_type"
                          className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                        >
                          Type of business{" "}
                          <span className="text-[#ff2736]">*</span>
                        </label>
                        <input
                          id="business_type"
                          name="business_type"
                          type="text"
                          required
                          value={form.business_type}
                          onChange={handleChange}
                          placeholder="e.g. Mobile detailing, Pressure washing"
                          className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                        />
                        {fieldErrors.business_type && (
                          <p className="text-xs text-[#ff2736] mt-1">
                            {fieldErrors.business_type}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="service_area"
                          className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                        >
                          Service area{" "}
                          <span className="text-[#ff2736]">*</span>
                        </label>
                        <input
                          id="service_area"
                          name="service_area"
                          type="text"
                          required
                          value={form.service_area}
                          onChange={handleChange}
                          placeholder="e.g. Raleigh / Wake County, NC"
                          className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                        />
                        {fieldErrors.service_area && (
                          <p className="text-xs text-[#ff2736] mt-1">
                            {fieldErrors.service_area}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                        >
                          Phone number{" "}
                          <span className="text-[#ff2736]">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="(919) 555-0142"
                          className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                        />
                        {fieldErrors.phone && (
                          <p className="text-xs text-[#ff2736] mt-1">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                        >
                          Email address{" "}
                          <span className="text-[#ff2736]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@yourbusiness.com"
                          className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                        />
                        {fieldErrors.email && (
                          <p className="text-xs text-[#ff2736] mt-1">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="current_website"
                        className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                      >
                        Current website{" "}
                        <span className="text-[#b4b0a9] font-normal">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="current_website"
                        name="current_website"
                        type="text"
                        value={form.current_website}
                        onChange={handleChange}
                        placeholder="https://yourbusiness.com or none yet"
                        className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="notes"
                        className="block text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-1.5"
                      >
                        Additional notes{" "}
                        <span className="text-[#b4b0a9] font-normal">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={3}
                        value={form.notes}
                        onChange={handleChange}
                        placeholder="Anything helpful about your services, schedule, or goals..."
                        className="w-full bg-[#101010] border border-[#383633] focus:border-[#ff2736] focus:outline-none px-3.5 py-3 text-sm text-[#f5f1e8] placeholder:text-[#7c7872]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="bm-button w-full"
                    >
                      {submitting
                        ? "Submitting application..."
                        : "Submit founding member application ↗"}
                    </button>

                    <p className="bm-note">
                      No payment is collected now. I&apos;ll personally review
                      your application and reach out to confirm one of the five
                      founding spots before any billing.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bm-footer">
        <div className="bm-wrap">
          <div className="bm-footer-grid">
            <div>
              <Link className="bm-brand" href="/">
                BOOK<span className="bm-red">MOAR</span>
              </Link>
              <p>
                Websites, bookings and follow-up for local businesses. Built in
                North Carolina.
              </p>
            </div>
            <div className="bm-footer-links">
              <Link href="/#features">Features</Link>
              <Link href="/#how">How it works</Link>
              <Link href="/#pricing">Pricing</Link>
              <Link href="/#faq">FAQ</Link>
              <Link href="/about">About</Link>
              <a href="https://app.bookmoar.com/login">Client login</a>
            </div>
          </div>
          <div className="bm-legal">
            <span>© {new Date().getFullYear()} Book Moar</span>
            <span>Built in North Carolina</span>
            <span>
              <Link href="/privacy">Privacy</Link> &nbsp;{" "}
              <Link href="/terms">Terms</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
