import { Link } from "react-router-dom";
import InkBackground from "../components/InkBackground.jsx";
import Reveal from "../components/Reveal.jsx";
import Counter from "../components/Counter.jsx";
import Placeholder from "../components/Placeholder.jsx";

const stats = [
  { to: 10, prefix: "$", suffix: "M+", label: "Annual Revenue" },
  { to: 2022, label: "Year Founded" },
  { to: 4, suffix: "+", label: "Years of Innovation" },
  { to: 4, suffix: "-Day", label: "Avg. Delivery" },
];

const values = [
  { t: "Quality First", d: "Zero-compromise formulations, validated batch after batch.", i: "◆" },
  { t: "Reliability", d: "Industry-leading 4-day average delivery, dependably.", i: "⟳" },
  { t: "Innovation", d: "New, refined ink formulations on a weekly cadence.", i: "✦" },
  { t: "Sustainability", d: "Eco-friendly, water-based & bio-based variants.", i: "♺", eco: true },
];

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <InkBackground />
        <div className="molecular" />
        <Placeholder
          dim="1920×1080 · HERO VIDEO"
          label="Hero Video Background"
          desc="Macro B-roll: high-gloss offset presses at peak speed, flexo inks mixed in automated stainless vats, packaging film off the cylinder press."
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 0,
            border: "none",
            opacity: 0.16,
            zIndex: 0,
          }}
        />
        <div className="container hero__inner">
          <Reveal>
            <span className="badge">Precision in Every Drop</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="h-display hero__title">
              We Don't Just Manufacture Ink—
              <span className="text-grad"> We Engineer Confidence into Every Print.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead hero__sub">
              Premium Indian manufacturer of triple ISO-certified offset, flexo,
              gravure, and specialty industrial inks powering global supply chains.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero__cta">
              <Link to="/contact" className="btn btn-primary">Request a Custom Sample</Link>
              <Link to="/products" className="btn btn-ghost">Explore Product Catalog</Link>
            </div>
          </Reveal>
        </div>
        <div className="hero__scrollcue" aria-hidden="true">
          <span /> Scroll
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="stats">
        <div className="container">
          <div className="stats__bar grid cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="stats__item">
                <div className="stats__num">
                  <Counter to={s.to} prefix={s.prefix || ""} suffix={s.suffix || ""} />
                </div>
                <div className="stats__label">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- VALUE MATRIX ---------------- */}
      <section className="section-pad tint">
        <div className="molecular" style={{ opacity: 0.6 }} />
        <div className="container" style={{ position: "relative" }}>
          <Reveal className="center">
            <span className="eyebrow">Why Shyam Chemical & Polymers</span>
            <h2 className="h-section">Built on four uncompromising principles</h2>
          </Reveal>
          <div className="grid cols-4 mt-4 valuegrid">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 90}>
                <div className={`value-card ${v.eco ? "value-card--eco" : ""}`}>
                  <span className="value-card__icon">{v.i}</span>
                  <h3>{v.t}</h3>
                  <p>{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CERT BANNER ---------------- */}
      <section className="section-pad dark-band certband">
        <InkBackground />
        <div className="container center" style={{ position: "relative" }}>
          <Reveal>
            <span className="eyebrow" style={{ color: "#9fc6ff" }}>The Quick-Glance Advantage</span>
            <h2 className="h-section">Certified for the world's most demanding markets</h2>
          </Reveal>
          <div className="certrow mt-4">
            {[
              ["ISO 9001", "Quality Management"],
              ["ISO 14001", "Environmental"],
              ["ISO 27001", "Information Security"],
            ].map(([c, d], i) => (
              <Reveal key={c} delay={i * 90}>
                <div className="cert-chip">
                  <div className="cert-chip__seal">◉</div>
                  <strong>{c}</strong>
                  <span>{d}</span>
                </div>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <div className="cert-chip cert-chip--shield">
                <div className="cert-chip__seal">🛡</div>
                <strong>REACH</strong>
                <span>EU Market Ready</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- CTA STRIP ---------------- */}
      <section className="section-pad">
        <div className="container">
          <div className="ctastrip glass">
            <div className="molecular" style={{ opacity: 0.5 }} />
            <div className="ctastrip__inner">
              <div>
                <h2 className="h-section">Ready to match your exact print spec?</h2>
                <p className="lead">
                  Tell us your substrate and volume — we'll engineer a sample batch
                  and ship it fast.
                </p>
              </div>
              <Link to="/contact" className="btn btn-primary">Start a Sample Request</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
