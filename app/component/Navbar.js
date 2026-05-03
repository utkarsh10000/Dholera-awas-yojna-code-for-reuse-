"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Project', href: '/#project' },
    { label: 'Site Plan', href: '/#siteplan' },
    { label: 'Payment Plan', href: '/#payment' },
    { label: 'FAQs', href: '/#faqs' },
    { label: 'Refund Policy', href: '/refund-policy' },
  ];

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(13,47,36,0.92)',
        backdropFilter: 'blur(20px)',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a href="/" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '1.6rem', fontWeight: 700,
            color: scrolled ? '#1a4a3a' : '#ffffff',
            letterSpacing: '0.04em', lineHeight: 1,
            transition: 'color 0.35s ease',
          }}>Dholera</span>
          <span style={{
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: '0.55rem', letterSpacing: '0.22em',
            textTransform: 'uppercase', color: '#c9901a',
          }}>THE SMART CITY</span>
        </a>

        {/* Desktop nav */}
        <ul className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', listStyle: 'none' }}>
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link-hover"
                style={{
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: '0.95rem', fontWeight: 500,
                  color: scrolled ? '#1c1c1c' : 'rgba(255,255,255,0.88)',
                  transition: 'color 0.3s',
                  letterSpacing: '0.03em',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/register"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '0.90rem', fontWeight: 700,
                background: '#c9901a', color: '#ffffff',
                padding: '0.5rem 1.3rem', borderRadius: 4,
                letterSpacing: '0.06em', textDecoration: 'none',
                transition: 'background 0.3s, transform 0.3s',
                display: 'inline-block',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e8a820'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#c9901a'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Register Now
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'pointer', flexDirection: 'column', gap: 5, padding: 4,
          }}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 24, height: 2,
              background: scrolled ? '#1c1c1c' : '#ffffff',
              borderRadius: 2, transition: 'all 0.3s',
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} style={{
        background: '#0d2f24', borderTop: '1px solid rgba(255,255,255,0.08)',
        flexDirection: 'column',
        display: 'none',
      }}>
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              display: 'block', padding: '0.9rem 2rem',
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: '0.9rem', fontWeight: 500,
              color: 'rgba(255,255,255,0.85)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              textDecoration: 'none',
            }}
          >
            {link.label}
          </a>
        ))}
        <div style={{ padding: '1rem 2rem' }}>
          <a href="/register" onClick={() => setMenuOpen(false)} style={{
            display: 'inline-block',
            background: '#c9901a', color: '#fff',
            padding: '0.7rem 1.5rem', borderRadius: 4,
            fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none',
          }}>Register Now</a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
          .mobile-menu.open { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}