import Link from "next/link";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#project", label: "Project" },
  { href: "#siteplan", label: "Site Plan" },
  { href: "#payment", label: "Payment Plan" },
  { href: "#faqs", label: "FAQs" },
  { href: "/refund-policy", label: "Refund Policy" },
];

const highlights = [
  { href: "#project", label: "Why Dholera?" },
  { href: "#siteplan", label: "Master Site Plan" },
  { href: "#payment", label: "Easy Payment Plans" },
  { href: "#project", label: "Government Backed Project" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:wght@400;500&display=swap');

        .hd-footer { font-family: 'DM Sans', system-ui, sans-serif; }

        /* ── Pre-footer band ── */
        .hd-prefooter { background: #0a2419; position: relative; overflow: hidden; }
        .hd-prefooter__dots {
          position: absolute; inset: 0; opacity: 0.04; pointer-events: none;
          background-image: radial-gradient(circle, #fff 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .hd-prefooter__inner {
          position: relative; max-width: 1200px; margin: 0 auto;
          padding: 3rem 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap;
        }
        .hd-prefooter__eyebrow {
          font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(245,212,131,0.5); margin: 0 0 0.4rem;
        }
        .hd-prefooter__heading {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(1.4rem, 2.5vw, 2rem); font-weight: 500;
          color: #fff; margin: 0; line-height: 1.2;
        }
        .hd-prefooter__right {
          display: flex; align-items: center; gap: 1.5rem; flex-shrink: 0;
        }
        .hd-prefooter__fee-label {
          font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase;
          color: rgba(255,255,255,0.35); margin: 0 0 2px;
        }
        .hd-prefooter__fee-amount {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.5rem; font-weight: 500; color: #f5d483; line-height: 1; margin: 0;
        }
        .hd-prefooter__fee-sub { font-size: 10px; color: rgba(255,255,255,0.3); margin: 2px 0 0; }
        .hd-prefooter__cta {
          display: inline-block; background: #c9901a; color: #fff;
          text-decoration: none; padding: 0.75rem 1.75rem; border-radius: 8px;
          font-size: 11px; font-weight: 500; letter-spacing: 0.12em;
          text-transform: uppercase; transition: opacity 0.2s; flex-shrink: 0;
        }
        .hd-prefooter__cta:hover { opacity: 0.88; }

        /* ── Main footer ── */
        .hd-main-footer { background: #0d2f24; }
        .hd-main-footer__topline {
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(201,144,26,0.5) 30%, rgba(245,212,131,0.4) 60%, transparent 100%);
        }
        .hd-main-footer__inner {
          max-width: 1200px; margin: 0 auto; padding: 3.5rem 1.5rem 1.5rem;
        }

        /* Grid */
        .hd-footer__grid {
          display: grid; grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
          gap: 3rem; padding-bottom: 3rem;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
        }
        @media (max-width: 1024px) {
          .hd-footer__grid { grid-template-columns: 1fr 1fr; gap: 2rem; }
          .hd-prefooter__inner { flex-direction: column; align-items: flex-start; }
        }
        @media (max-width: 560px) {
          .hd-footer__grid { grid-template-columns: 1fr; }
          .hd-prefooter__right { flex-direction: column; align-items: flex-start; gap: 1rem; }
        }

        /* Brand */
        .hd-logo__name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 2.1rem; font-weight: 500; color: #fff;
          letter-spacing: 0.03em; line-height: 1;
          text-decoration: none; display: block;
        }
        .hd-logo__sub {
          font-size: 9px; letter-spacing: 0.24em; text-transform: uppercase;
          color: #c9901a; margin-top: 3px; display: block; margin-bottom: 1.25rem;
        }
        .hd-logo__rule {
          display: flex; align-items: center; gap: 10px; margin-bottom: 1.25rem;
        }
        .hd-logo__rule-line { width: 24px; height: 1px; background: rgba(201,144,26,0.4); }
        .hd-logo__rule-diamond {
          width: 6px; height: 6px; background: #c9901a;
          transform: rotate(45deg); flex-shrink: 0;
        }
        .hd-logo__rule-line2 { flex: 1; height: 1px; background: rgba(201,144,26,0.15); }
        .hd-brand__desc {
          font-size: 0.82rem; color: rgba(255,255,255,0.38);
          line-height: 1.8; margin: 0 0 1.5rem;
        }

        /* Social */
        .hd-social { display: flex; gap: 0.5rem; }
        .hd-social__btn {
          width: 32px; height: 32px;
          background: rgba(255,255,255,0.05);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.45); text-decoration: none;
          transition: background 0.25s, color 0.25s, transform 0.25s, border-color 0.25s;
          border: 0.5px solid rgba(255,255,255,0.08);
        }
        .hd-social__btn:hover {
          background: #c9901a; color: #fff;
          border-color: #c9901a; transform: translateY(-2px);
        }

        /* Col headings */
        .hd-col__heading { display: flex; align-items: center; gap: 0.6rem; margin: 0 0 1.25rem; }
        .hd-col__heading-dash { width: 16px; height: 1px; background: #c9901a; flex-shrink: 0; }
        .hd-col__heading-text {
          font-size: 9px; font-weight: 500; letter-spacing: 0.2em;
          text-transform: uppercase; color: #c9901a;
        }

        /* Nav links */
        .hd-links { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; padding: 0; margin: 0; }
        .hd-links a {
          font-size: 0.82rem; color: rgba(255,255,255,0.4);
          text-decoration: none;
          transition: color 0.2s, padding-left 0.2s;
          display: inline-block;
        }
        .hd-links a:hover { color: #fff; padding-left: 4px; }

        /* DMIC badge */
        .hd-dmic-badge {
          margin-top: 1.5rem; display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(201,144,26,0.08); border: 0.5px solid rgba(201,144,26,0.2);
          border-radius: 6px; padding: 6px 12px;
        }
        .hd-dmic-badge__dot { width: 6px; height: 6px; border-radius: 50%; background: #0f6e56; flex-shrink: 0; }
        .hd-dmic-badge__text { font-size: 10px; font-weight: 500; letter-spacing: 0.06em; color: rgba(245,212,131,0.6); }

        /* Contact */
        .hd-contact-list { list-style: none; display: flex; flex-direction: column; gap: 1rem; padding: 0; margin: 0; }
        .hd-contact-item { display: flex; align-items: flex-start; gap: 0.75rem; }
        .hd-contact-icon {
          width: 24px; height: 24px;
          background: rgba(255,255,255,0.05); border: 0.5px solid rgba(255,255,255,0.08);
          border-radius: 6px; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-top: 1px;
        }
        .hd-contact-text {
          font-size: 0.8rem; color: rgba(255,255,255,0.38);
          line-height: 1.65; text-decoration: none;
          transition: color 0.2s; display: block; word-break: break-word;
        }
        a.hd-contact-text:hover { color: #fff; }

        /* Bottom */
        .hd-footer__bottom {
          padding-top: 1.25rem;
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 0.5rem;
        }
        .hd-footer__bottom-copy { font-size: 11px; color: rgba(255,255,255,0.22); margin: 0; }
        .hd-footer__bottom-links { display: flex; align-items: center; gap: 0.25rem; }
        .hd-footer__bottom-link {
          font-size: 11px; color: rgba(255,255,255,0.28);
          text-decoration: none; transition: color 0.2s;
        }
        .hd-footer__bottom-link:hover { color: #c9901a; }
        .hd-footer__bottom-sep { font-size: 10px; color: rgba(255,255,255,0.12); padding: 0 2px; }

        /* Disclaimer */
        .hd-disclaimer {
          margin-top: 1rem; padding-top: 1rem;
          border-top: 0.5px solid rgba(255,255,255,0.04);
          font-size: 10px; color: rgba(255,255,255,0.16); line-height: 1.75;
        }

        @media (max-width: 560px) {
          .hd-footer__bottom { flex-direction: column; text-align: center; }
        }
      `}</style>

      {/* Pre-footer CTA band */}
      <div className="hd-prefooter">
        <div className="hd-prefooter__dots" />
        <div className="hd-prefooter__inner">
          <div>
            <p className="hd-prefooter__eyebrow">Limited Availability</p>
            <p className="hd-prefooter__heading">Reserve your plot before this phase closes.</p>
          </div>
          <div className="hd-prefooter__right">
            <div>
              <p className="hd-prefooter__fee-label">Application Fee</p>
              <p className="hd-prefooter__fee-amount">Rs. 14,500</p>
              <p className="hd-prefooter__fee-sub">Fully refundable</p>
            </div>
            <a href="/register" className="hd-prefooter__cta">Apply Now</a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <footer className="hd-main-footer hd-footer" aria-label="Site footer">
        <div className="hd-main-footer__topline" />
        <div className="hd-main-footer__inner">
          <div className="hd-footer__grid">

            {/* Brand */}
            <div>
              <a href="#home" className="hd-logo__name">dholera</a>
              <span className="hd-logo__sub">The Smart City</span>
              <div className="hd-logo__rule">
                <div className="hd-logo__rule-line" />
                <div className="hd-logo__rule-diamond" />
                <div className="hd-logo__rule-line2" />
              </div>
              <p className="hd-brand__desc">
                India's first greenfield smart city. Invest in residential plots in Dholera SIR —
                the future of urban living under India's most ambitious industrial corridor.
              </p>
              <div className="hd-social">
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hd-social__btn" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hd-social__btn" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hd-social__btn" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hd-social__btn" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <div className="hd-col__heading">
                <div className="hd-col__heading-dash" />
                <span className="hd-col__heading-text">Quick Links</span>
              </div>
              <ul className="hd-links">
                {quickLinks.map(({ href, label }) => (
                  <li key={href + label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </div>

            {/* Highlights */}
            <div>
              <div className="hd-col__heading">
                <div className="hd-col__heading-dash" />
                <span className="hd-col__heading-text">Highlights</span>
              </div>
              <ul className="hd-links">
                {highlights.map(({ href, label }) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
              <div className="hd-dmic-badge">
                <div className="hd-dmic-badge__dot" />
                <span className="hd-dmic-badge__text">DMIC — Govt. of India</span>
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="hd-col__heading">
                <div className="hd-col__heading-dash" />
                <span className="hd-col__heading-text">Get in Touch</span>
              </div>
              <ul className="hd-contact-list">
                <li className="hd-contact-item">
                  <div className="hd-contact-icon">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="rgba(201,144,26,0.8)" strokeWidth="2" strokeLinecap="round">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="hd-contact-text">
                    Ground Floor, H-214, Sector 63,<br />Noida, Uttar Pradesh 201301
                  </span>
                </li>
                <li className="hd-contact-item">
                  <div className="hd-contact-icon">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="rgba(201,144,26,0.8)" strokeWidth="2" strokeLinecap="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 5.55 5.55l1.62-1.62a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2z" />
                    </svg>
                  </div>
                  <a href="tel:+918383073291" className="hd-contact-text">+91 83830 73291</a>
                </li>
                <li className="hd-contact-item">
                  <div className="hd-contact-icon">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="rgba(201,144,26,0.8)" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <a href="mailto:hautedevelopersdholera@gmail.com" className="hd-contact-text">
                    hautedevelopersdholera@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="hd-footer__bottom">
            <p className="hd-footer__bottom-copy">
              © {new Date().getFullYear()} Dholera Smart City. All rights reserved.
            </p>
            <div className="hd-footer__bottom-links">
              <a href="/refund-policy" className="hd-footer__bottom-link">Refund Policy</a>
              <span className="hd-footer__bottom-sep">·</span>
              <a href="/privacy-policy" className="hd-footer__bottom-link">Privacy Policy</a>
              <span className="hd-footer__bottom-sep">·</span>
              <a href="/terms-of-use" className="hd-footer__bottom-link">Terms of Use</a>
            </div>
          </div>

          <p className="hd-disclaimer">
            This website is for informational purposes only. All details, pricing, and plans are subject to change without prior notice.
            Buyers are advised to conduct independent due diligence before making any investment decisions.
            Dholera Smart City plots are offered under NA status with government-regulated planning under Dholera SIR, Gujarat.
          </p>
        </div>
      </footer>
    </>
  );
}
