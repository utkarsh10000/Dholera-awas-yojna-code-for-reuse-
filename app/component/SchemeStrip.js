"use client";

import { useState, useEffect, useRef } from 'react';

export default function SchemeStrip() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [prevTime, setPrevTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [flipping, setFlipping] = useState({ days: false, hours: false, minutes: false, seconds: false });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date();
    target.setDate(target.getDate() + 7);

    const interval = setInterval(() => {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) { clearInterval(interval); return; }

      const next = {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };

      setTime(prev => {
        const keys = ['days', 'hours', 'minutes', 'seconds'];
        const newFlipping = {};
        keys.forEach(k => { newFlipping[k] = prev[k] !== next[k]; });
        setFlipping(newFlipping);
        setPrevTime(prev);
        setTimeout(() => setFlipping({ days: false, hours: false, minutes: false, seconds: false }), 400);
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = n => String(n).padStart(2, '0');

  const units = [
    { key: 'days', label: 'Days' },
    { key: 'hours', label: 'Hours' },
    { key: 'minutes', label: 'Min' },
    { key: 'seconds', label: 'Sec' },
  ];

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.6; }
          70% { transform: scale(1.05); opacity: 0; }
          100% { transform: scale(1.05); opacity: 0; }
        }
        @keyframes float-up {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
        @keyframes flip-down {
          0% { transform: rotateX(0deg); }
          50% { transform: rotateX(-90deg); }
          100% { transform: rotateX(0deg); }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        @keyframes glow-breathe {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .digit-card {
          perspective: 600px;
        }
        .digit-inner {
          transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .digit-inner.flipping {
          animation: flip-down 0.4s cubic-bezier(0.23,1,0.32,1);
        }
        .scheme-cta:hover {
          transform: translateY(-3px) scale(1.02) !important;
          box-shadow: 0 20px 60px rgba(201,144,26,0.45) !important;
        }
        @media (max-width: 768px) {
          .strip-inner { flex-direction: column !important; gap: 2rem !important; }
          .strip-divider { display: none !important; }
          .countdown-units { gap: 0.6rem !important; }
        }
      `}</style>

      {/* ── TICKER TAPE ── */}
      <div style={{
        background: '#c9901a',
        padding: '0.4rem 0',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <div style={{
          display: 'flex',
          width: 'max-content',
          animation: 'ticker-scroll 22s linear infinite',
          gap: 0,
        }}>
          {[...Array(2)].map((_, ri) => (
            <div key={ri} style={{ display: 'flex', gap: 0 }}>
              {[
                '33% RESERVED FOR WOMEN',
                '◆',
                'GOVT. EMPLOYEES QUOTA',
                '◆',
                'FREEHOLD PLOTS',
                '◆',
                'DHOLERA SIR',
                '◆',
                'APPLICATION FEE ₹14,500 REFUNDABLE',
                '◆',
                'LIMITED AVAILABILITY',
                '◆',
              ].map((t, i) => (
                <span key={i} style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '0.68rem', fontWeight: 800,
                  letterSpacing: '0.16em', textTransform: 'uppercase',
                  color: '#ffffff', padding: '0 1.4rem',
                  whiteSpace: 'nowrap',
                }}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN STRIP ── */}
      <div style={{
        background: 'linear-gradient(135deg, #071a10 0%, #0d2f24 40%, #122e20 70%, #071a10 100%)',
        position: 'relative',
        padding: '3.5rem 2rem',
        overflow: 'hidden',
      }}>

        {/* Ambient glow blobs */}
        <div style={{
          position: 'absolute', top: '-80px', left: '10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,144,26,0.10) 0%, transparent 65%)',
          pointerEvents: 'none',
          animation: 'glow-breathe 4s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', bottom: '-80px', right: '8%',
          width: 360, height: 360, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,144,26,0.08) 0%, transparent 65%)',
          pointerEvents: 'none',
          animation: 'glow-breathe 4s ease-in-out infinite 2s',
        }} />

        {/* Fine grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        {/* Scanline sweep */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', left: 0, right: 0,
            height: '25%',
            background: 'linear-gradient(to bottom, transparent, rgba(201,144,26,0.03), transparent)',
            animation: 'scanline 6s linear infinite',
          }} />
        </div>

        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          gap: '3rem', flexWrap: 'wrap',
          position: 'relative', zIndex: 1,
        }} className="strip-inner">

          {/* ── LEFT: Price block ── */}
          <div style={{ flex: '1 1 260px', minWidth: 220 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
              marginBottom: '1rem',
            }}>
              {/* Pulsing live dot */}
              <div style={{ position: 'relative', width: 10, height: 10 }}>
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: '#c9901a', opacity: 0.6,
                  animation: 'pulse-ring 1.8s ease-out infinite',
                }} />
                <div style={{
                  position: 'absolute', inset: 2, borderRadius: '50%',
                  background: '#f5d483',
                }} />
              </div>
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.65rem', fontWeight: 800,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: '#c9901a',
              }}>Live Scheme Price</span>
            </div>

            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(3rem, 5vw, 4.5rem)',
              fontWeight: 700, color: '#ffffff',
              lineHeight: 1, marginBottom: '0.3rem',
              background: 'linear-gradient(135deg, #ffffff 30%, #f5d483 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ₹10,900
            </div>

            <div style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.78rem', color: 'rgba(255,255,255,0.40)',
              letterSpacing: '0.08em', textTransform: 'uppercase',
              marginBottom: '1.4rem',
            }}>per sq. yard · freehold</div>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(245,212,131,0.08)',
              border: '1px solid rgba(245,212,131,0.20)',
              borderRadius: 6, padding: '0.4rem 0.9rem',
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f5d483" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.68rem', fontWeight: 600,
                color: '#f5d483', letterSpacing: '0.08em',
              }}>Limited Plots · Govt. Scheme</span>
            </div>
          </div>

          {/* Divider */}
          <div className="strip-divider" style={{
            width: 1, alignSelf: 'stretch',
            background: 'linear-gradient(to bottom, transparent, rgba(201,144,26,0.3), transparent)',
            flexShrink: 0,
          }} />

          {/* ── CENTER: Countdown ── */}
          <div style={{ flex: '1 1 340px', textAlign: 'center' }}>
            <div style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.62rem', fontWeight: 800,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.35)', marginBottom: '1.6rem',
            }}>Registration Closes In</div>

            <div style={{
              display: 'flex', justifyContent: 'center',
              gap: '0.5rem', alignItems: 'center',
            }} className="countdown-units">
              {units.map((unit, i) => (
                <div key={unit.key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {/* Digit card */}
                  <div className="digit-card" style={{ textAlign: 'center' }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 12,
                      padding: '1rem 0',
                      width: 72,
                      position: 'relative', overflow: 'hidden',
                      boxShadow: '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)',
                    }}>
                      {/* Top shine */}
                      <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0,
                        height: 1,
                        background: 'linear-gradient(90deg, transparent, rgba(245,212,131,0.4), transparent)',
                      }} />
                      {/* Center split line */}
                      <div style={{
                        position: 'absolute', top: '50%', left: '10%', right: '10%',
                        height: 1,
                        background: 'rgba(0,0,0,0.35)',
                        transform: 'translateY(-50%)',
                      }} />

                      <div
                        className={`digit-inner${flipping[unit.key] ? ' flipping' : ''}`}
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                          fontWeight: 700, color: '#ffffff',
                          lineHeight: 1,
                          background: 'linear-gradient(180deg, #ffffff 0%, rgba(245,212,131,0.9) 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {mounted ? pad(time[unit.key]) : '00'}
                      </div>
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', system-ui, sans-serif",
                      fontSize: '0.58rem', fontWeight: 700,
                      letterSpacing: '0.18em', textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.30)',
                      marginTop: '0.55rem',
                    }}>{unit.label}</div>
                  </div>

                  {/* Colon separator */}
                  {i < 3 && (
                    <div style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: '1.8rem', fontWeight: 700,
                      color: 'rgba(201,144,26,0.5)',
                      marginBottom: '1.4rem',
                      lineHeight: 1,
                    }}>:</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="strip-divider" style={{
            width: 1, alignSelf: 'stretch',
            background: 'linear-gradient(to bottom, transparent, rgba(201,144,26,0.3), transparent)',
            flexShrink: 0,
          }} />

          {/* ── RIGHT: CTA ── */}
          <div style={{ flex: '0 1 220px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '1.35rem', fontStyle: 'italic',
              color: 'rgba(255,255,255,0.65)', lineHeight: 1.4,
            }}>
              Secure your plot<br />before it's gone.
            </div>

            <div style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)',
              lineHeight: 1.6,
            }}>
              Application fee <span style={{ color: '#f5d483', fontWeight: 700 }}>₹14,500</span>
              <span style={{ color: '#c9901a' }}> *Refundable</span>
            </div>

            <a
              href="/register"
              className="scheme-cta"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                background: 'linear-gradient(135deg, #c9901a 0%, #e8a820 50%, #c9901a 100%)',
                backgroundSize: '200% auto',
                color: '#ffffff',
                padding: '0.95rem 2rem', borderRadius: 8,
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.8rem', fontWeight: 800,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'transform 0.3s, box-shadow 0.3s',
                boxShadow: '0 8px 32px rgba(201,144,26,0.30)',
                animation: 'shimmer 3s linear infinite',
                whiteSpace: 'nowrap',
              }}
            >
              Register Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>

        </div>
      </div>

      {/* ── BOTTOM STRIP ── */}
      <div style={{
        background: '#071a10',
        borderTop: '1px solid rgba(201,144,26,0.12)',
        padding: '0.9rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '2.5rem', flexWrap: 'wrap',
      }}>
        {[
          { icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9901a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, text: 'Govt. Approved Scheme' },
          { icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9901a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>, text: 'Clear Title & Documentation' },
          { icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9901a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>, text: '100% Refundable Application Fee' },
          { icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9901a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>, text: 'Secure & Transparent Process' },
        ].map(item => (
          <div key={item.text} style={{
            display: 'flex', alignItems: 'center', gap: '0.45rem',
          }}>
            <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>
            <span style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.68rem', fontWeight: 600,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}