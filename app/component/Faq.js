"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is Dholera Awas Yojana?",
    a: "Dholera Awas Yojana is an affordable housing initiative located within Dholera Greenfield Smart City in Gujarat. It is part of India's first planned smart city developed under the Delhi–Mumbai Industrial Corridor (DMIC), offering residential plots with modern infrastructure and strong future growth potential.",
    tag: "Overview",
  },
  {
    q: "Is Dholera Smart City a government project?",
    a: "Yes. Dholera Smart City is a government-planned greenfield city under the Delhi–Mumbai Industrial Corridor (DMIC) initiative, backed by central and state government policies with world-class infrastructure planning.",
    tag: "Legality",
  },
  {
    q: "What is the current Dholera plot price?",
    a: "Plot pricing varies by location, size, and scheme. The current BSP is Rs. 10,900 per sq. yd., with a preferential Management Quota rate of Rs. 10,600 per sq. yd. (effective 05 March 2026). Early-stage pricing remains significantly lower than future projected rates.",
    tag: "Pricing",
  },
  {
    q: "Is Dholera a good long-term investment?",
    a: "For investors seeking long-term appreciation, Dholera presents a compelling case. Upcoming infrastructure — including the Dholera International Airport, 6-lane expressway, metro rail, solar parks, and dedicated freight corridor — is expected to significantly drive land value appreciation.",
    tag: "Investment",
  },
  {
    q: "Are the plots legally approved?",
    a: "Plots are offered with NA (Non-Agricultural) status and proper documentation. Buyers are advised to complete independent due diligence before purchase.",
    tag: "Legality",
  },
  {
    q: "Why should I invest in Dholera Awas Yojana plots?",
    a: "Investing here offers government-backed security, affordable pricing, modern amenities, flexible payment options, and strong future appreciation driven by India's largest greenfield smart city development under the DMIC.",
    tag: "Investment",
  },
  {
    q: "What amenities are available in Dholera Awas Yojana?",
    a: "Residents will benefit from a Club House, Jogging Track, Multipurpose Court, Kids Play Area, Elder Zone, Indoor Games provisions, Restaurant within Club House, Green Park, Tree Plantation, Grand Entry Gate, Security Cabin, and an Open Area Amphitheater.",
    tag: "Amenities",
  },
  {
    q: "Can I construct multiple floors on a Dholera Awas Yojana plot?",
    a: "Yes. Buyers can apply for approvals to build additional floors. Independent floor registration and flexible construction policies allow property owners to increase property value and generate rental income over time.",
    tag: "Construction",
  },
  {
    q: "Are there flexible payment options available?",
    a: "Yes. We offer two plans: a 6-installment TSP plan spread over 180 days (10% booking + 6x15%), and a fast-track Management Quota plan (10% booking + 90% within 30 days) at a preferential rate. Application fee is Rs. 14,500 — fully refundable.",
    tag: "Pricing",
  },
  {
    q: "Is investment in Dholera Awas Yojana safe?",
    a: "The project is part of the government-supported Dholera Smart City development with regulated planning and infrastructure. As with any real estate investment, buyers are encouraged to conduct independent verification before purchase.",
    tag: "Legality",
  },
];

