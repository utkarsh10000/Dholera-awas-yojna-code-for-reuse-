"use client";

import { useEffect, useRef } from 'react';

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0d2f24 0%, #1a4a3a 50%, #2d5a44 100%)',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        paddingTop: 88,
      }}
    >
      {/* Slide backgrounds */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {/* Slide 1 - placeholder */}
        <div
          className="hero-slide-1"
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, #0d2f24 0%, #1a4a3a 60%, #2d6b52 100%)',
            opacity: 0,
          }}
        />
        {/* Slide 2 - placeholder */}
        <div
          className="hero-slide-2"
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, #0a2018 0%, #1a4a3a 50%, #3a7a5a 100%)',
            opacity: 0,
          }}
        />
        {/* Slide 3 - placeholder */}
        <div
          className="hero-slide-3"
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, #0d2f24 0%, #2a5040 50%, #1a4a3a 100%)',
            opacity: 0,
          }}
        />
      </div>

      {/* Decorative pattern */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        opacity: 0.04,
        backgroundImage: 'repeating-linear-gradient(45deg, #c9901a 0, #c9901a 1px, transparent 0, transparent 50%)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'rgba(8,24,16,0.55)',
      }} />

      {/* Bottom gradient */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 280, zIndex: 3, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 65%, rgba(0,0,0,0.85) 100%)',
      }} />

      {/* Hero image placeholder area */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <div style={{
          width: '100%', height: '100%',
          background: 'linear-gradient(160deg, rgba(45,107,82,0.3) 0%, rgba(13,47,36,0.6) 100%)',
        }}>
        <img src="/home-hero.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 4,
        maxWidth: 1200, margin: '0 auto', width: '100%',
        padding: '0 2rem 5rem',
        paddingTop: '40vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2.5rem',
        alignItems: 'end',
      }}
        className="hero-content-grid"
      >
        {/* Left: Title */}
        <div>
          {/* Badge */}
          <div
            className="animate-fade-up"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              background: 'rgba(201,144,26,0.15)',
              border: '1px solid rgba(201,144,26,0.35)',
              borderRadius: 999, padding: '0.35rem 1rem',
              marginBottom: '1.4rem',
              animation: 'badgePulse 1.8s ease-in-out infinite',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9901a', display: 'block' , animation: 'dotBlink 0.8s ease-in-out infinite' }} />
            <span style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em',
              textTransform: 'uppercase', color: '#f5d483',
            }}>33% Reserved for Women & Govt. Employees</span>
          </div>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(2.4rem,5vw,4.2rem)',
            fontWeight: 600, color: '#ffffff', lineHeight: 1.1,
            marginBottom: '0.3rem',
          }}>
            <span className="animate-slide-right" style={{ display: 'block' }}>Dholera</span>
            <span className="animate-slide-right-delay" style={{ display: 'block', fontStyle: 'italic', color: '#f5d483' }}>Awas Yojana</span>
          </h1>

          <div className="animate-fade-up-2" style={{
            width: 56, height: 3, marginTop: '1.2rem',
            background: 'linear-gradient(90deg, #c9901a, #f5d483)',
            borderRadius: 2,
          }} />
        </div>

        {/* Right: Description + CTA */}
        <div>
          <p className="animate-fade-up-3" style={{
            fontFamily: "'DM Sans', system-ui, sans-serif",
            color: 'rgba(255,255,255,0.72)', fontSize: '1rem',
            lineHeight: 1.8, marginBottom: '1.8rem',
          }}>
            Freehold residential plots in Dholera SIR, Gujarat. Offered with clear pricing,
            defined payment plans, and long-term infrastructure-led growth potential.
          </p>

       <div className="animate-fade-up-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'nowrap', alignItems: 'stretch', marginBottom: '1.6rem' }}>
            <div style={{
              background: 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(201,144,26,0.40)',
              borderRadius: 12, padding: '0.8rem 1.4rem',
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0,
              boxShadow: '0 4px 24px rgba(201,144,26,0.20), inset 0 1px 0 rgba(255,255,255,1)',
            }}>
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                color: 'rgba(0,0,0,0.50)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase',
              }}>Application Fee</span>
              <span style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                color: '#f5d483', fontSize: '1.4rem', fontWeight: 700,
                marginLeft: '0.6rem',
              }}>Rs. 14,500</span>
              <span style={{color: 'rgba(201,144,26,0.70)', fontSize: '0.75rem', marginLeft: '0.3rem' }}>*Refundable</span>
            </div>
            <a
              href="/register"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: '#c9901a', color: '#ffffff',
                padding: '0.9rem 2rem', borderRadius: 4, whiteSpace: 'nowrap',
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.85rem', fontWeight: 700,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                textDecoration: 'none', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e8a820'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#c9901a'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Register Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes badgePulse {
          0%, 100% { background: rgba(201,144,26,0.10); border-color: rgba(201,144,26,0.30); box-shadow: none; }
          50% { background: rgba(201,144,26,0.45); border-color: rgba(245,212,131,0.90); box-shadow: 0 0 18px 4px rgba(201,144,26,0.55), 0 0 40px 8px rgba(201,144,26,0.25); }
        }
        @keyframes dotBlink {
          0%, 20% { opacity: 1; transform: scale(1); box-shadow: 0 0 6px 2px rgba(201,144,26,0.8); }
          50% { opacity: 0; transform: scale(0.5); box-shadow: none; }
          80%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 6px 2px rgba(201,144,26,0.8); }
        }
        @media (max-width: 768px) {
          .hero-content-grid {
            grid-template-columns: 1fr !important;
            padding-top: 0 !important;
            padding-bottom: 6rem !important;
            margin-top: auto;
          }
        }
      `}</style>
    </section>
  );
}