"use client";

const charges = [
  { label: "Club Charges", value: "Rs. 50,000 /-" },
  { label: "Document Charges", value: "Rs. 20,000 /-" },
  { label: "PLC", value: "5% for Corner / Park / 12 Mtr Road  |  7.5% for two or more PLC" },
  { label: "Development Charges", value: "Rs. 500 /- per sq. yd." },
];

const tspInstallments = [
  { period: "30 days", pct: "15% of TSP" },
  { period: "60 days", pct: "15% of TSP" },
  { period: "90 days", pct: "15% of TSP" },
  { period: "120 days", pct: "15% of TSP" },
  { period: "150 days", pct: "15% of TSP" },
  { period: "180 days", pct: "15% of TSP" },
];

export default function PaymentPlan() {
  return (
    <section
      id="payment"
      style={{
        background: "#ffffff",
        padding: "6rem 0",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 2rem" }}>

        {/* Header */}
        <p style={styles.eyebrow}>Transparent Pricing</p>
        <h2 style={styles.title}>Clear Pricing. No Guesswork.</h2>
        <div style={styles.ruleWrap}>
          <div style={styles.ruleLine} />
          <div style={styles.ruleDiamond} />
          <div style={styles.ruleLine} />
        </div>

        {/* BSP Block */}
        <div style={styles.bspBlock}>
          <div style={styles.bspLabelCell}>
            <div style={styles.bspLabelEyebrow}>Base</div>
            <div style={styles.bspLabelText}>Basic Sale Price</div>
          </div>
          <div style={styles.bspPriceCell}>
            <div style={styles.bspPriceMain}>INR 10,900 /- per sq. yd.</div>
            <div style={styles.bspPriceOfferRow}>
              <div style={styles.bspPriceOffer}>INR 10,600 /- per sq. yd.</div>
              <span style={styles.bspBadge}>Management Quota</span>
            </div>
            <div style={styles.bspEffective}>Effective 05 March 2026</div>
          </div>
        </div>

        {/* Other Charges */}
        <h3 style={styles.sectionTitle}>Other Charges</h3>
        <div style={styles.chargesTable}>
          {charges.map((row, i) => (
            <div
              key={row.label}
              style={{
                ...styles.chargeRow,
                background: i % 2 === 1 ? "#f9f8f5" : "#ffffff",
                borderBottom: i < charges.length - 1 ? "0.5px solid rgba(0,0,0,0.07)" : "none",
              }}
            >
              <div style={styles.chargeLabel}>{row.label}</div>
              <div style={styles.chargeValue}>{row.value}</div>
            </div>
          ))}
        </div>

        {/* Payment Plans */}
        <h2 style={styles.plansHeading}>Payment Plans</h2>
        <div style={styles.plansGrid}>

          {/* TSP Plan */}
          <div style={styles.planCard}>
            <div style={styles.planCardHeader}>
              <div style={styles.planCardTitle}>Total Sales Price</div>
              <div style={styles.planCardPill}>Standard</div>
            </div>
            <div style={styles.planCardBody}>
              <div style={styles.planBookingRow}>
                <span style={styles.planBookingLabel}>Booking amount</span>
                <span style={styles.planBookingValue}>10% of TSP</span>
              </div>
              <div style={styles.installmentsLabel}>Installments (within)</div>
              {tspInstallments.map((row, i) => (
                <div
                  key={row.period}
                  style={{
                    ...styles.planRow,
                    borderBottom: i < tspInstallments.length - 1
                      ? "0.5px solid rgba(255,255,255,0.05)"
                      : "none",
                  }}
                >
                  <span style={styles.planRowPeriod}>{row.period}</span>
                  <span style={styles.planRowPct}>{row.pct}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Management Quota Plan */}
          <div style={styles.planCard}>
            <div style={styles.planCardHeader}>
              <div style={styles.planCardTitle}>Management Quota</div>
              <div style={styles.planCardPill}>Priority Access</div>
            </div>
            <div style={styles.planCardBody}>
              <div style={styles.planBookingRow}>
                <span style={styles.planBookingLabel}>Booking amount</span>
                <span style={styles.planBookingValue}>10% within 3 days</span>
              </div>
              <div style={styles.installmentsLabel}>Installments (within)</div>
              <div style={{ ...styles.planRow, borderBottom: "none" }}>
                <span style={styles.planRowPeriod}>30 days</span>
                <span style={styles.planRowPct}>90% of TSP</span>
              </div>
              <div style={styles.planNote}>
                Fast-track booking with preferred pricing.{" "}
                <strong style={{ color: "#f5d483", fontWeight: 500 }}>
                  Only 5 plots remaining
                </strong>{" "}
                under Management Quota. Act before this window closes.
              </div>
            </div>
          </div>
        </div>

        {/* Footer Strip */}
        <div style={styles.footerStrip}>
          <div>
            <div style={styles.footerStripTitle}>
              This phase is approaching full capacity.
            </div>
            <div style={styles.footerStripSub}>
              Application fee Rs. 14,500 /- towards plot reservation.
            </div>
          </div>
          <div style={styles.refundBadge}>
            <div style={styles.refundDot} />
            Fully refundable
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@400;500&display=swap');

        @media (max-width: 640px) {
          #payment .plans-grid { grid-template-columns: 1fr !important; }
          #payment .bsp-block { grid-template-columns: 1fr !important; }
          #payment .charge-row { grid-template-columns: 1fr !important; gap: 4px; }
          #payment .footer-strip { flex-direction: column !important; align-items: flex-start !important; }
        }
      `}</style>
    </section>
  );
}

const styles = {
  eyebrow: {
    textAlign: "center",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#6b7280",
    marginBottom: 10,
    margin: "0 0 10px",
  },
  title: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "clamp(2rem, 4vw, 2.8rem)",
    fontWeight: 500,
    textAlign: "center",
    color: "#1c1c1c",
    lineHeight: 1.15,
    margin: "0 0 12px",
  },
  ruleWrap: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    justifyContent: "center",
    marginBottom: "3rem",
  },
  ruleLine: {
    width: 48,
    height: 0.5,
    background: "rgba(0,0,0,0.15)",
  },
  ruleDiamond: {
    width: 6,
    height: 6,
    background: "#c9901a",
    transform: "rotate(45deg)",
    flexShrink: 0,
  },

  // BSP
  bspBlock: {
    border: "0.5px solid rgba(0,0,0,0.1)",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: "2.5rem",
    display: "grid",
    gridTemplateColumns: "180px 1fr",
  },
  bspLabelCell: {
    background: "#0d2f24",
    padding: "1.8rem 1.4rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: 4,
  },
  bspLabelEyebrow: {
    fontSize: 9,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "rgba(245,212,131,0.55)",
    marginBottom: 2,
  },
  bspLabelText: {
    fontSize: 13,
    fontWeight: 500,
    color: "#f5d483",
    lineHeight: 1.35,
  },
  bspPriceCell: {
    padding: "1.6rem 2rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: 10,
    background: "#f9f8f5",
  },
  bspPriceMain: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "1.9rem",
    fontWeight: 500,
    color: "#9ca3af",
    textDecoration: "line-through",
    textDecorationColor: "rgba(0,0,0,0.2)",
  },
  bspPriceOfferRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },
  bspPriceOffer: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "2rem",
    fontWeight: 600,
    color: "#b87c14",
  },
  bspBadge: {
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.06em",
    color: "#7a5010",
    background: "rgba(201,144,26,0.12)",
    border: "0.5px solid rgba(201,144,26,0.35)",
    borderRadius: 999,
    padding: "3px 10px",
  },
  bspEffective: {
    fontSize: 11,
    color: "#9ca3af",
    fontStyle: "italic",
  },

  // Section title
  sectionTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "1.5rem",
    fontWeight: 500,
    color: "#1c1c1c",
    margin: "0 0 1rem",
  },

  // Charges
  chargesTable: {
    border: "0.5px solid rgba(0,0,0,0.08)",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: "2.5rem",
  },
  chargeRow: {
    display: "grid",
    gridTemplateColumns: "200px 1fr",
    padding: "1rem 1.4rem",
    alignItems: "center",
  },
  chargeLabel: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#6b7280",
  },
  chargeValue: {
    fontSize: 14,
    color: "#1c1c1c",
  },

  // Plans
  plansHeading: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "1.8rem",
    fontWeight: 500,
    textAlign: "center",
    color: "#1c1c1c",
    margin: "0 0 1.6rem",
  },
  plansGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1.2rem",
    marginBottom: "2.5rem",
  },
  planCard: {
    background: "#0d2f24",
    borderRadius: 12,
    overflow: "hidden",
  },
  planCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.9rem 1.4rem",
    borderBottom: "0.5px solid rgba(255,255,255,0.08)",
  },
  planCardTitle: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#f5d483",
  },
  planCardPill: {
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.06em",
    color: "#7a5010",
    background: "rgba(245,212,131,0.15)",
    border: "0.5px solid rgba(245,212,131,0.3)",
    borderRadius: 999,
    padding: "2px 10px",
  },
  planCardBody: {
    padding: "1.4rem",
  },
  planBookingRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: "1rem",
    marginBottom: "1rem",
    borderBottom: "0.5px solid rgba(255,255,255,0.08)",
  },
  planBookingLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.45)",
  },
  planBookingValue: {
    fontSize: 13,
    fontWeight: 500,
    color: "#f5d483",
  },
  installmentsLabel: {
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "rgba(201,144,26,0.75)",
    marginBottom: "0.7rem",
  },
  planRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.55rem 0",
  },
  planRowPeriod: {
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
  },
  planRowPct: {
    fontSize: 13,
    fontWeight: 500,
    color: "rgba(255,255,255,0.85)",
  },
  planNote: {
    marginTop: "1.2rem",
    padding: "1rem",
    background: "rgba(201,144,26,0.07)",
    border: "0.5px solid rgba(201,144,26,0.2)",
    borderRadius: 8,
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
    lineHeight: 1.7,
  },

  // Footer
  footerStrip: {
    background: "#f9f8f5",
    border: "0.5px solid rgba(0,0,0,0.08)",
    borderRadius: 12,
    padding: "1.6rem 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
    flexWrap: "wrap",
  },
  footerStripTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: "#1c1c1c",
    marginBottom: 4,
  },
  footerStripSub: {
    fontSize: 12,
    color: "#6b7280",
  },
  refundBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "rgba(15,110,86,0.08)",
    border: "0.5px solid rgba(15,110,86,0.25)",
    borderRadius: 999,
    padding: "5px 14px",
    fontSize: 11,
    fontWeight: 500,
    color: "#0f6e56",
    flexShrink: 0,
  },
  refundDot: {
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: "#0f6e56",
    flexShrink: 0,
  },
};