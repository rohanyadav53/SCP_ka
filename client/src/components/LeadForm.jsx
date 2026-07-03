import { useState } from "react";
import { submitLead } from "../lib/api.js";

const INDUSTRIES = ["FMCG", "Pharma", "Commercial Print", "Label", "Textile", "Other"];
const INK_CATEGORIES = [
  "Offset Printing Inks",
  "Flexographic Printing Inks",
  "Gravure Printing Inks",
  "Solvent-Based Digital Inks",
  "Specialty & Industrial Inks",
  "Not sure / Need guidance",
];

const empty = {
  name: "",
  company: "",
  email: "",
  phone: "",
  industry: "",
  inkCategory: "",
  message: "",
  requestMsds: false,
};

export default function LeadForm({ compact = false, source = "contact-page", defaultInk = "" }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ ...empty, inkCategory: defaultInk });
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
  };

  const step1Valid =
    form.name.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: "loading", msg: "" });
    try {
      await submitLead({ ...form, source });
      setStatus({
        state: "success",
        msg: "Thank you! Our team will reach out within 1 business day.",
      });
      setForm({ ...empty, inkCategory: defaultInk });
      setStep(1);
    } catch (err) {
      setStatus({ state: "error", msg: err.message || "Something went wrong." });
    }
  }

  if (status.state === "success") {
    return (
      <div className="leadform leadform--done">
        <div className="leadform__check">✓</div>
        <h3>Request received</h3>
        <p>{status.msg}</p>
        <button
          className="btn btn-ghost"
          onClick={() => setStatus({ state: "idle", msg: "" })}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form className="leadform" onSubmit={onSubmit} noValidate>
      <div className="leadform__steps">
        <span className={step >= 1 ? "on" : ""}>1 · Your details</span>
        <span className={step >= 2 ? "on" : ""}>2 · Requirement</span>
      </div>

      {step === 1 && (
        <div className="leadform__grid">
          <label className="field">
            <span>Full Name *</span>
            <input value={form.name} onChange={set("name")} placeholder="Jane Procurement" required />
          </label>
          <label className="field">
            <span>Company Name</span>
            <input value={form.company} onChange={set("company")} placeholder="Acme Packaging Ltd." />
          </label>
          <label className="field">
            <span>Work Email *</span>
            <input type="email" value={form.email} onChange={set("email")} placeholder="jane@acme.com" required />
          </label>
          <label className="field">
            <span>Phone</span>
            <input value={form.phone} onChange={set("phone")} placeholder="+91 ..." />
          </label>
          <div className="leadform__actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={!step1Valid}
              onClick={() => setStep(2)}
            >
              Continue →
            </button>
            {!step1Valid && <small className="hint">Name &amp; a valid email are required.</small>}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="leadform__grid">
          <label className="field">
            <span>Industry Segment</span>
            <select value={form.industry} onChange={set("industry")}>
              <option value="">Select…</option>
              {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Preferred Ink Category</span>
            <select value={form.inkCategory} onChange={set("inkCategory")}>
              <option value="">Select…</option>
              {INK_CATEGORIES.map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
          <label className="field field--full">
            <span>Message / Specifications</span>
            <textarea
              rows={compact ? 2 : 3}
              value={form.message}
              onChange={set("message")}
              placeholder="Substrate, volume, color targets, timelines…"
            />
          </label>
          <label className="checkbox field--full">
            <input type="checkbox" checked={form.requestMsds} onChange={set("requestMsds")} />
            <span>Send me the Material Safety Data Sheet (MSDS) / Technical Datasheet</span>
          </label>

          {status.state === "error" && <p className="leadform__err">{status.msg}</p>}

          <div className="leadform__actions leadform__actions--split">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
              ← Back
            </button>
            <button type="submit" className="btn btn-primary" disabled={status.state === "loading"}>
              {status.state === "loading" ? "Sending…" : "Request Custom Sample"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
