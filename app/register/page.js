"use client";
import { useState } from 'react';
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '', fatherHusbandName: '', dob: '', email: '', phone: '',
    address: '', state: '', city: '', pinCode: '',
    referenceName: '', aadhar: '', pan: '', quota: '', size: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '7bbe892f-ac11-4f86-8dd6-2ca38a95f6e6',
          subject: 'New Registration — Dholera Awas Yojana',
          ...form,
        }),
      });
      const data = await res.json();
      if (data.success) setSubmitted(true);
      else alert('Something went wrong. Please try again.');
    } catch {
      alert('Network error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        .reg-hero {
          background: #0d2f24;
          padding: 10rem 0 5rem;
          position: relative;
          overflow: hidden;
        }
        .reg-hero__pattern {
          position: absolute; inset: 0; opacity: 0.035;
          background-image: repeating-linear-gradient(45deg, #c9901a 0, #c9901a 1px, transparent 0, transparent 50%);
          background-size: 32px 32px; pointer-events: none;
        }
        .reg-hero__glow {
          position: absolute; top: -80px; right: -80px;
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(201,144,26,0.09) 0%, transparent 70%);
          pointer-events: none;
        }
        .reg-hero__inner {
          max-width: 800px; margin: 0 auto; padding: 0 2rem;
          position: relative; z-index: 1; text-align: center;
        }
        .reg-hero__label {
          display: inline-flex; align-items: center; gap: 0.6rem;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: #c9901a; margin-bottom: 1rem;
        }
        .reg-hero__label::before {
          content: ''; display: block;
          width: 24px; height: 1.5px; background: #c9901a;
        }
        .reg-hero__label::after {
          content: ''; display: block;
          width: 24px; height: 1.5px; background: #c9901a;
        }
        .reg-hero__title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(2.4rem, 4vw, 3.8rem);
          font-weight: 600; color: #ffffff;
          line-height: 1.1; margin: 0 0 1.2rem;
        }
        .reg-hero__title em { font-style: italic; color: #f5d483; }
        .reg-hero__divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #c9901a, #f5d483);
          border-radius: 2px; margin: 0 auto 1.4rem;
        }
        .reg-hero__desc {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.95rem; color: rgba(255,255,255,0.55);
          line-height: 1.8; margin: 0;
        }

        /* Body */
        .reg-body {
          background: #faf8f4;
          padding: 5rem 0 6rem;
        }
        .reg-body__inner {
          max-width: 800px; margin: 0 auto; padding: 0 2rem;
        }

        /* Card */
        .reg-card {
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.07);
          border-radius: 16px; overflow: hidden;
          box-shadow: 0 8px 40px rgba(26,74,58,0.1);
        }
        .reg-card__accent {
          height: 4px;
          background: linear-gradient(90deg, #c9901a, #f5d483, #c9901a);
        }
        .reg-card__body { padding: 2.5rem; }

        /* Section heading */
        .reg-section-title {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: #c9901a; margin: 0 0 1.2rem;
          display: flex; align-items: center; gap: 0.6rem;
        }
        .reg-section-title::before {
          content: ''; display: block;
          width: 20px; height: 1.5px; background: #c9901a;
        }

        /* Grid layouts */
        .reg-grid-2 {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem;
        }
        .reg-grid-3 {
          display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.2rem;
        }

        /* Form elements */
        .reg-label {
          display: block;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          color: #374151; margin-bottom: 0.4rem;
        }
        .reg-input, .reg-select {
          width: 100%; padding: 0.8rem 1rem;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.9rem; color: #1c1c1c;
          background: #faf8f4;
          border: 1.5px solid rgba(0,0,0,0.1);
          border-radius: 6px; outline: none;
          transition: border-color 0.25s, box-shadow 0.25s;
          box-sizing: border-box;
          appearance: none;
        }
        .reg-input:focus, .reg-select:focus {
          border-color: #c9901a;
          box-shadow: 0 0 0 3px rgba(201,144,26,0.12);
        }
        .reg-select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          padding-right: 2.5rem;
          cursor: pointer;
        }

        /* Divider */
        .reg-divider {
          height: 1px; background: rgba(0,0,0,0.06);
          margin: 2rem 0;
        }

        /* Submit */
        .reg-submit {
          width: 100%; padding: 1rem;
          background: #c9901a; color: #ffffff;
          border: none; border-radius: 4px;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.88rem; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          cursor: pointer; transition: all 0.3s;
          display: flex; align-items: center;
          justify-content: center; gap: 0.6rem;
          margin-top: 0.5rem;
        }
        .reg-submit:hover:not(:disabled) {
          background: #e8a820;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201,144,26,0.35);
        }
        .reg-submit:disabled { background: #a07514; cursor: not-allowed; }

        /* Notice */
        .reg-notice {
          margin-top: 2rem;
          background: #0d2f24; border-radius: 12px;
          padding: 1.4rem 1.6rem;
          display: flex; align-items: center; gap: 1rem;
        }
        .reg-notice p {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.82rem; color: rgba(255,255,255,0.55);
          line-height: 1.65; margin: 0;
        }
        .reg-notice strong { color: #f5d483; }

        /* Success */
        .reg-success {
          text-align: center; padding: 3rem 2rem;
        }
        .reg-success__icon {
          width: 64px; height: 64px;
          background: rgba(34,197,94,0.1);
          border: 2px solid rgba(34,197,94,0.3);
          border-radius: 50%; display: flex;
          align-items: center; justify-content: center;
          margin: 0 auto 1.5rem;
          color: #22c55e;
        }
        .reg-success h3 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 2rem; font-weight: 600;
          color: #1a4a3a; margin: 0 0 0.6rem;
        }
        .reg-success p {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.9rem; color: #6b7280;
          line-height: 1.75; margin: 0;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 640px) {
          .reg-grid-2 { grid-template-columns: 1fr !important; }
          .reg-grid-3 { grid-template-columns: 1fr !important; }
          .reg-card__body { padding: 1.5rem; }
        }
      `}</style>

      <Navbar />

      {/* Hero */}
      <div className="reg-hero">
        <div className="reg-hero__pattern" />
        <div className="reg-hero__glow" />
        <div className="reg-hero__inner">
          <div className="reg-hero__label">Dholera Awas Yojana</div>
          <h1 className="reg-hero__title">
            Plot <em>Registration</em>
          </h1>
          <div className="reg-hero__divider" />
          <p className="reg-hero__desc">
            Complete your registration below. Application fee is ₹14,500 — fully refundable if not allotted.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="reg-body">
        <div className="reg-body__inner">
          <div className="reg-card">
            <div className="reg-card__accent" />
            <div className="reg-card__body">
              {submitted ? (
                <div className="reg-success">
                  <div className="reg-success__icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3>Registration Submitted!</h3>
                  <p>Thank you. Our team will contact you within 24 hours to guide you through the next steps.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>

                  {/* Personal Details */}
                  <div className="reg-section-title">Personal Details</div>

                  <div className="reg-grid-2">
                    <div>
                      <label className="reg-label">Applicant Name *</label>
                      <input className="reg-input" name="name" required value={form.name} onChange={handleChange} placeholder="Full legal name" />
                    </div>
                    <div>
                      <label className="reg-label">Father / Husband Name *</label>
                      <input className="reg-input" name="fatherHusbandName" required value={form.fatherHusbandName} onChange={handleChange} placeholder="Father or husband name" />
                    </div>
                  </div>

                  <div className="reg-grid-2">
                    <div>
                      <label className="reg-label">Date of Birth *</label>
                      <input className="reg-input" name="dob" required type="date" value={form.dob} onChange={handleChange} />
                    </div>
                    <div>
                      <label className="reg-label">Phone Number *</label>
                      <input className="reg-input" name="phone" required type="tel" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>

                  <div>
                    <label className="reg-label">Email Address</label>
                    <input className="reg-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" />
                  </div>

                  <div className="reg-divider" />

                  {/* Address */}
                  <div className="reg-section-title">Address Details</div>

                  <div>
                    <label className="reg-label">Address *</label>
                    <input className="reg-input" name="address" required value={form.address} onChange={handleChange} placeholder="House no., Street, Area" />
                  </div>

                  <div className="reg-grid-3">
                    <div>
                      <label className="reg-label">State *</label>
                      <input className="reg-input" name="state" required value={form.state} onChange={handleChange} placeholder="State" />
                    </div>
                    <div>
                      <label className="reg-label">City *</label>
                      <input className="reg-input" name="city" required value={form.city} onChange={handleChange} placeholder="City" />
                    </div>
                    <div>
                      <label className="reg-label">Pin Code *</label>
                      <input className="reg-input" name="pinCode" required value={form.pinCode} onChange={handleChange} placeholder="000000" maxLength={6} />
                    </div>
                  </div>

                  <div className="reg-divider" />

                  {/* Identity */}
                  <div className="reg-section-title">Identity & Reference</div>

                  <div className="reg-grid-2">
                    <div>
                      <label className="reg-label">Aadhar Card Number *</label>
                      <input className="reg-input" name="aadhar" required value={form.aadhar} onChange={handleChange} placeholder="XXXX XXXX XXXX" maxLength={14} />
                    </div>
                    <div>
                      <label className="reg-label">PAN Card Number *</label>
                      <input className="reg-input" name="pan" required value={form.pan} onChange={handleChange} placeholder="ABCDE1234F" maxLength={10} style={{ textTransform: 'uppercase' }} />
                    </div>
                  </div>

                  <div>
                    <label className="reg-label">Reference Name</label>
                    <input className="reg-input" name="referenceName" value={form.referenceName} onChange={handleChange} placeholder="Who referred you? (optional)" />
                  </div>

                  <div className="reg-divider" />

                  {/* Plot Preferences */}
                  <div className="reg-section-title">Plot Preferences</div>

                  <div className="reg-grid-2">
                    <div>
                      <label className="reg-label">Quota *</label>
                      <select className="reg-select" name="quota" required value={form.quota} onChange={handleChange}>
                        <option value="">Select Quota</option>
                        <option value="Female">Female</option>
                        <option value="Govt Employee">Govt Employee</option>
                        <option value="General">General</option>
                      </select>
                    </div>
                    <div>
                      <label className="reg-label">Plot Size *</label>
                      <select className="reg-select" name="size" required value={form.size} onChange={handleChange}>
                        <option value="">Select Size</option>
                        <option value="50 Sq. Yards">50 Sq. Yards</option>
                        <option value="100 Sq. Yards">100 Sq. Yards</option>
                        <option value="200 Sq. Yards">200 Sq. Yards</option>
                        <option value="500 Sq. Yards">500 Sq. Yards</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit */}
                  <button type="submit" disabled={loading} className="reg-submit">
                    {loading ? (
                      <>
                        <span style={{
                          width: 16, height: 16,
                          border: '2px solid rgba(255,255,255,0.3)',
                          borderTopColor: '#fff', borderRadius: '50%',
                          display: 'inline-block',
                          animation: 'spin 0.7s linear infinite',
                        }} />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit & Pay — ₹14,500
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                        </svg>
                      </>
                    )}
                  </button>

                  <p style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: '0.72rem', color: '#9ca3af',
                    textAlign: 'center', lineHeight: 1.6, margin: 0,
                  }}>
                    By submitting, you agree to be contacted by our team. We respect your privacy.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Notice */}
          <div className="reg-notice">
            <div style={{
              width: 36, height: 36, flexShrink: 0,
              background: 'rgba(201,144,26,0.15)', borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c9901a',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <p>
              <strong>Application Fee ₹14,500</strong> — Fully refundable if not allotted. Payment details will be shared after form submission. For queries call <strong>+91 83830 73291</strong>.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}