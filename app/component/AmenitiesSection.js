"use client";
export default function Amenities() {
  const amenities = [
    {
      label: 'Club House',
      desc: 'Premium social & recreational hub',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    },
    {
      label: 'Jogging Track',
      desc: 'Scenic tree-lined running paths',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="13" cy="5" r="2"/><path d="M15 14l-3-3-4 4"/><path d="M9 11l-3 6h12l-2-4"/></svg>,
    },
    {
      label: 'Multipurpose Court',
      desc: 'Basketball, badminton & more',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/><line x1="2" y1="12" x2="22" y2="12"/></svg>,
    },
    {
      label: 'Kids Play Area',
      desc: 'Safe, joyful spaces for children',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    },
    {
      label: 'Elder Zone',
      desc: 'Peaceful wellness corner for seniors',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v8"/><path d="M9 10h6"/><path d="M10 15l-2 5"/><path d="M14 15l2 5"/></svg>,
    },
    {
      label: 'Indoor Games',
      desc: 'Table tennis, chess & recreation',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M12 12h.01"/><path d="M7 12h.01"/><path d="M17 12h.01"/></svg>,
    },
    {
      label: 'Restaurant',
      desc: 'Fine dining within the club house',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>,
    },
    {
      label: 'Green Park',
      desc: 'Lush landscaped open spaces',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 19.82A2 2 0 005.6 22h12.8a2 2 0 001.78-2.18C19.6 15.9 18 12 17 8z"/><path d="M12 22V12"/></svg>,
    },
    {
      label: 'Tree Plantation',
      desc: 'Eco-conscious green corridors',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V12"/><path d="M5 12H2l10-10 10 10h-3"/><path d="M5 17H2l10-10 10 10h-3"/></svg>,
    },
    {
      label: 'Grand Entry Gate',
      desc: 'Iconic landmark entrance',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="1"/><path d="M7 11V7a5 5 0 0110 0v4"/><line x1="12" y1="14" x2="12" y2="17"/></svg>,
    },
    {
      label: 'Security Cabin',
      desc: '24/7 gated community safety',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    },
    {
      label: 'Open Amphitheater',
      desc: 'Community events under the stars',
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20"/><path d="M4 20V10a8 8 0 0116 0v10"/><path d="M8 20v-6a4 4 0 018 0v6"/></svg>,
    },
  ];

  return (
    <section style={{
      background: '#0d2f24',
      padding: '7rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Background texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,144,26,0.06) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(45,107,82,0.15) 0%, transparent 50%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.025, pointerEvents: 'none',
        backgroundImage: 'repeating-linear-gradient(45deg, #c9901a 0, #c9901a 1px, transparent 0, transparent 50%)',
        backgroundSize: '36px 36px',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(201,144,26,0.12)',
              border: '1px solid rgba(201,144,26,0.25)',
              borderRadius: 999, padding: '0.3rem 1rem',
              marginBottom: '1.2rem',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#c9901a', display: 'block' }} />
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.14em',
                textTransform: 'uppercase', color: '#f5d483',
              }}>World-Class Amenities</span>
            </div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
              fontWeight: 600, color: '#ffffff', lineHeight: 1.1,
              margin: 0,
            }}>
              Designed for the<br />
              <span style={{ fontStyle: 'italic', color: '#f5d483' }}>Art of Living</span>
            </h2>
            <div style={{
              width: 48, height: 2.5, marginTop: '1.2rem',
              background: 'linear-gradient(90deg, #c9901a, #f5d483)',
              borderRadius: 2,
            }} />
          </div>
          <p style={{
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: '0.92rem', color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.8, maxWidth: 320, margin: 0,
          }}>
            Every detail of Dholera Awas Yojana is crafted to elevate everyday life — from morning jogs to evening gatherings.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 20,
          overflow: 'hidden',
        }} className="amenities-grid">
          {amenities.map((item, i) => (
            <div
              key={item.label}
              style={{
                background: '#0f3528',
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem',
                cursor: 'default',
                transition: 'background 0.25s, transform 0.25s',
                position: 'relative',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#163d2e';
                e.currentTarget.querySelector('.amenity-line').style.opacity = '1';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#0f3528';
                e.currentTarget.querySelector('.amenity-line').style.opacity = '0';
              }}
            >
              {/* Gold top line on hover */}
              <div className="amenity-line" style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2,
                background: 'linear-gradient(90deg, #c9901a, #f5d483)',
                opacity: 0, transition: 'opacity 0.25s',
              }} />

              {/* Icon */}
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: 'rgba(201,144,26,0.10)',
                border: '1px solid rgba(201,144,26,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#c9901a',
                flexShrink: 0,
              }}>
                {item.icon}
              </div>

              {/* Text */}
              <div>
                <div style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '0.88rem', fontWeight: 600,
                  color: '#ffffff', marginBottom: '0.25rem',
                }}>{item.label}</div>
                <div style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '0.73rem', color: 'rgba(255,255,255,0.40)',
                  lineHeight: 1.5,
                }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div style={{
          marginTop: '4rem',
          background: 'rgba(201,144,26,0.08)',
          border: '1px solid rgba(201,144,26,0.20)',
          borderRadius: 16,
          padding: '2.5rem 3rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '1.5rem',
        }}>
          <div>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '1.6rem', fontWeight: 600,
              color: '#ffffff', margin: '0 0 0.3rem',
            }}>This registration cycle is closing fast.</p>
            <p style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', margin: 0,
            }}>
              Application Fee <strong style={{ color: '#f5d483' }}>Rs. 14,500</strong>
              <span style={{ color: '#c9901a', marginLeft: '0.4rem' }}>*Refundable</span>
            </p>
          </div>
          <a
            href="/register"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              background: '#c9901a', color: '#ffffff',
              padding: '0.95rem 2.4rem', borderRadius: 6,
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.85rem', fontWeight: 700,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              textDecoration: 'none', transition: 'all 0.3s',
              whiteSpace: 'nowrap', flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e8a820'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#c9901a'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Apply Now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .amenities-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .amenities-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}