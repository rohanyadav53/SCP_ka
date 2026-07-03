import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import Placeholder from "../components/Placeholder.jsx";
import Modal from "../components/Modal.jsx";
import LeadForm from "../components/LeadForm.jsx";

const PRODUCTS = [
  {
    key: "offset",
    name: "Offset Printing Inks",
    copy: "High-gloss, vibrant, dimensionally stable inks engineered for commercial offset presses. Ideal for high-volume packaging, publications, and promotional print.",
    ph: ["600×450", "High-end catalog magazines & premium rigid cartons stacked cleanly."],
    tags: ["High-gloss", "Dimensionally stable"],
  },
  {
    key: "flexo",
    name: "Flexographic Printing Inks",
    copy: "Fast-drying, flexible inks formulated for film, foil, and corrugated substrates. Preferred by flexible packaging manufacturers demanding sharp registration.",
    ph: ["600×450", "Roll of printed flexible polymer food-pouch film."],
    tags: ["Fast-drying", "Sharp registration"],
  },
  {
    key: "gravure",
    name: "Gravure Printing Inks",
    copy: "Ultra-fine, consistent inks designed for long-run gravure cylinders. Delivers exceptional color depth across plastic films, metalized substrates, and laminates.",
    ph: ["600×450", "Close-up of engraved metallic gravure cylinders running laminates."],
    tags: ["Ultra-fine", "Deep color"],
  },
  {
    key: "digital",
    name: "Solvent-Based Digital Inks",
    copy: "Precision-engineered digital inks offering superior adhesion, UV resistance, and vibrant color on non-porous substrates for wide-format industrial printing.",
    ph: ["600×450", "Wide-format industrial digital inkjet printer outputting vinyl banners."],
    tags: ["UV resistant", "Wide-format"],
  },
  {
    key: "specialty",
    name: "Specialty & Industrial Inks",
    copy: "Custom formulations for labeling, textiles, industrial marking, and coding. Includes REACH-compliant formulations and eco-friendly water-based variants tailored to client briefs.",
    ph: ["600×450", "Matrix of medicine bottles with high-precision barcode tracking codes."],
    tags: ["REACH-compliant", "Water-based"],
    eco: true,
  },
];

export default function Products() {
  const [active, setActive] = useState(PRODUCTS[0].key);
  const [modalInk, setModalInk] = useState(null);
  const cur = PRODUCTS.find((p) => p.key === active);

  return (
    <>
      <section className="pagehead">
        <div className="molecular" />
        <div className="container">
          <Reveal>
            <span className="eyebrow">Product Portfolio</span>
            <h1 className="h-display">A complete ink system for every press.</h1>
            <p className="lead mt-2">
              Five engineered families, each tuned for a substrate, a press, and a
              performance promise. Custom briefs welcome.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad tint">
        <div className="container">
          <div className="tabs">
            {PRODUCTS.map((p) => (
              <button
                key={p.key}
                className={`tab ${active === p.key ? "active" : ""}`}
                onClick={() => setActive(p.key)}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="product-panel glass mt-4" key={cur.key}>
            <div className="product-panel__media">
              <Placeholder dim={cur.ph[0]} label={`${cur.name} visual`} desc={cur.ph[1]} ratio="4/3" />
            </div>
            <div className="product-panel__body">
              <div className="product-panel__tags">
                {cur.eco && <span className="badge eco">Eco-friendly</span>}
                {cur.tags.map((t) => <span key={t} className="badge">{t}</span>)}
              </div>
              <h2 className="h-section">{cur.name}</h2>
              <p className="lead">{cur.copy}</p>
              <button
                className="btn btn-primary mt-2"
                onClick={() => setModalInk(cur.name)}
              >
                Request this ink →
              </button>
            </div>
          </div>

          {/* full catalog grid */}
          <div className="grid cols-3 mt-4">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.key} delay={i * 70}>
                <div
                  className="card prod-card"
                  onClick={() => {
                    setActive(p.key);
                    window.scrollTo({ top: 260, behavior: "smooth" });
                  }}
                >
                  <Placeholder dim={p.ph[0]} label={p.name} desc={p.ph[1]} ratio="16/10" />
                  <div className="prod-card__body">
                    <h3>{p.name}</h3>
                    <p>{p.copy.slice(0, 96)}…</p>
                    <div className="prod-card__actions">
                      <span className="prod-card__more">View details →</span>
                      <button
                        className="btn btn-ghost prod-card__req"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalInk(p.name);
                        }}
                      >
                        Request this ink
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Modal
        open={!!modalInk}
        onClose={() => setModalInk(null)}
        title="Request a Custom Sample"
        subtitle={modalInk ? `${modalInk} — tell us your spec and we'll engineer a match.` : ""}
      >
        <LeadForm compact source="product-modal" defaultInk={modalInk || ""} />
      </Modal>
    </>
  );
}
