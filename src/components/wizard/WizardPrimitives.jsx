// ── Shared input style ───────────────────────────────────────────────────────
export const iStyle = {
  width: "100%", padding: "9px 12px",
  border: "1.5px solid #e2e8f0", borderRadius: 8,
  fontSize: 13, outline: "none", fontFamily: "inherit",
  background: "white", color: "#0f172a",
  transition: "border-color .15s, box-shadow .15s",
  boxSizing: "border-box", lineHeight: "1.5",
};

const focus = { borderColor: "#4f46e5", boxShadow: "0 0 0 3px rgba(79,70,229,.1)" };
const blur  = { borderColor: "#e2e8f0", boxShadow: "none" };

// ── Field Input ──────────────────────────────────────────────────────────────
export const FIn = ({ label, value, onChange, placeholder, type = "text", half }) => (
  <div style={{ marginBottom: 14, flex: half ? "1 1 46%" : "1 1 100%", minWidth: 0 }}>
    {label && (
      <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {label}
      </label>
    )}
    <input
      type={type} value={value || ""} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} style={iStyle}
      onFocus={e => Object.assign(e.target.style, focus)}
      onBlur={e => Object.assign(e.target.style, blur)}
    />
  </div>
);

// ── Field Textarea ───────────────────────────────────────────────────────────
export const FTa = ({ label, value, onChange, placeholder, rows = 3 }) => (
  <div style={{ marginBottom: 14 }}>
    {label && (
      <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {label}
      </label>
    )}
    <textarea
      value={value || ""} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} rows={rows}
      style={{ ...iStyle, resize: "vertical", lineHeight: 1.6 }}
      onFocus={e => Object.assign(e.target.style, { ...focus, resize: "vertical", lineHeight: 1.6 })}
      onBlur={e => Object.assign(e.target.style, { ...blur, resize: "vertical", lineHeight: 1.6 })}
    />
  </div>
);

// ── Skill Chip ───────────────────────────────────────────────────────────────
export const Chip = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "4px 11px", fontSize: 11, fontWeight: 600, borderRadius: 20,
      cursor: "pointer", border: `1.5px solid ${active ? "#4f46e5" : "#c7d2fe"}`,
      background: active ? "#4f46e5" : "#f5f3ff", color: active ? "white" : "#4f46e5",
      transition: "all .15s",
    }}
    onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "#ede9fe"; e.currentTarget.style.borderColor = "#4f46e5"; } }}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "#f5f3ff"; e.currentTarget.style.borderColor = "#c7d2fe"; } }}
  >
    {active ? "✓ " : "+ "}{label}
  </button>
);

// ── Section Heading ──────────────────────────────────────────────────────────
export const SectionHead = ({ title, subtitle }) => (
  <div style={{ marginBottom: 24 }}>
    <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", margin: 0, letterSpacing: "-0.02em" }}>{title}</h2>
    {subtitle && <p style={{ fontSize: 13, color: "#64748b", marginTop: 5, lineHeight: 1.5 }}>{subtitle}</p>}
  </div>
);

// ── Suggestion Box ───────────────────────────────────────────────────────────
export const SuggestionBox = ({ title, items, onPick }) => {
  if (!items?.length) return null;
  return (
    <div style={{ background: "#f0f9ff", border: "1.5px solid #bae6fd", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#0284c7", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        💡 {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {items.map((item, i) => (
          <button
            key={i} onClick={() => onPick(item)}
            style={{
              textAlign: "left", padding: "7px 10px", background: "white",
              border: "1.5px solid #e0f2fe", borderRadius: 7,
              fontSize: 12, color: "#334155", cursor: "pointer", lineHeight: 1.5,
              transition: "border-color .15s, background .15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#0284c7"; e.currentTarget.style.background = "#f0f9ff"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e0f2fe"; e.currentTarget.style.background = "white"; }}
          >
            {typeof item === "object"
              ? <><strong style={{ color: "#0f172a" }}>{item.title}</strong> — {item.description || item.desc}</>
              : item}
          </button>
        ))}
      </div>
    </div>
  );
};
