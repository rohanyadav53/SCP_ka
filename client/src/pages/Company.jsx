import { useState } from "react";
import Reveal from "../components/Reveal.jsx";

const milestones = [
  ["Feb 2022", "Shyam Chemical & Polymers founded; operations launched."],
  ["2022–23", "Fully operational automated plant built in Manda Industrial Area, Jaipur."],
  ["2023–24", "Achieved the rare triple ISO certification milestone."],
  ["2024", "First successful international export established — to South Africa."],
  ["2026", "Scaling revenue to the $10M–$25M annual range."],
];

const expansion = [
  ["Unit 2 — Rajasthan", "A second factory in Rajasthan to multiply production capacity for growing domestic and export demand."],
  ["Western Port Factory", "Port-proximate installation on India's west coast to optimize export logistics and shorten lead times."],
  ["Export House Status", "Formal Export House recognition, expanding across the Middle East, Southeast Asia, and deeper into Africa."],
];

export default function Company() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <section className="pagehead">
        <div className="molecular" />
        <div className="container">
          <Reveal>
            <span className="eyebrow">Company Story</span>
            <h1 className="h-display">From a Jaipur startup to a global ink supplier.</h1>
            <p className="lead mt-2">
              Founded in 2022, Shyam Chemical & Polymers scaled from first formulation to triple ISO
              certification and international export in under three years.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad tint">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow">Milestone Timeline</span>
            <h2 className="h-section">The road so far</h2>
          </Reveal>
          <div className="timeline mt-4">
            <span className="timeline__spine" />
            {milestones.map(([y, t], i) => (
              <Reveal key={y} delay={i * 80} className={`tl-node ${i % 2 ? "right" : "left"}`}>
                <div className="tl-card card">
                  <span className="tl-year">{y}</span>
                  <p>{t}</p>
                </div>
                <span className="tl-dot" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Future accordion */}
      <section className="section-pad">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow">Strategic Roadmap · 2026–2029</span>
            <h2 className="h-section">Where we're headed next</h2>
          </Reveal>
          <div className="accordion mt-4">
            {expansion.map(([t, d], i) => (
              <div key={t} className={`acc-item ${open === i ? "open" : ""}`}>
                <button className="acc-head" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{t}</span>
                  <span className="acc-ico">{open === i ? "–" : "+"}</span>
                </button>
                <div className="acc-body">
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