const tagColors = {
  Overview:     { bg: "rgba(26,74,58,0.08)",    text: "#1a4a3a",  border: "rgba(26,74,58,0.18)"    },
  Legality:     { bg: "rgba(59,130,246,0.08)",  text: "#1d4ed8",  border: "rgba(59,130,246,0.2)"   },
  Pricing:      { bg: "rgba(201,144,26,0.1)",   text: "#92650a",  border: "rgba(201,144,26,0.25)"  },
  Investment:   { bg: "rgba(13,47,36,0.08)",    text: "#0d2f24",  border: "rgba(13,47,36,0.18)"    },
  Amenities:    { bg: "rgba(16,185,129,0.08)",  text: "#065f46",  border: "rgba(16,185,129,0.2)"   },
  Construction: { bg: "rgba(239,68,68,0.08)",   text: "#991b1b",  border: "rgba(239,68,68,0.2)"    },
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      id="faqs"
      className="relative py-24 overflow-hidden"
      style={{ background: "#faf8f4" }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #c9901a 30%, #f5d483 60%, transparent 100%)",
        }}
      />

      {/* Subtle bg pattern */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1c1c1c 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 z-10">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1" style={{ background: "rgba(0,0,0,0.08)" }} />
          <span
            className="text-[10px] font-medium tracking-[0.22em] uppercase"
            style={{ fontFamily: "'DM Sans', system-ui, sans-serif", color: "#9ca3af" }}
          >
            Frequently Asked
          </span>
          <div className="h-px flex-1" style={{ background: "rgba(0,0,0,0.08)" }} />
        </div>

        {/* Layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.9fr] gap-16 items-start">

          {/* ── Left: Sticky header ── */}
          <div className="lg:sticky lg:top-24">
            <p
              className="text-[10px] font-medium tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif", color: "#c9901a" }}
            >
              FAQs
            </p>

            <h2
              className="leading-[1.1] mb-5"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)",
                fontWeight: 500,
                color: "#1c1c1c",
              }}
            >
              Questions
              <br />
              <em style={{ fontStyle: "italic", color: "#1a4a3a" }}>Answered.</em>
            </h2>

            {/* Rule */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px" style={{ background: "#c9901a" }} />
              <div
                className="w-2 h-2 flex-shrink-0"
                style={{ background: "#c9901a", transform: "rotate(45deg)" }}
              />
              <div className="h-px flex-1" style={{ background: "rgba(201,144,26,0.2)" }} />
            </div>

            <p
              className="text-[0.88rem] leading-[1.85] mb-10"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                color: "#6b7280",
              }}
            >
              Everything you need to know about Dholera Awas Yojana — pricing,
              legality, payment plans, and why this is one of India's most
              significant real estate opportunities.
            </p>

            {/* Stats block */}
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}
            >
              <div
                className="px-5 py-4"
                style={{ background: "#0d2f24" }}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.18em] mb-3"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    color: "rgba(245,212,131,0.5)",
                  }}
                >
                  Quick Reference
                </p>
                {[
                  { label: "BSP", value: "Rs. 10,900 / sq. yd." },
                  { label: "Mgmt Quota", value: "Rs. 10,600 / sq. yd." },
                  { label: "Application Fee", value: "Rs. 14,500 (refundable)" },
                ].map((item, i, arr) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-2.5"
                    style={{
                      borderBottom:
                        i < arr.length - 1
                          ? "0.5px solid rgba(255,255,255,0.06)"
                          : "none",
                    }}
                  >
                    <span
                      className="text-[11px] uppercase tracking-[0.1em]"
                      style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="text-[12px] font-medium"
                      style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "#f5d483",
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Accordion ── */}
          <div className="flex flex-col gap-2 pt-0 lg:pt-0">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              const tagStyle = tagColors[faq.tag] || tagColors.Overview;

              return (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "#ffffff",
                    border: isOpen
                      ? "0.5px solid rgba(201,144,26,0.4)"
                      : "0.5px solid rgba(0,0,0,0.07)",
                    boxShadow: isOpen
                      ? "0 4px 24px rgba(26,74,58,0.08)"
                      : "none",
                  }}
                >
                  {/* Question button */}
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    style={{ background: "none", border: "none", cursor: "pointer" }}
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      {/* Index number */}
                      <span
                        className="flex-shrink-0 text-[0.85rem] font-medium tabular-nums transition-colors duration-300"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          color: isOpen ? "#c9901a" : "rgba(0,0,0,0.15)",
                          minWidth: 22,
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div className="flex flex-col gap-1 min-w-0">
                        {/* Tag pill */}
                        <span
                          className="self-start text-[9px] font-medium tracking-[0.1em] uppercase rounded-full px-2.5 py-0.5"
                          style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            background: tagStyle.bg,
                            color: tagStyle.text,
                            border: `0.5px solid ${tagStyle.border}`,
                          }}
                        >
                          {faq.tag}
                        </span>

                        {/* Question text */}
                        <span
                          className="text-[0.9rem] font-medium leading-snug transition-colors duration-300"
                          style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            color: isOpen ? "#1a4a3a" : "#1c1c1c",
                          }}
                        >
                          {faq.q}
                        </span>
                      </div>
                    </div>

                    {/* Toggle icon */}
                    <div
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isOpen
                          ? "#c9901a"
                          : "rgba(26,74,58,0.06)",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={isOpen ? "#fff" : "#1a4a3a"}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </div>
                  </button>

                  {/* Answer panel */}
                  <div
                    style={{
                      maxHeight: isOpen ? 400 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  >
                    <div
                      className="px-5 pb-5"
                      style={{
                        paddingLeft: "calc(1.25rem + 22px + 1rem)",
                        borderTop: "0.5px solid rgba(0,0,0,0.05)",
                        paddingTop: "1rem",
                      }}
                    >
                      <p
                        className="text-[0.86rem] leading-[1.85] m-0"
                        style={{
                          fontFamily: "'DM Sans', system-ui, sans-serif",
                          color: "#6b7280",
                        }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bottom CTA */}
            <div
              className="mt-4 rounded-xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              style={{
                background: "#0d2f24",
                border: "0.5px solid rgba(201,144,26,0.2)",
              }}
            >
              <div>
                <p
                  className="text-[13px] font-medium mb-1"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    color: "#ffffff",
                  }}
                >
                  Still have questions?
                </p>
                <p
                  className="text-[11px] m-0"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  Our team is available to guide you through the process.
                </p>
              </div>
              <a
                href="/contact"
                className="flex-shrink-0 rounded-lg px-6 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  background: "#c9901a",
                  color: "#ffffff",
                  textDecoration: "none",
                }}
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:wght@400;500&display=swap');
        @media (max-width: 1024px) {
          #faqs .lg\\:sticky { position: static !important; }
        }
      `}</style>
    </section>
  );
}