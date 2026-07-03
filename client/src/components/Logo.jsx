export default function Logo({ size = 44, light = false, withText = true }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <img
        src="/logo.png"
        alt="Shyam Chemical & Polymers"
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          borderRadius: 8,
          background: light ? "rgba(255,255,255,0.92)" : "transparent",
          padding: light ? 4 : 0,
          flexShrink: 0,
        }}
      />
      {withText && (
        <span style={{ lineHeight: 1.05 }}>
          <span
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 800,
              fontSize: size * 0.42,
              letterSpacing: "0.01em",
              color: light ? "#fff" : "#0a2c63",
              display: "block",
            }}
          >
            Shyam Chemical
          </span>
          <span
            style={{
              display: "block",
              fontFamily: "Sora, sans-serif",
              fontWeight: 700,
              fontSize: size * 0.27,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: light ? "rgba(255,255,255,0.75)" : "#1e5fbf",
              marginTop: 3,
            }}
          >
            &amp; Polymers
          </span>
        </span>
      )}
    </span>
  );
}
