import { useEffect, useState } from "react";

export default function ScrollRail() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      setPct(Math.min(1, Math.max(0, scrolled)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="scroll-rail" aria-hidden="true">
      <div className="scroll-rail__track" />
      <div className="scroll-rail__fill" style={{ height: `${pct * 100}%` }} />
      <div
        className="scroll-rail__drop"
        style={{ top: `calc(${pct * 100}% - 7px)`, opacity: pct > 0.02 ? 1 : 0 }}
      />
    </div>
  );
}
