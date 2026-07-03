import { useEffect } from "react";

export default function Modal({ open, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__card glass">
        <button className="modal__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        {title && <h3 className="modal__title">{title}</h3>}
        {subtitle && <p className="modal__sub">{subtitle}</p>}
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
