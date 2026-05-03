"use client";

import { useEffect, useRef, useState } from "react";

const reasons = [
  {
    number: "01",
    title: "Clear-Title NA Plots",
    subtitle: "with Due-Diligence Support",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Transparent Pricing",
    subtitle: "Aligned with Dholera Land Benchmarks",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "End-to-End Guidance",
    subtitle: "From Site Visit to Registration",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

const cityFacts = [
  {
    stat: "920",
    unit: "sq. km",
    label: "Total project area",
    detail:
      "567.39 sq. km earmarked as developable area under a structured master plan.",
  },
  {
    stat: "2M",
    unit: "residents",
    label: "Planned population",
    detail:
      "Generating close to 800,000 employment opportunities across industrial, commercial, and service sectors.",
  },
  {
    stat: "4",
    unit: "zones",
    label: "High-access urban corridor",
    detail:
      "City center, industrial, logistics, knowledge & IT zones plus recreation, sports, and entertainment districts.",
  },
  {
    stat: "3",
    unit: "mega cities",
    label: "Seamless connectivity",
    detail:
      "Central spine expressway, proposed metro rail, and links to Ahmedabad, Bhavnagar, and Vadodara.",
  },
  {
    stat: "1",
    unit: "DFC link",
    label: "Global trade access",
    detail:
      "International airport, seaport, and Dedicated Freight Corridor strengthen Dholera's role in global logistics.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(target);
    const isInt = Number.isInteger(num);
    const duration = 1200;
    const steps = 40;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const val = Math.min(num, (num * step) / steps);
      setCount(isInt ? Math.round(val) : val.toFixed(1));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyInvest() {
  const [activeFactIndex, setActiveFactIndex] = useState(0);
  const [sectionRef, sectionInView] = useInView(0.1);
  const [visionRef, visionInView] = useInView(0.1);

  return (
    <>
      {/* ─── Why Invest ─── */}
      <section className="relative bg-[#faf8f4] py-24 overflow-hidden">
        {/* Subtle background grid */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#1c1c1c 1px, transparent 1px), linear-gradient(90deg, #1c1c1c 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-[rgba(0,0,0,0.1)]" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#9ca3af]">
              Why Invest
            </span>
            <div className="h-px flex-1 bg-[rgba(0,0,0,0.1)]" />
          </div>

          <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* ── Left Column ── */}
            <div
              className="transition-all duration-700"
              style={{
                opacity: sectionInView ? 1 : 0,
                transform: sectionInView ? "translateY(0)" : "translateY(32px)",
              }}
            >
              <h2
                className="mb-5 leading-[1.1] text-[#1c1c1c]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  fontWeight: 500,
                }}
              >
                The Right Location for{" "}
                <em style={{ color: "#b87c14", fontStyle: "italic" }}>
                  Long-Term
                </em>{" "}
                Land Investment
              </h2>

              {/* Gold rule */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-px bg-[#c9901a]" />
                <div
                  className="w-2 h-2 bg-[#c9901a] flex-shrink-0"
                  style={{ transform: "rotate(45deg)" }}
                />
                <div className="h-px flex-1 bg-[rgba(201,144,26,0.2)]" />
              </div>

              <p
                className="text-[#6b7280] leading-[1.85] mb-8 text-[0.93rem]"
                style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
              >
                Investing in Dholera plots is fundamentally different from
                speculative real estate purchases. Here, value is anchored in
                government planning, infrastructure timelines, and national
                industrial strategy. The Dholera Gujarat Project is not driven
                by hype — it is driven by execution.
              </p>

              {/* Blockquote */}
              <div className="relative pl-6 my-8">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#c9901a]" />
                <div
                  className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-[4px] h-[4px] bg-[#c9901a]"
                  style={{ borderRadius: "50%" }}
                />
                <blockquote
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.15rem",
                    fontStyle: "italic",
                    color: "#1a4a3a",
                    lineHeight: 1.75,
                  }}
                >
                  "Early investors benefit the most as Dholera Metro City
                  infrastructure, airport connectivity, and industrial zones
                  move from planning to operation."
                </blockquote>
              </div>

              {/* Stat strip */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                {[
                  { val: "920", unit: "sq km", label: "Project Area" },
                  { val: "2M+", unit: "residents", label: "Planned Capacity" },
                  { val: "800K", unit: "jobs", label: "Employment Target" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="border border-[rgba(0,0,0,0.07)] rounded-lg p-4 bg-white"
                  >
                    <div
                      className="text-[1.5rem] leading-none mb-1"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 600,
                        color: "#b87c14",
                      }}
                    >
                      {s.val}
                    </div>
                    <div
                      className="text-[10px] uppercase tracking-[0.12em] text-[#9ca3af] mb-0.5"
                      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    >
                      {s.unit}
                    </div>
                    <div
                      className="text-[11px] text-[#6b7280]"
                      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right Column ── */}
            <div
              className="flex flex-col gap-3 transition-all duration-700 delay-150"
              style={{
                opacity: sectionInView ? 1 : 0,
                transform: sectionInView ? "translateY(0)" : "translateY(32px)",
              }}
            >
              {reasons.map((r, i) => (
                <div
                  key={r.number}
                  className="group relative flex items-start gap-4 rounded-xl p-5 cursor-default overflow-hidden transition-all duration-300"
                  style={{ background: "#0d2f24" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#133d2e";
                    e.currentTarget.style.transform = "translateX(6px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#0d2f24";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  {/* Big number watermark */}
                  <div
                    className="absolute right-4 top-1/2 -translate-y-1/2 select-none pointer-events-none"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "5rem",
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.03)",
                      lineHeight: 1,
                    }}
                  >
                    {r.number}
                  </div>

                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      background: "rgba(201,144,26,0.12)",
                      border: "0.5px solid rgba(201,144,26,0.3)",
                      color: "#f5d483",
                    }}
                  >
                    {r.icon}
                  </div>

                  <div>
                    <div
                      className="text-[10px] font-medium tracking-[0.18em] uppercase mb-0.5"
                      style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "rgba(245,212,131,0.5)",
                      }}
                    >
                      {r.number}
                    </div>
                    <div
                      className="text-white text-[0.92rem] font-medium leading-snug"
                      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    >
                      {r.title}
                    </div>
                    <div
                      className="text-[0.8rem] mt-0.5"
                      style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      {r.subtitle}
                    </div>
                  </div>
                </div>
              ))}

              {/* CTA card */}
              <div
                className="rounded-xl overflow-hidden mt-1"
                style={{ border: "0.5px solid rgba(201,144,26,0.3)" }}
              >
                <div
                  className="flex items-center justify-between px-5 py-4"
                  style={{ background: "#0d2f24" }}
                >
                  <div>
                    <div
                      className="text-[10px] uppercase tracking-[0.18em] mb-1"
                      style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "rgba(245,212,131,0.5)",
                      }}
                    >
                      Application Fee
                    </div>
                    <div
                      className="leading-none"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "2rem",
                        fontWeight: 500,
                        color: "#f5d483",
                      }}
                    >
                      Rs. 14,500
                    </div>
                    <div
                      className="text-[11px] mt-1"
                      style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "rgba(255,255,255,0.35)",
                      }}
                    >
                      Fully refundable
                    </div>
                  </div>
                  <a
                    href="/register"
                    className="flex-shrink-0 rounded-lg px-6 py-3 text-[11px] font-medium tracking-[0.12em] uppercase transition-all duration-200 hover:opacity-90 active:scale-95"
                    style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      background: "#c9901a",
                      color: "#fff",
                      textDecoration: "none",
                    }}
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Dholera Smart City Vision ─── */}
      <section className="bg-white py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-[rgba(0,0,0,0.08)]" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#9ca3af]">
              Smart City Vision
            </span>
            <div className="h-px flex-1 bg-[rgba(0,0,0,0.08)]" />
          </div>

          <div ref={visionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* ── Left: image ── */}
            <div
              className="relative transition-all duration-700"
              style={{
                opacity: visionInView ? 1 : 0,
                transform: visionInView ? "translateX(0)" : "translateX(-32px)",
              }}
            >
              <div className="relative rounded-2xl overflow-hidden" style={{ height: 520 }}>
                <img
                  src="/Dholera-smart-city.jpg"
                  alt="Dholera Smart City aerial view"
                  className="w-full h-full object-cover block"
                />
                {/* Overlay label */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(13,47,36,0.92) 0%, transparent 100%)",
                  }}
                >
                  <div
                    className="text-[10px] uppercase tracking-[0.2em] mb-1"
                    style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      color: "rgba(245,212,131,0.7)",
                    }}
                  >
                    Dholera SIR
                  </div>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "1.3rem",
                      fontWeight: 500,
                      color: "#ffffff",
                    }}
                  >
                    India's First Greenfield Smart City
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -right-4 top-10 rounded-xl px-4 py-3 text-center shadow-lg"
                style={{
                  background: "#0d2f24",
                  border: "0.5px solid rgba(201,144,26,0.25)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "2rem",
                    fontWeight: 500,
                    color: "#f5d483",
                    lineHeight: 1,
                  }}
                >
                  <AnimatedCounter target="920" />
                </div>
                <div
                  className="text-[10px] tracking-[0.12em] uppercase mt-1"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  sq. km
                </div>
              </div>
            </div>

            {/* ── Right: facts ── */}
            <div
              className="transition-all duration-700 delay-200"
              style={{
                opacity: visionInView ? 1 : 0,
                transform: visionInView ? "translateX(0)" : "translateX(32px)",
              }}
            >
              <h2
                className="mb-5 leading-[1.1] text-[#1c1c1c]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                  fontWeight: 500,
                }}
              >
                A Nationally Significant{" "}
                <em style={{ fontStyle: "italic", color: "#b87c14" }}>
                  Urban Vision
                </em>
              </h2>

              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-px bg-[#c9901a]" />
                <div
                  className="w-2 h-2 bg-[#c9901a] flex-shrink-0"
                  style={{ transform: "rotate(45deg)" }}
                />
                <div className="h-px flex-1 bg-[rgba(201,144,26,0.2)]" />
              </div>

              {/* Interactive fact accordion */}
              <div className="flex flex-col gap-2">
                {cityFacts.map((fact, i) => {
                  const active = activeFactIndex === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setActiveFactIndex(i)}
                      className="w-full text-left rounded-xl overflow-hidden transition-all duration-300"
                      style={{
                        border: active
                          ? "0.5px solid rgba(201,144,26,0.4)"
                          : "0.5px solid rgba(0,0,0,0.07)",
                        background: active ? "#0d2f24" : "#faf8f4",
                      }}
                    >
                      <div className="flex items-center gap-4 px-4 py-3">
                        {/* Stat */}
                        <div
                          className="flex-shrink-0 text-center w-14"
                          style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: "1.6rem",
                            fontWeight: 500,
                            color: active ? "#f5d483" : "#b87c14",
                            lineHeight: 1,
                          }}
                        >
                          {fact.stat}
                          <div
                            className="text-[9px] tracking-[0.1em] uppercase mt-0.5"
                            style={{
                              fontFamily: "'DM Sans', system-ui, sans-serif",
                              color: active
                                ? "rgba(245,212,131,0.5)"
                                : "#9ca3af",
                            }}
                          >
                            {fact.unit}
                          </div>
                        </div>

                        {/* Divider */}
                        <div
                          className="w-px self-stretch"
                          style={{
                            background: active
                              ? "rgba(201,144,26,0.25)"
                              : "rgba(0,0,0,0.08)",
                          }}
                        />

                        {/* Label + detail */}
                        <div className="flex-1 min-w-0">
                          <div
                            className="text-[11px] font-medium uppercase tracking-[0.1em] mb-1"
                            style={{
                              fontFamily: "'DM Sans', system-ui, sans-serif",
                              color: active ? "#f5d483" : "#6b7280",
                            }}
                          >
                            {fact.label}
                          </div>
                          {active && (
                            <div
                              className="text-[0.8rem] leading-[1.65]"
                              style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                color: "rgba(255,255,255,0.55)",
                              }}
                            >
                              {fact.detail}
                            </div>
                          )}
                        </div>

                        {/* Arrow */}
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={active ? "#f5d483" : "#9ca3af"}
                          strokeWidth="2"
                          className="flex-shrink-0 transition-transform duration-300"
                          style={{ transform: active ? "rotate(90deg)" : "rotate(0deg)" }}
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Last Chance Strip ── */}
          <div
            className="mt-16 rounded-2xl overflow-hidden"
            style={{ border: "0.5px solid rgba(201,144,26,0.2)" }}
          >
            <div
              className="grid grid-cols-1 md:grid-cols-2"
              style={{ background: "#0d2f24" }}
            >
              <div className="px-8 py-8 border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.06)]">
                <div
                  className="text-[10px] uppercase tracking-[0.2em] mb-3"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    color: "rgba(245,212,131,0.5)",
                  }}
                >
                  Limited Window
                </div>
                <p
                  className="leading-[1.6]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.4rem",
                    fontWeight: 500,
                    color: "#ffffff",
                  }}
                >
                  This could be your last chance in the current allotment cycle.
                </p>
              </div>
              <div className="px-8 py-8 flex flex-col justify-center gap-4">
                <div className="flex items-baseline gap-3">
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "2.4rem",
                      fontWeight: 500,
                      color: "#f5d483",
                      lineHeight: 1,
                    }}
                  >
                    Rs. 14,500
                  </span>
                  <span
                    className="text-[11px] tracking-[0.1em] uppercase"
                    style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    Application fee
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#0f6e56] flex-shrink-0" />
                  <span
                    className="text-[12px]"
                    style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    Fully refundable if not allotted
                  </span>
                </div>
                <a
                  href="/register"
                  className="self-start rounded-lg px-7 py-3 text-[11px] font-medium tracking-[0.12em] uppercase transition-all duration-200 hover:opacity-90 active:scale-95"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    background: "#c9901a",
                    color: "#fff",
                    textDecoration: "none",
                  }}
                >
                  Reserve Your Plot
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500&display=swap');
      `}</style>
    </>
  );
}