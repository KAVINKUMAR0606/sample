// Creative template — standalone header (kept for backward compat, not used in new layout)
export default function Header({ personal: p, accent, fontSize, letterSpacing, align }) {
  const justify = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";
  return (
    <div style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 10, marginBottom: 16 }}>
      {p.name && (
        <div style={{ fontSize: 22, fontWeight: 900, color: "#1e1e2e", textAlign: align, letterSpacing }}>
          {p.name}
        </div>
      )}
      {p.title && (
        <div style={{ fontSize: fontSize, color: accent, fontWeight: 600, textAlign: align, marginTop: 3 }}>
          {p.title}
        </div>
      )}
      {p.portfolio && (
        <div style={{ fontSize: fontSize - 1, color: "#6b7280", textAlign: align, marginTop: 3, display: "flex", alignItems: "center", gap: 5, justifyContent: justify }}>
          <span style={{ opacity: 0.6 }}>⬡</span> {p.portfolio}
        </div>
      )}
    </div>
  );
}
