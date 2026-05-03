import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const sections = [
  {
    id: 'refund-terms',
    title: 'Refund Terms',
    intro: 'At Dholera Awas Yojana, we are committed to maintaining transparency and trust with our applicants.',
    subsections: [
      {
        heading: 'After Successful Allotment',
        points: [
          'Allottees are required to physically visit the project site within ten (10) days from the date of allotment to complete the mandatory site visit and verification process.',
          'In the event that the allottee fails to visit the site within the stipulated 10-day period, the allotment shall be deemed cancelled, and no refund shall be processed under any circumstances, irrespective of the reason for such non-visit or no-show.',
          'The registration amount is non-refundable in case of bookings made under the management quota.',
          'A refund request made after the allotment of the unit shall be subject to a deduction of 15% of the total unit cost as cancellation charges.',
        ],
      },
      {
        heading: 'In Case of Non-Allotment',
        intro: 'In the event that an allotment is not made under the scheme, the refund shall be processed as per the following terms:',
        points: [
          'An amount of ₹14,000/- (Rupees Fourteen Thousand Only) shall be refunded to the applicant.',
          'An amount of ₹500/- (Rupees Five Hundred Only) towards the application form cost is non-refundable.',
          'Refunds will be processed within 30 working days from the date of confirmation of non-allotment.',
        ],
      },
    ],
  },
  {
    id: 'mode-of-refund',
    title: 'Mode of Refund',
    body: 'The refund shall be issued through the original mode of payment used by the applicant or through any other mutually agreed method. Applicants will be duly notified once the refund transaction has been initiated.',
  },
  {
    id: 'acceptance',
    title: 'Acceptance of Policy',
    body: 'By accessing, visiting, or using the online booking and payment facilities of Parshav Realtors for Dholera Awas Yojana, the applicant is deemed to have read, understood, and accepted the terms and conditions stated in this Refund Policy.',
  },
  {
    id: 'policy-review',
    title: 'Policy Review and Modifications',
    body: 'Parshav Realtors reserves the right to review, modify, amend, or update this Refund Policy at any time without prior notice. Any such changes shall be effective immediately upon being published on the website.',
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    body: 'While every reasonable care and precaution has been taken in preparing this application and related policies, the Company reserves the right to add, delete, change, or modify any of the terms and conditions, specifications, facilities, or amenities as may be required by applicable laws, statutory authorities, or government regulations.',
  },
];

