export default function Placeholder({ dim, label, desc, style = {}, ratio }) {
  return (
    <div
      className="ph"
      style={{ aspectRatio: ratio || "auto", ...style }}
      role="img"
      aria-label={label}
    >
      {dim && <span className="ph__dim">{dim}</span>}
      <div>
        <div className="ph__label">{label}</div>
        {desc && <div className="ph__desc">{desc}</div>}
      </div>
    </div>
  );
}
