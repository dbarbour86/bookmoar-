"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./homepage-v2.css";

type DemoTab = "today" | "jobs" | "people";

export default function HomepageV2() {
  const [activeTab, setActiveTab] = useState<DemoTab>("today");
  const [offerOpen, setOfferOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOfferOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="bm-v2">
      {/* Top Announcement Bar */}
      <div className="bm-topline">
        FOUNDING CLIENT OFFER: FIRST 5 BUSINESSES —{" "}
        <a href="#pricing">LOCK IN $79/MONTH</a>
      </div>

      {/* Navigation */}
      <header className="bm-wrap bm-nav">
        <Link href="/" className="bm-brand" aria-label="Book Moar home">
          BOOK<span className="bm-red">MOAR</span>
        </Link>

        <nav className="bm-navlinks" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#product">Dashboard</a>
          <a href="#pricing">Pricing</a>
          <a href="https://app.bookmoar.com/login">Sign in</a>
          <Link className="bm-button small" href="/apply">
            Get started ↗
          </Link>
          <button
            type="button"
            className="bm-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            Menu
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="bm-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[#383633] pb-5">
            <Link
              href="/"
              className="bm-brand"
              onClick={() => setMobileMenuOpen(false)}
            >
              BOOK<span className="bm-red">MOAR</span>
            </Link>
            <button
              type="button"
              className="bm-menu-btn !inline-flex"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              Close ✕
            </button>
          </div>
          <nav className="flex flex-col gap-5 py-8 text-lg font-bold">
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>
              Features
            </a>
            <a href="#how" onClick={() => setMobileMenuOpen(false)}>
              How it works
            </a>
            <a href="#product" onClick={() => setMobileMenuOpen(false)}>
              Dashboard
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </a>
            <Link href="/apply" onClick={() => setMobileMenuOpen(false)}>
              Apply (Founder Offer)
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
              About Derek
            </Link>
            <a
              href="https://app.bookmoar.com/login"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign in
            </a>
          </nav>
          <div className="mt-auto pt-6 border-t border-[#383633]">
            <Link
              href="/apply"
              className="bm-button w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Claim your spot ↗
            </Link>
          </div>
        </div>
      )}

      <main>
        {/* Hero */}
        <section className="bm-hero">
          <div className="bm-wrap">
            <div className="bm-hero-grid">
              <div>
                <span className="bm-eyebrow">
                  Built for local service businesses
                </span>
                <h1>
                  <span>Missed calls.</span>
                  <span className="bm-red">Missed money.</span>
                </h1>
                <p className="bm-sub">Book jobs. Not voicemails.</p>
                <p className="bm-desc">
                  Your website, booking calendar, customer follow-up and Google
                  review requests. One simple system that works while you&apos;re
                  out doing the work.
                </p>
                <div className="bm-actions">
                  <Link className="bm-button" href="/apply">
                    Claim your spot ↗
                  </Link>
                  <a className="bm-button secondary" href="#how">
                    See how it works
                  </a>
                </div>
                <p className="bm-note">
                  No long-term contract. Personal setup and support.
                </p>
              </div>

              <div>
                <div className="bm-screen">
                  <div className="bm-screen-top">
                    <span className="bm-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>app.bookmoar.com</span>
                    <span>Demo preview</span>
                  </div>
                  <div className="bm-screen-main">
                    <aside className="bm-side">
                      <span className="bm-brand">
                        BOOK<span className="bm-red">MOAR</span>
                      </span>
                      <div className="active">⌂ &nbsp; Today</div>
                      <div>▦ &nbsp; Jobs</div>
                      <div>⊙ &nbsp; People</div>
                      <div>$ &nbsp; Money</div>
                      <div>··· &nbsp; More</div>
                    </aside>
                    <div className="bm-dash">
                      <div className="bm-dash-top">
                        <span>Good morning.</span>
                        <span>Today</span>
                      </div>
                      <h3>
                        2 PEOPLE <span className="bm-red">NEED YOU.</span>
                      </h3>
                      <div className="bm-dashrow">
                        <span className="bm-dash-icon">↗</span>
                        <div>
                          <b>New website inquiry</b>
                          <small>Service request · Just now</small>
                        </div>
                        <span className="bm-view">VIEW →</span>
                      </div>
                      <div className="bm-dashrow">
                        <span className="bm-dash-icon">↳</span>
                        <div>
                          <b>Missed call recovered</b>
                          <small>Customer replied · 12 min ago</small>
                        </div>
                        <span className="bm-view">REPLY →</span>
                      </div>
                      <h4>Today&apos;s schedule</h4>
                      <div className="bm-schedule-row">
                        <strong>9:00 AM</strong>
                        <span>Service appointment</span>
                      </div>
                      <div className="bm-schedule-row">
                        <strong>1:30 PM</strong>
                        <span>New booking</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="bm-preview-caption">
                  Illustrative interface preview with example data
                </p>
              </div>
            </div>

            {/* Founding Member Offer Bar */}
            <div className="bm-offer-bar">
              <div className="bm-offer-title">
                Founding
                <br />
                member
                <br />
                program
              </div>
              <div>
                <div className="bm-price">
                  $79<small>/mo</small>
                </div>
                <p className="bm-setup">$149 one-time setup</p>
              </div>
              <div className="bm-detail">
                First five businesses. Lock in your founding rate while
                subscribed to your original plan.
              </div>
              <a className="bm-button" href="#pricing">
                View offer ↗
              </a>
            </div>

            {/* Quick 4-Column Summary */}
            <div className="bm-quick">
              <div>
                <b>Capture leads</b>
                <span>Website + missed calls</span>
              </div>
              <div>
                <b>Follow up fast</b>
                <span>Instant SMS and email</span>
              </div>
              <div>
                <b>Book jobs</b>
                <span>Online scheduling</span>
              </div>
              <div>
                <b>Build trust</b>
                <span>Automated review requests</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bm-block" id="features">
          <div className="bm-wrap">
            <div className="bm-section-top">
              <h2>
                Everything you need.
                <br />
                <span className="bm-red">Nothing you don&apos;t.</span>
              </h2>
              <p>
                Purpose-built for busy service business owners. Get the tools
                that help keep inquiries, appointments and customer
                conversations moving.
              </p>
            </div>
            <div className="bm-feature-grid">
              <article className="bm-feature">
                <span className="bm-symbol">↗</span>
                <h3>Website + booking</h3>
                <p>
                  A professional, mobile-ready website with forms and online
                  scheduling that fit the services you actually offer.
                </p>
              </article>
              <article className="bm-feature">
                <span className="bm-symbol">↩</span>
                <h3>Missed-call text back</h3>
                <p>
                  Can&apos;t answer while you&apos;re on a job? Send an
                  automatic text so the caller has a way to keep the
                  conversation going.
                </p>
              </article>
              <article className="bm-feature">
                <span className="bm-symbol">↯</span>
                <h3>Instant follow-up</h3>
                <p>
                  Respond to new website inquiries with automated messages. Keep
                  replies and customer details in one place.
                </p>
              </article>
              <article className="bm-feature">
                <span className="bm-symbol">★</span>
                <h3>Appointment reminders + reviews</h3>
                <p>
                  Remind customers before their appointments and request honest
                  Google reviews after completed jobs.
                </p>
              </article>
              <article className="bm-feature">
                <span className="bm-symbol">▦</span>
                <h3>Know what&apos;s happening</h3>
                <p>
                  Manage your leads, bookings, conversations and customer list
                  from a straightforward dashboard, even on your phone.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* How It Works (Cream Section) */}
        <section id="how" className="bm-block bm-workflow">
          <div className="bm-wrap">
            <div className="bm-section-top">
              <h2>
                From missed call
                <br />
                to booked job.
              </h2>
              <p>
                You don&apos;t need to stop working just because the phone
                rings. Here&apos;s how the system can help when you&apos;re
                busy.
              </p>
            </div>
            <div className="bm-flowgrid">
              <div className="bm-flowsteps">
                <article className="bm-step">
                  <span className="bm-num">01</span>
                  <div>
                    <h3>Customer reaches out</h3>
                    <p>
                      A potential customer calls or submits an inquiry from your
                      website.
                    </p>
                  </div>
                </article>
                <article className="bm-step">
                  <span className="bm-num">02</span>
                  <div>
                    <h3>Book Moar follows up</h3>
                    <p>
                      With your settings and messaging permissions in place, the
                      system responds and keeps the inquiry organized.
                    </p>
                  </div>
                </article>
                <article className="bm-step">
                  <span className="bm-num">03</span>
                  <div>
                    <h3>You book the job</h3>
                    <p>
                      Reply, confirm an appointment and keep the booking details
                      in your calendar.
                    </p>
                  </div>
                </article>
              </div>
              <div className="bm-smsdemo">
                <div className="bm-sms-title">
                  <span>Missed-call text back</span>
                  <small>Example conversation</small>
                </div>
                <div className="bm-bubble out">
                  <div className="bm-sms-label">Business · Automatic text</div>
                  Hey! Sorry I missed your call. How can I help? Reply STOP to
                  opt out.
                </div>
                <div className="bm-bubble">
                  <div className="bm-sms-label">Customer</div>
                  Hey, I&apos;m looking to book a service for Friday. Do you
                  have anything available?
                </div>
                <div className="bm-bubble out">
                  <div className="bm-sms-label">Business · Owner reply</div>
                  Absolutely! Here&apos;s our booking link. Pick a time that
                  works for you.
                </div>
                <div className="bm-sms-confirm">
                  ✓ Customer inquiry captured
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Demo */}
        <section id="product" className="bm-block">
          <div className="bm-wrap bm-product-grid">
            <div>
              <span className="bm-eyebrow">Your business, at a glance</span>
              <h2>
                Open it.
                <br />
                Know what
                <br />
                <span className="bm-red">needs you.</span>
              </h2>
              <p className="bm-intro">
                No complicated software to learn. Just the things you need to
                run your day, on your phone or computer.
              </p>
              <ul className="bm-checklist">
                <li>See who&apos;s waiting on you</li>
                <li>Manage upcoming appointments</li>
                <li>Reply and follow up from one inbox</li>
                <li>Keep customer records organized</li>
              </ul>
            </div>

            <div className="bm-product-demo">
              <div
                className="bm-demo-nav"
                role="tablist"
                aria-label="Example dashboard views"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "today"}
                  aria-controls="panel-today"
                  onClick={() => setActiveTab("today")}
                >
                  Today
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "jobs"}
                  aria-controls="panel-jobs"
                  onClick={() => setActiveTab("jobs")}
                >
                  Jobs
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "people"}
                  aria-controls="panel-people"
                  onClick={() => setActiveTab("people")}
                >
                  People
                </button>
              </div>

              <div
                className="bm-demo-pane"
                id="panel-today"
                role="tabpanel"
                hidden={activeTab !== "today"}
              >
                <span className="bm-eyebrow">Waiting on you</span>
                <h3>
                  2 people <span className="bm-red">need you.</span>
                </h3>
                <div className="bm-dashrow">
                  <span className="bm-dash-icon">↗</span>
                  <div>
                    <b>New website inquiry</b>
                    <small>Customer requested an estimate</small>
                  </div>
                  <span className="bm-view">VIEW LEAD →</span>
                </div>
                <div className="bm-dashrow">
                  <span className="bm-dash-icon">↩</span>
                  <div>
                    <b>New customer reply</b>
                    <small>Asked about availability</small>
                  </div>
                  <span className="bm-view">REPLY →</span>
                </div>
              </div>

              <div
                className="bm-demo-pane"
                id="panel-jobs"
                role="tabpanel"
                hidden={activeTab !== "jobs"}
              >
                <span className="bm-eyebrow">Today&apos;s schedule</span>
                <h3>2 scheduled jobs</h3>
                <div className="bm-schedule-row">
                  <strong>9:00 AM</strong>
                  <span>Service appointment</span>
                  <span className="bm-pill">Confirmed</span>
                </div>
                <div className="bm-schedule-row">
                  <strong>1:30 PM</strong>
                  <span>Service appointment</span>
                  <span className="bm-pill">Confirmed</span>
                </div>
              </div>

              <div
                className="bm-demo-pane"
                id="panel-people"
                role="tabpanel"
                hidden={activeTab !== "people"}
              >
                <span className="bm-eyebrow">Customer inbox</span>
                <h3>Stay on top of replies.</h3>
                <div className="bm-dashrow">
                  <span className="bm-dash-icon">JD</span>
                  <div>
                    <b>Jamie D.</b>
                    <small>Are you available this weekend?</small>
                  </div>
                  <span className="bm-view">NEEDS REPLY</span>
                </div>
                <div className="bm-dashrow">
                  <span className="bm-dash-icon">AR</span>
                  <div>
                    <b>Alex R.</b>
                    <small>Thanks for confirming!</small>
                  </div>
                  <span className="bm-view">READ</span>
                </div>
              </div>

              <p className="bm-preview-caption">
                Interactive demo. Example data, not live customer records.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bm-block">
          <div className="bm-wrap bm-pricing-grid">
            <div>
              <span className="bm-eyebrow">Founding member program</span>
              <h2>
                Get in early.
                <br />
                <span className="bm-red">Keep your rate.</span>
              </h2>
              <p className="bm-intro">
                I&apos;m looking for the first five local service businesses to
                grow with Book Moar. Get the system set up for you, work
                directly with me, and lock in your founding member rate.
              </p>
              <p className="bm-founder-plain">
                Built by Derek in North Carolina. Real support from the person
                building the product.
              </p>
            </div>

            <div className="bm-founder-card">
              <div className="bm-founder-top">
                <span>FOUNDING MEMBER</span>
                <span>FIRST 5 BUSINESSES</span>
              </div>
              <div className="bm-founder-body">
                <div className="bm-strike">Regular rate $97/mo</div>
                <div className="bm-price">
                  $79<small>/mo</small>
                </div>
                <p className="bm-setup">$149 one-time setup</p>
                <p className="bm-terms">
                  Locked-in rate while continuously subscribed to your original
                  plan. No long-term contract.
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
                <Link href="/apply" className="bm-button">
                  Claim your founder spot ↗
                </Link>
                <p className="bm-note">
                  Included usage, any additional messaging charges and payment
                  processing fees are explained before you sign up. Online
                  payment availability depends on payment onboarding.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bm-block" id="faq">
          <div className="bm-wrap bm-faq-grid">
            <div>
              <h2>
                Frequently
                <br />
                asked <span className="bm-red">questions.</span>
              </h2>
              <p className="bm-intro">
                Straight answers, before you sign up.
              </p>
            </div>
            <div>
              <details open>
                <summary>Why is founder pricing lower?</summary>
                <p>
                  I&apos;m bringing on the first five businesses at a reduced
                  rate in exchange for real-world feedback as Book Moar grows.
                </p>
              </details>
              <details>
                <summary>Will my $79 rate increase?</summary>
                <p>
                  Your founding rate remains locked while you continuously
                  subscribe to your original plan. Future add-ons and higher
                  usage tiers may have separate pricing.
                </p>
              </details>
              <details>
                <summary>Do I have to sign a long-term contract?</summary>
                <p>
                  No long-term contract. Your setup fee is separate from the
                  monthly subscription. We&apos;ll explain cancellation and
                  billing terms before you start.
                </p>
              </details>
              <details>
                <summary>What if I already have a website?</summary>
                <p>
                  We can review your current website and see how Book Moar can
                  connect to it, rather than replacing a site that already works
                  for you.
                </p>
              </details>
              <details>
                <summary>When can I start using automated texts?</summary>
                <p>
                  Timing depends on onboarding, messaging number verification
                  and consent requirements. We&apos;ll work through setup
                  together and test before going live.
                </p>
              </details>
              <details>
                <summary>What types of businesses is Book Moar for?</summary>
                <p>
                  Detailers, pressure washers, lawn care businesses,
                  contractors, cleaners and other local service businesses that
                  rely on calls, messages and appointments.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bm-closing">
          <div className="bm-wrap">
            <div>
              <h2>Ready to book moar?</h2>
              <p>Five founding member spots. $149 setup. $79/month.</p>
            </div>
            <Link href="/apply" className="bm-button">
              Claim your spot ↗
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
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
              <a href="#features">Features</a>
              <a href="#how">How it works</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
              <Link href="/apply">Get started</Link>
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

      {/* Founding Member Inquiry Modal */}
      {offerOpen && (
        <div
          className="bm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOfferOpen(false);
          }}
        >
          <div className="bm-modal">
            <span className="bm-eyebrow">Founding member program</span>
            <h3 id="offer-title">Claim your founder spot</h3>
            <p className="text-[#b4b0a9] mb-4">
              Lock in <strong className="text-[#f5f1e8]">$79/month</strong>{" "}
              (regularly $97/month) with a{" "}
              <strong className="text-[#f5f1e8]">$149 one-time setup</strong>.
              Limited to the first five businesses. No long-term contract.
            </p>
            <div className="border border-[#383633] bg-[#121212] p-4 mb-5 text-xs text-[#b4b0a9] space-y-1.5">
              <div className="text-[#f5f1e8] font-bold uppercase tracking-wider">
                How to get started:
              </div>
              <div>
                1. Complete the 5-minute intake form so we can review your
                business and setup needs.
              </div>
              <div>
                2. Or call/text Derek directly at{" "}
                <a
                  href="tel:9193519505"
                  className="text-[#f5f1e8] underline hover:text-[#ff2736]"
                >
                  (919) 351-9505
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:hello@bookmoar.com"
                  className="text-[#f5f1e8] underline hover:text-[#ff2736]"
                >
                  hello@bookmoar.com
                </a>
                .
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/apply"
                className="bm-button w-full"
                onClick={() => setOfferOpen(false)}
              >
                Apply for founder spot ↗
              </Link>
              <a
                href="https://cal.com/BookMoar?theme=dark"
                target="_blank"
                rel="noopener noreferrer"
                className="bm-button secondary w-full"
              >
                Schedule a quick call with Derek
              </a>
              <button
                type="button"
                className="text-xs text-[#b4b0a9] hover:text-[#f5f1e8] underline mt-1 py-1 bg-transparent border-0"
                onClick={() => setOfferOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
