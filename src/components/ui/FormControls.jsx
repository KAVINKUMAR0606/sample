export const inputStyle = {
  width: "100%",
  padding: "9px 12px",
  border: "1.5px solid #e2e8f0",
  borderRadius: 8,
  fontSize: 13,
  color: "#0f172a",
  boxSizing: "border-box",
  outline: "none",
  fontFamily: "inherit",
  background: "white",
  transition: "border-color .15s, box-shadow .15s",
  lineHeight: "1.5",
};

const focusStyle = { borderColor: "#4f46e5", boxShadow: "0 0 0 3px rgba(79,70,229,.1)" };
const blurStyle  = { borderColor: "#e2e8f0", boxShadow: "none" };

const Label = ({ children }) => (
  <label style={{
    display: "block",
    fontSize: 11,
    fontWeight: 600,
    color: "#475569",
    marginBottom: 5,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  }}>
    {children}
  </label>
);

export function FInput({ label, value, onChange, placeholder, type = "text", half }) {
  return (
    <div style={{ marginBottom: 14, flex: half ? "1 1 46%" : "1 1 100%", minWidth: 0 }}>
      {label && <Label>{label}</Label>}
      <input
        type={type}
        value={value ?? ""}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={inputStyle}
        onFocus={e => Object.assign(e.target.style, focusStyle)}
        onBlur={e => Object.assign(e.target.style, blurStyle)}
      />
    </div>
  );
}

export function FTextarea({ label, value, onChange, placeholder, rows = 3, onImprove, improving }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
          <Label>{label}</Label>
          {onImprove && (
            <button
              onClick={onImprove}
              disabled={improving || !value?.trim()}
              style={{
                display: "flex", alignItems: "center", gap: 4,
                padding: "2px 9px", borderRadius: 6, border: "1px solid #c7d2fe",
                background: improving ? "#ede9fe" : "#f5f3ff",
                color: improving ? "#7c3aed" : "#4f46e5",
                fontSize: 11, fontWeight: 700, cursor: improving ? "wait" : "pointer",
                transition: "all .15s", whiteSpace: "nowrap", flexShrink: 0,
                opacity: !value?.trim() ? 0.4 : 1,
              }}
              onMouseEnter={e => { if (!improving && value?.trim()) e.currentTarget.style.background = "#ede9fe"; }}
              onMouseLeave={e => { e.currentTarget.style.background = improving ? "#ede9fe" : "#f5f3ff"; }}
            >
              {improving ? "…" : "✦"} {improving ? "Improving" : "Improve"}
            </button>
          )}
        </div>
      )}
      <textarea
        value={value ?? ""}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
        onFocus={e => Object.assign(e.target.style, { ...focusStyle, resize: "vertical" })}
        onBlur={e => Object.assign(e.target.style, { ...blurStyle, resize: "vertical" })}
      />
    </div>
  );
}

export function SecTitle({ children }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 14,
      marginTop: 4,
      paddingBottom: 10,
      borderBottom: "1.5px solid #f1f5f9",
    }}>
      <div style={{ width: 3, height: 16, borderRadius: 2, background: "#4f46e5", flexShrink: 0 }} />
      <span style={{ fontSize: 11, fontWeight: 700, color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.06em" }}>
        {children}
      </span>
    </div>
  );
}

export function ItemCard({ children, onRemove, showRemove, index }) {
  return (
    <div style={{
      background: "#f8fafc",
      borderRadius: 10,
      marginBottom: 12,
      border: "1.5px solid #e2e8f0",
      overflow: "hidden",
    }}>
      {/* Card header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 14px",
        borderBottom: "1px solid #f1f5f9",
        background: "white",
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          #{index + 1}
        </span>
        {showRemove && (
          <button
            onClick={onRemove}
            style={{
              width: 20, height: 20, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, border: "none", cursor: "pointer",
              background: "#fee2e2", color: "#dc2626",
              transition: "background .15s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#fecaca"}
            onMouseLeave={e => e.currentTarget.style.background = "#fee2e2"}
          >
            ×
          </button>
        )}
      </div>
      {/* Card body */}
      <div style={{ padding: "14px 14px 2px" }}>
        {children}
      </div>
    </div>
  );
}

export function AddBtn({ onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "10px 16px",
        borderRadius: 8,
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        background: "#f8fafc",
        color: "#4f46e5",
        border: "1.5px dashed #c7d2fe",
        transition: "all .15s",
        marginTop: 2,
      }}
      onMouseEnter={e => { e.currentTarget.style.background = "#ede9fe"; e.currentTarget.style.borderColor = "#4f46e5"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#c7d2fe"; }}
    >
      + {label}
    </button>
  );
}

export function Bar({ value, max, color }) {
  const pct = Math.round((value / max) * 100);
  const c = color || (pct >= 75 ? "#10b981" : pct >= 40 ? "#f59e0b" : "#ef4444");
  return (
    <div style={{ height: 5, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: c, borderRadius: 4, transition: "width .6s ease" }} />
    </div>
  );
}