export default function RefundPolicy() {
  return (
    <>
      <style>{`
        .rp-hero {
          background: #0d2f24;
          padding: 10rem 0 5rem;
          position: relative;
          overflow: hidden;
        }
        .rp-hero__pattern {
          position: absolute; inset: 0; opacity: 0.035;
          background-image: repeating-linear-gradient(45deg, #c9901a 0, #c9901a 1px, transparent 0, transparent 50%);
          background-size: 32px 32px; pointer-events: none;
        }
        .rp-hero__glow {
          position: absolute; top: -80px; right: -80px;
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(201,144,26,0.09) 0%, transparent 70%);
          pointer-events: none;
        }
        .rp-hero__inner {
          max-width: 1200px; margin: 0 auto; padding: 0 2rem;
          position: relative; z-index: 1;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 4rem; align-items: center;
        }
        .rp-hero__label {
          display: inline-flex; align-items: center; gap: 0.6rem;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: #c9901a; margin-bottom: 1rem;
        }
        .rp-hero__label::before {
          content: ''; display: block;
          width: 24px; height: 1.5px; background: #c9901a;
        }
        .rp-hero__title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(2.4rem, 4vw, 3.8rem);
          font-weight: 600; color: #ffffff;
          line-height: 1.1; margin: 0 0 1.2rem;
        }
        .rp-hero__title em { font-style: italic; color: #f5d483; }
        .rp-hero__divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #c9901a, #f5d483);
          border-radius: 2px; margin-bottom: 1.4rem;
        }
        .rp-hero__desc {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.95rem; color: rgba(255,255,255,0.55);
          line-height: 1.8; margin: 0;
        }
        .rp-hero__cards {
          display: flex; flex-direction: column; gap: 1rem;
        }
        .rp-hero__card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 12px; padding: 1.2rem 1.5rem;
          display: flex; align-items: flex-start; gap: 1rem;
        }
        .rp-hero__card-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          background: rgba(201,144,26,0.12);
          border: 1px solid rgba(201,144,26,0.25);
          border-radius: 8px; display: flex;
          align-items: center; justify-content: center;
          color: #c9901a;
        }
        .rp-hero__card-title {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.78rem; font-weight: 700;
          color: #f5d483; margin-bottom: 0.2rem;
          letter-spacing: 0.04em;
        }
        .rp-hero__card-body {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.82rem; color: rgba(255,255,255,0.55);
          line-height: 1.55; margin: 0;
        }

        /* ── Main content ── */
        .rp-body {
          background: #faf8f4;
          padding: 5rem 0 6rem;
        }
        .rp-body__inner {
          max-width: 1200px; margin: 0 auto; padding: 0 2rem;
          display: grid; grid-template-columns: 260px 1fr;
          gap: 4rem; align-items: start;
        }

        /* Sidebar TOC */
        .rp-toc {
          position: sticky; top: 100px;
        }
        .rp-toc__heading {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: #c9901a; margin-bottom: 1rem;
          display: flex; align-items: center; gap: 0.5rem;
        }
        .rp-toc__heading::before {
          content: ''; display: block;
          width: 16px; height: 1.5px; background: #c9901a;
        }
        .rp-toc__list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.2rem; }
        .rp-toc__list a {
          display: block; padding: 0.55rem 0.9rem;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.82rem; color: #6b7280;
          text-decoration: none; border-radius: 6px;
          border-left: 2px solid transparent;
          transition: all 0.2s;
        }
        .rp-toc__list a:hover {
          color: #1a4a3a;
          border-left-color: #c9901a;
          background: rgba(201,144,26,0.06);
          padding-left: 1.2rem;
        }

        /* Sections */
        .rp-sections { display: flex; flex-direction: column; gap: 2.5rem; }
        .rp-section {
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.07);
          border-radius: 16px; overflow: hidden;
          scroll-margin-top: 100px;
        }
        .rp-section__header {
          padding: 1.6rem 2rem;
          background: #1a4a3a;
          display: flex; align-items: center; gap: 1rem;
        }
        .rp-section__num {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.8rem; font-weight: 700;
          color: rgba(201,144,26,0.35); line-height: 1; flex-shrink: 0;
        }
        .rp-section__title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.4rem; font-weight: 500;
          color: #ffffff; margin: 0;
        }
        .rp-section__body { padding: 2rem; }
        .rp-section__intro {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.9rem; color: #4b5563;
          line-height: 1.8; margin: 0 0 1.5rem;
        }
        .rp-section__plain {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.9rem; color: #4b5563;
          line-height: 1.85; margin: 0;
        }

        /* Subsections */
        .rp-subsection { margin-bottom: 1.8rem; }
        .rp-subsection:last-child { margin-bottom: 0; }
        .rp-subsection__heading {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #c9901a; margin-bottom: 0.6rem;
          display: flex; align-items: center; gap: 0.5rem;
        }
        .rp-subsection__heading::before {
          content: ''; display: block;
          width: 16px; height: 1.5px; background: #c9901a; flex-shrink: 0;
        }
        .rp-subsection__intro {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.88rem; color: #6b7280;
          line-height: 1.75; margin: 0 0 1rem;
        }
        .rp-points { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem; }
        .rp-points li {
          display: flex; align-items: flex-start; gap: 0.85rem;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.88rem; color: #374151; line-height: 1.75;
          padding: 1rem 1.2rem;
          background: #faf8f4;
          border: 1px solid rgba(0,0,0,0.06);
          border-left: 3px solid #c9901a;
          border-radius: 0 8px 8px 0;
        }
        .rp-points li::before {
          content: '';
          width: 6px; height: 6px; border-radius: 50%;
          background: #c9901a; flex-shrink: 0; margin-top: 8px;
        }

        /* Notice box */
        .rp-notice {
          margin-top: 2.5rem;
          background: #0d2f24;
          border-radius: 12px; padding: 1.6rem 2rem;
          display: flex; align-items: flex-start; gap: 1rem;
        }
        .rp-notice__icon {
          width: 36px; height: 36px; flex-shrink: 0;
          background: rgba(201,144,26,0.15);
          border-radius: 8px; display: flex;
          align-items: center; justify-content: center; color: #c9901a;
        }
        .rp-notice__text {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.84rem; color: rgba(255,255,255,0.6);
          line-height: 1.75; margin: 0;
        }
        .rp-notice__text strong { color: #f5d483; }

        /* CTA */
        .rp-cta {
          margin-top: 3rem; padding: 2.5rem;
          background: #1a4a3a; border-radius: 14px;
          display: flex; justify-content: space-between;
          align-items: center; gap: 2rem; flex-wrap: wrap;
        }
        .rp-cta__text h3 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.5rem; font-weight: 500; color: #ffffff; margin: 0 0 0.3rem;
        }
        .rp-cta__text p {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.84rem; color: rgba(255,255,255,0.5); margin: 0;
        }
        .rp-cta__btn {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: #c9901a; color: #ffffff;
          padding: 0.85rem 1.8rem; border-radius: 4px;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.82rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          text-decoration: none; transition: all 0.3s; flex-shrink: 0;
        }
        .rp-cta__btn:hover { background: #e8a820; transform: translateY(-2px); }

        /* Responsive */
        @media (max-width: 900px) {
          .rp-hero__inner { grid-template-columns: 1fr; gap: 2.5rem; }
          .rp-body__inner { grid-template-columns: 1fr; }
          .rp-toc { position: static; }
        }
        @media (max-width: 600px) {
          .rp-hero { padding: 8rem 0 3.5rem; }
          .rp-section__body { padding: 1.4rem; }
          .rp-cta { flex-direction: column; text-align: center; }
        }
      `}</style>

      <Navbar />

      {/* ── Hero ── */}
      <div className="rp-hero" id="refund">
        <div className="rp-hero__pattern" />
        <div className="rp-hero__glow" />
        <div className="rp-hero__inner">

          {/* Left */}
          <div>
            <div className="rp-hero__label">Legal</div>
            <h1 className="rp-hero__title">
              Refund <em>Policy</em>
            </h1>
            <div className="rp-hero__divider" />
            <p className="rp-hero__desc">
              Parshav Realtors provides customers and prospective customers with the facility to make online payments for units under Dholera Awas Yojana. Payments may be made towards booking amounts or milestone-based payments through online payment gateways authorized by us.
            </p>
          </div>

          {/* Right: key facts */}
          <div className="rp-hero__cards">
            {[
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                ),
                title: '10-Day Site Visit Window',
                body: 'Allottees must visit the project site within 10 days of allotment to complete verification.',
              },
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                  </svg>
                ),
                title: '₹14,000 Refund on Non-Allotment',
                body: '₹500 towards application form cost is non-refundable. Refunds processed within 30 working days.',
              },
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                ),
                title: '15% Cancellation Charge',
                body: 'Refund requests after allotment are subject to a 15% deduction of total unit cost.',
              },
            ].map(card => (
              <div className="rp-hero__card" key={card.title}>
                <div className="rp-hero__card-icon">{card.icon}</div>
                <div>
                  <div className="rp-hero__card-title">{card.title}</div>
                  <p className="rp-hero__card-body">{card.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── Body ── */}
      <div className="rp-body">
        <div className="rp-body__inner">

          {/* Sidebar TOC */}
          <nav className="rp-toc" aria-label="Table of contents">
            <div className="rp-toc__heading">Contents</div>
            <ul className="rp-toc__list">
              {sections.map(s => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sections */}
          <div className="rp-sections">
            {sections.map((sec, i) => (
              <div className="rp-section" key={sec.id} id={sec.id}>
                <div className="rp-section__header">
                  <span className="rp-section__num">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="rp-section__title">{sec.title}</h2>
                </div>
                <div className="rp-section__body">
                  {sec.intro && <p className="rp-section__intro">{sec.intro}</p>}
                  {sec.body && <p className="rp-section__plain">{sec.body}</p>}
                  {sec.subsections && sec.subsections.map(sub => (
                    <div className="rp-subsection" key={sub.heading}>
                      <div className="rp-subsection__heading">{sub.heading}</div>
                      {sub.intro && <p className="rp-subsection__intro">{sub.intro}</p>}
                      <ul className="rp-points">
                        {sub.points.map((pt, j) => (
                          <li key={j}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Notice */}
            <div className="rp-notice">
              <div className="rp-notice__icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>
              <p className="rp-notice__text">
                <strong>Last updated:</strong> This policy is subject to change without prior notice. Parshav Realtors reserves the right to modify any terms at any time. Continued use of our services constitutes acceptance of the current policy.
              </p>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}