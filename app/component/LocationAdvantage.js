"use client";

export default function LocationAdvantage() {
  const advantages = [
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
      title: 'Dholera SIR',
      desc: "India's first greenfield smart city — strategically adjacent to the Special Investment Region.",
      stat: '100 km', statLabel: 'from Ahmedabad',
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3"/><rect x="9" y="11" width="14" height="10" rx="2"/><circle cx="12" cy="16" r="1"/></svg>,
      title: 'Expressway Access',
      desc: 'Direct frontage on the 250m-wide Ahmedabad–Dholera Expressway and central spine corridor.',
      stat: '250 m', statLabel: 'wide expressway',
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.59 9.09 19.79 19.79 0 01.44 4.09 2 2 0 012.52 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.18 6.18l.72-.72a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
      title: 'International Airport',
      desc: 'Proposed international airport, logistics hubs, and global city centre within reach.',
      stat: 'Proposed', statLabel: 'intl. airport nearby',
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
      title: 'Metro & Freight Rail',
      desc: 'Planned metro connectivity and dedicated freight corridor integration for seamless movement.',
      stat: 'DFC', statLabel: 'freight corridor',
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
      title: 'Employment Zones',
      desc: 'Surrounded by industrial clusters powering long-term residential demand and value appreciation.',
      stat: '920 km²', statLabel: 'investment region',
    },
  ];

  const connectivity = [
    { label: 'Airport', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.59 9.09 19.79 19.79 0 01.44 4.09 2 2 0 012.52 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.18 6.18l.72-.72a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg> },
    { label: 'Seaport', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20a2.4 2.4 0 002 1 2.4 2.4 0 002-1 2.4 2.4 0 012-1 2.4 2.4 0 012 1 2.4 2.4 0 002 1 2.4 2.4 0 002-1 2.4 2.4 0 012-1 2.4 2.4 0 012 1"/><path d="M4 9l2-7h12l2 7"/><path d="M12 2v7"/><path d="M4 9h16l-2 6H6L4 9z"/></svg> },
    { label: 'Freight Corridor', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> },
    { label: 'Kalpsar Dam', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M4 12V6a2 2 0 012-2h12a2 2 0 012 2v6"/><path d="M2 17c1.5 0 2.5-1 4-1s2.5 1 4 1 2.5-1 4-1 2.5 1 4 1"/></svg> },
    { label: 'Expressway', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3"/><rect x="9" y="11" width="14" height="10" rx="2"/><circle cx="12" cy="16" r="1"/></svg> },
    { label: 'Metro Rail', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="16" rx="2"/><path d="M12 6v4l2 2"/><path d="M8 20l4-4 4 4"/></svg> },
  ];

  return (
    <section style={{
      background: '#f8f5ef',
      padding: '8rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Decorative large background text */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: 'clamp(8rem, 18vw, 18rem)',
        fontWeight: 700, color: 'rgba(13,47,36,0.04)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        userSelect: 'none', letterSpacing: '-0.02em',
        zIndex: 0,
      }}>DHOLERA</div>

      {/* Top gold rule */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 3,
        background: 'linear-gradient(90deg, transparent, #c9901a 30%, #f5d483 60%, transparent)',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>

        {/* Header — asymmetric */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.6fr',
          gap: '4rem', alignItems: 'end', marginBottom: '5rem',
        }} className="loc-header-grid">
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(13,47,36,0.08)',
              border: '1px solid rgba(13,47,36,0.15)',
              borderRadius: 999, padding: '0.3rem 1rem',
              marginBottom: '1.2rem',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#c9901a', display: 'block' }} />
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.14em',
                textTransform: 'uppercase', color: '#1a4a3a',
              }}>Location Advantage</span>
            </div>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
              fontWeight: 600, color: '#0d2f24', lineHeight: 1.05,
              margin: '0 0 1.4rem',
            }}>
              Why This<br />
              <span style={{ fontStyle: 'italic', color: '#c9901a' }}>Location Works</span>
            </h2>

            <div style={{
              width: 48, height: 2.5,
              background: 'linear-gradient(90deg, #c9901a, #f5d483)',
              borderRadius: 2,
            }} />
          </div>

          <div>
            <p style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '1rem', color: 'rgba(13,47,36,0.65)',
              lineHeight: 1.9, margin: '0 0 1rem',
            }}>
              Dholera Smart City is India's first greenfield smart city, developed with a long-term vision of economic sustainability, technological integration, and global competitiveness. Located approximately 100 km from Ahmedabad, it is positioned to become a major urban and industrial nucleus.
            </p>
            <p style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.9rem', color: 'rgba(13,47,36,0.45)',
              lineHeight: 1.8, margin: 0,
            }}>
              With roots in Dholera and expertise from the Chandigarh Tricity region, Dholera Awas Yojana stands for transparency, credibility, and long-term value creation.
            </p>
          </div>
        </div>

        {/* Main content grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.1fr 0.9fr',
          gap: '2rem', alignItems: 'start',
        }} className="loc-main-grid">

          {/* Left: Advantages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {advantages.map((adv, i) => (
              <div
                key={adv.title}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(13,47,36,0.08)',
                  borderRadius: 14, padding: '1.4rem 1.6rem',
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: '1.2rem',
                  alignItems: 'center',
                  transition: 'all 0.3s',
                  cursor: 'default',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(201,144,26,0.4)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(201,144,26,0.12)';
                  e.currentTarget.style.transform = 'translateX(6px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(13,47,36,0.08)';
                  e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                {/* Icon */}
                <div style={{
                  width: 46, height: 46, borderRadius: 12,
                  background: 'rgba(13,47,36,0.06)',
                  border: '1px solid rgba(13,47,36,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#1a4a3a', flexShrink: 0,
                }}>
                  {adv.icon}
                </div>

                {/* Text */}
                <div>
                  <div style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '0.88rem', fontWeight: 700,
                    color: '#0d2f24', marginBottom: '0.2rem',
                  }}>{adv.title}</div>
                  <div style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '0.78rem', color: 'rgba(13,47,36,0.5)',
                    lineHeight: 1.6,
                  }}>{adv.desc}</div>
                </div>

                {/* Stat pill */}
                <div style={{
                  textAlign: 'right', flexShrink: 0,
                }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.1rem', fontWeight: 700, color: '#c9901a',
                    lineHeight: 1,
                  }}>{adv.stat}</div>
                  <div style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '0.6rem', color: 'rgba(13,47,36,0.35)',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    marginTop: '0.2rem',
                  }}>{adv.statLabel}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Map + Connectivity */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

            {/* Map */}
            <div style={{
              borderRadius: 18, overflow: 'hidden',
              border: '1px solid rgba(13,47,36,0.10)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
              height: 280, flexShrink: 0,
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30000!2d72.0967483!3d22.0005276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395f377700fa687f%3A0xe9521a2d868d8afb!2sHaute%20World%20City!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="280"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Connectivity grid */}
            <div style={{
              background: '#0d2f24',
              borderRadius: 18, padding: '1.8rem',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.14em',
                textTransform: 'uppercase', color: '#f5d483',
                marginBottom: '1.4rem',
              }}>Infrastructure Connectivity</div>

              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
              }}>
                {connectivity.map(item => (
                  <div
                    key={item.label}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 10, padding: '0.9rem 0.6rem',
                      textAlign: 'center',
                      transition: 'all 0.25s', cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(201,144,26,0.12)';
                      e.currentTarget.style.borderColor = 'rgba(201,144,26,0.3)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    }}
                  >
                    <div style={{
                      color: '#c9901a',
                      display: 'flex', justifyContent: 'center',
                      marginBottom: '0.5rem',
                    }}>{item.icon}</div>
                    <div style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      fontSize: '0.62rem', color: 'rgba(255,255,255,0.5)',
                      lineHeight: 1.4, textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div style={{
          marginTop: '5rem',
          background: 'linear-gradient(135deg, #0d2f24 0%, #1a4a3a 100%)',
          borderRadius: 20,
          padding: '3rem 3.5rem',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Decorative circle */}
          <div style={{
            position: 'absolute', right: -60, top: -60,
            width: 280, height: 280, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201,144,26,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              fontStyle: 'italic', color: '#ffffff',
              margin: '0 0 0.5rem', lineHeight: 1.3,
            }}>The countdown ends, the opportunity ends.</p>
            <p style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', margin: 0,
            }}>
              Application Fee <strong style={{ color: '#f5d483' }}>Rs. 14,500</strong>
              <span style={{ color: '#c9901a', marginLeft: '0.5rem' }}>*Refundable</span>
            </p>
          </div>

          <a
            href="/register"
            style={{
              position: 'relative', zIndex: 1,
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              background: '#c9901a', color: '#ffffff',
              padding: '1rem 2.6rem', borderRadius: 6,
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.85rem', fontWeight: 700,
              letterSpacing: '0.09em', textTransform: 'uppercase',
              textDecoration: 'none', transition: 'all 0.3s',
              whiteSpace: 'nowrap', flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e8a820'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#c9901a'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Register Your Interest
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .loc-header-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .loc-main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
} 