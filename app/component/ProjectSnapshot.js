"use client";
export default function ProjectSnapshot() {
  const stats = [
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Project Type',
      value: 'Residential Plotted Development',
      sub: 'Dholera SIR, Gujarat',
      accent: '#1a4a3a',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
        </svg>
      ),
      label: 'Plot Sizes',
      value: '150 sq. yd & above',
      sub: 'Multiple configurations',
      accent: '#1a4a3a',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
        </svg>
      ),
      label: 'Ownership',
      value: 'Freehold',
      sub: 'Full legal title transfer',
      accent: '#1a4a3a',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
      label: 'Registry',
      value: 'As per applicable process',
      sub: 'Govt. documentation',
      accent: '#1a4a3a',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
        </svg>
      ),
      label: 'Scheme Price',
      value: '₹10,900 / sq. yd',
      sub: 'Application fee ₹14,500 refundable',
      accent: '#c9901a',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
        </svg>
      ),
      label: 'Women Quota',
      value: '33% Reserved',
      sub: 'Women & Govt. employees',
      accent: '#c9901a',
    },
  ];

  return (
    <section id="project" style={{
      background: '#ffffff',
      padding: '7rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .snap-card {
          animation: fadeSlideUp 0.5s ease both;
        }
        .snap-card:nth-child(1) { animation-delay: 0.05s; }
        .snap-card:nth-child(2) { animation-delay: 0.10s; }
        .snap-card:nth-child(3) { animation-delay: 0.15s; }
        .snap-card:nth-child(4) { animation-delay: 0.20s; }
        .snap-card:nth-child(5) { animation-delay: 0.25s; }
        .snap-card:nth-child(6) { animation-delay: 0.30s; }
        @media (max-width: 1024px) {
          .snapshot-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .snapshot-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 400px) {
          .snapshot-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Faint background watermark */}
      <div style={{
        position: 'absolute', bottom: '-2rem', right: '-2rem',
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: 'clamp(6rem, 14vw, 14rem)',
        fontWeight: 700, color: 'rgba(13,47,36,0.03)',
        lineHeight: 1, pointerEvents: 'none', userSelect: 'none',
        letterSpacing: '-0.03em',
      }}>PLOTS</div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem',
        }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(13,47,36,0.06)',
              border: '1px solid rgba(13,47,36,0.12)',
              borderRadius: 999, padding: '0.3rem 1rem',
              marginBottom: '1.1rem',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#c9901a', display: 'block' }} />
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.68rem', fontWeight: 700,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: '#1a4a3a',
              }}>At a Glance</span>
            </div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 600, color: '#0d2f24',
              lineHeight: 1.05, margin: 0,
            }}>
              Project<br />
              <span style={{ fontStyle: 'italic', color: '#c9901a' }}>Snapshot</span>
            </h2>
          </div>

          <div style={{
            width: 48, height: 2.5,
            background: 'linear-gradient(90deg, #c9901a, #f5d483)',
            borderRadius: 2, alignSelf: 'flex-end',
          }} />
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '1px',
          background: 'rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.06)',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 4px 40px rgba(0,0,0,0.06)',
        }} className="snapshot-grid">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="snap-card"
              style={{
                background: '#ffffff',
                padding: '2.2rem 1.6rem',
                display: 'flex', flexDirection: 'column',
                gap: '0.9rem',
                cursor: 'default',
                transition: 'background 0.25s',
                position: 'relative',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#faf8f4';
                e.currentTarget.querySelector('.snap-topline').style.opacity = '1';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.querySelector('.snap-topline').style.opacity = '0';
              }}
            >
              {/* Top accent line */}
              <div className="snap-topline" style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2.5,
                background: `linear-gradient(90deg, ${stat.accent}, #f5d483)`,
                opacity: 0, transition: 'opacity 0.25s',
              }} />

              {/* Icon */}
              <div style={{
                width: 50, height: 50, borderRadius: 13,
                background: stat.accent === '#c9901a'
                  ? 'rgba(201,144,26,0.08)'
                  : 'rgba(13,47,36,0.06)',
                border: `1px solid ${stat.accent === '#c9901a' ? 'rgba(201,144,26,0.18)' : 'rgba(13,47,36,0.10)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: stat.accent,
                flexShrink: 0,
              }}>
                {stat.icon}
              </div>

              {/* Label */}
              <div style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.65rem', fontWeight: 800,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'rgba(0,0,0,0.35)',
              }}>{stat.label}</div>

              {/* Value */}
              <div style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '1.25rem', fontWeight: 600,
                color: '#0d2f24', lineHeight: 1.25,
              }}>{stat.value}</div>

              {/* Sub */}
              <div style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.72rem', color: 'rgba(0,0,0,0.38)',
                lineHeight: 1.5,
              }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Bottom trust row */}
        <div style={{
          marginTop: '3rem',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: '2.5rem',
          flexWrap: 'wrap',
        }}>
          {[
            { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a4a3a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>, text: 'Govt. Approved' },
            { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a4a3a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, text: 'Secure Title' },
            { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a4a3a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>, text: 'Refundable Fee' },
            { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a4a3a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>, text: 'Transparent Process' },
          ].map((item, i) => (
            <div key={item.text} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: 'rgba(26,74,58,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>{item.icon}</div>
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.72rem', fontWeight: 600,
                color: 'rgba(0,0,0,0.45)',
                letterSpacing: '0.05em', textTransform: 'uppercase',
              }}>{item.text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}