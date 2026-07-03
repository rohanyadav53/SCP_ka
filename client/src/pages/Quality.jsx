import Reveal from "../components/Reveal.jsx";
import Placeholder from "../components/Placeholder.jsx";

const certs = [
  { c: "ISO 9001:2015", d: "Process discipline & batch consistency — every drum repeatable.", color: "#1e5fbf" },
  { c: "ISO 14001:2015", d: "Governs eco-impact, waste mitigation, and reduced VOC emissions.", color: "#2bb673" },
  { c: "ISO 27001:2022", d: "Strict information-security protocols safeguarding proprietary client formulations & IP.", color: "#0f3d8a" },
  { c: "REACH Compliance", d: "Chemical-safety frameworks opening doors to European & EU-aligned global markets.", color: "#2f80ed" },
];

export default function Quality() {
  return (
    <>
      <section className="pagehead">
        <div className="molecular" />
        <div className="container">
          <Reveal>
            <span className="eyebrow">Quality Control &amp; R&amp;D</span>
            <h1 className="h-display">The competitive moat is in the chemistry.</h1>
            <p className="lead mt-2">
              A weekly formulation cycle, four governing frameworks, and a lab
              that treats color density as a measurable promise.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Weekly cadence callout */}
      <section className="section-pad tint">
        <div className="container">
          <div className="cadence">
            <Reveal className="cadence__text">
              <span className="eyebrow">The Weekly Cadence</span>
              <h2 className="h-section">We innovate weekly. The industry moves quarterly.</h2>
              <p className="lead">
                While most manufacturers refresh formulations every quarter,
                Our R&amp;D ships refined and new ink formulations every
                single week — a 13× faster response to substrate, regulatory, and
                color demands.
              </p>
            </Reveal>
            <Reveal delay={120} className="cadence__viz">
              <div className="cadence__row">
                <span className="cadence__label">Shyam C&P</span>
                <div className="cadence__bar">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className="tick on" style={{ animationDelay: `${i * 60}ms` }} />
                  ))}
                </div>
                <span className="cadence__meta">Weekly</span>
              </div>
              <div className="cadence__row">
                <span className="cadence__label">Industry</span>
                <div className="cadence__bar">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className={`tick ${i % 4 === 0 ? "on dim" : ""}`} />
                  ))}
                </div>
                <span className="cadence__meta">Quarterly</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cert framework */}
      <section className="section-pad">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow">The Tech Framework</span>
            <h2 className="h-section">What each certification actually protects</h2>
          </Reveal>
          <div className="grid cols-2 mt-4">
            {certs.map((x, i) => (
              <Reveal key={x.c} delay={i * 80}>
                <div className="card certcard">
                  <span className="certcard__bar" style={{ background: x.color }} />
                  <h3>{x.c}</h3>
                  <p>{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lab visuals */}
      <section className="section-pad tint">
        <div className="container grid cols-2" style={{ alignItems: "center" }}>
          <Reveal>
            <Placeholder
              dim="600×600 · R&D LAB"
              label="R&D Testing Lab"
              desc="Chemical engineer in certified PPE using a spectrophotometer / digital viscometer to evaluate custom blue ink density."
              ratio="1/1"
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Inside the lab</span>
            <h2 className="h-section">Measured, not estimated.</h2>
            <p className="lead">
              Every batch is profiled for density, viscosity, adhesion, and cure.
              Proprietary client recipes are vaulted under ISO 27001 controls — your
              formula stays yours.
            </p>
            <Placeholder
              dim="800×600 · PLANT FLOOR"
              label="Automated Plant Floor"
              desc="Wide, clean shot of the F-612 Manda facility — advanced automated dispersion & mixing machinery, no human clutter."
              ratio="4/3"
              style={{ marginTop: 18 }}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
