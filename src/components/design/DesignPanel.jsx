  import { useCallback, useRef, useState } from "react";
  import { FONTS, COLOR_PRESETS, FONT_SIZES, LINE_HEIGHTS, LETTER_SPACINGS, BORDER_STYLES, DIVIDER_STYLES, BG_STYLES } from "../../constants/design";

  /* ── Shared label ─────────────────────────────────────────────────────────── */
  const SLabel = ({ children }) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: "#475569", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
      {children}
    </div>
  );

  /* ── Toggle button ────────────────────────────────────────────────────────── */
  function Btn({ active, onClick, children, style = {}, accent }) {
    return (
      <button
        onClick={onClick}
        style={{
          padding: "6px 11px",
          borderRadius: 6,
          border: `1.5px solid ${active ? accent : "#e2e8f0"}`,
          background: active ? `${accent}12` : "white",
          cursor: "pointer",
          fontSize: 11,
          fontWeight: active ? 700 : 500,
          color: active ? accent : "#475569",
          transition: "all .15s",
          ...style,
        }}
        onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor = "#cbd5e1"; }}
        onMouseLeave={e => { if (!active) e.currentTarget.style.borderColor = "#e2e8f0"; }}
      >
        {children}
      </button>
    );
  }

  /* ── Section wrapper ──────────────────────────────────────────────────────── */
  const Section = ({ label, children }) => (
    <div style={{ paddingBottom: 18, borderBottom: "1px solid #f1f5f9" }}>
      <SLabel>{label}</SLabel>
      {children}
    </div>
  );

  export default function DesignPanel({ design, setDesign }) {
    const fileRef = useRef();
    const [fontSearch, setFontSearch] = useState("");

    const update = useCallback((key, val) => setDesign(prev => ({ ...prev, [key]: val })), [setDesign]);
    const filteredFonts = FONTS.filter(f => f.label.toLowerCase().includes(fontSearch.toLowerCase()));
    const A = design.accent;

    const handlePhoto = useCallback((e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => update("photo", ev.target.result);
      reader.readAsDataURL(file);
    }, [update]);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

        {/* Font Family */}
        <Section label="Font Family">
          <input
            type="text"
            placeholder="Search fonts…"
            value={fontSearch}
            onChange={e => setFontSearch(e.target.value)}
            style={{
              width: "100%", padding: "7px 10px", border: "1.5px solid #e2e8f0",
              borderRadius: 7, fontSize: 12, marginBottom: 8, outline: "none",
              boxSizing: "border-box",
            }}
            onFocus={e => e.target.style.borderColor = A}
            onBlur={e => e.target.style.borderColor = "#e2e8f0"}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 3, maxHeight: 180, overflowY: "auto" }}>
            {filteredFonts.map(f => (
              <button
                key={f.value}
                onClick={() => update("font", f.value)}
                style={{
                  padding: "8px 12px", borderRadius: 7,
                  border: `1.5px solid ${design.font === f.value ? A : "#e2e8f0"}`,
                  background: design.font === f.value ? `${A}10` : "white",
                  cursor: "pointer", textAlign: "left", fontFamily: f.value,
                  fontSize: 13, color: design.font === f.value ? A : "#334155",
                  fontWeight: design.font === f.value ? 700 : 400,
                  transition: "all .15s",
                }}
              >
                {f.label}
                <span style={{ fontSize: 10, color: "#94a3b8", marginLeft: 6 }}>— {f.category}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Theme Color */}
        <Section label="Theme Color">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            {COLOR_PRESETS.map(c => (
              <button
                key={c.value}
                onClick={() => update("accent", c.value)}
                title={c.label}
                style={{
                  width: 26, height: 26, borderRadius: "50%", background: c.value,
                  border: A === c.value ? `3px solid #0f172a` : "2px solid transparent",
                  cursor: "pointer", flexShrink: 0, transition: "transform .15s",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.15)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <input type="color" value={A} onChange={e => update("accent", e.target.value)}
              style={{ width: 32, height: 32, border: "none", borderRadius: 6, cursor: "pointer", padding: 0 }} />
            <span style={{ fontSize: 11, color: "#64748b" }}>Custom</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: A }}>{A}</span>
          </div>

          <SLabel>Accent Color (Secondary)</SLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="color" value={design.accentSecondary || "#7c3aed"} onChange={e => update("accentSecondary", e.target.value)}
              style={{ width: 32, height: 32, border: "none", borderRadius: 6, cursor: "pointer", padding: 0 }} />
            <span style={{ fontSize: 11, color: "#64748b" }}>Gradients</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: design.accentSecondary || "#7c3aed" }}>{design.accentSecondary || "#7c3aed"}</span>
          </div>
        </Section>

        {/* Font Size */}
        <Section label="Base Font Size">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {FONT_SIZES.map(size => <Btn key={size} accent={A} active={design.fontSize === size} onClick={() => update("fontSize", size)}>{size}px</Btn>)}
          </div>
        </Section>

        {/* Line Height */}
        <Section label="Line Height">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {LINE_HEIGHTS.map(lh => <Btn key={lh} accent={A} active={design.lineHeight === lh} onClick={() => update("lineHeight", lh)}>{lh}</Btn>)}
          </div>
        </Section>

        {/* Letter Spacing */}
        <Section label="Letter Spacing">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {LETTER_SPACINGS.map(ls => (
              <Btn key={ls.value} accent={A} active={(design.letterSpacing ?? 0) === ls.value} onClick={() => update("letterSpacing", ls.value)}>{ls.label}px</Btn>
            ))}
          </div>
        </Section>

        {/* Section Spacing */}
        <Section label="Section Spacing">
          <input
            type="range" min="6" max="20"
            value={design.sectionSpacing}
            onChange={e => update("sectionSpacing", Number(e.target.value))}
            style={{ width: "100%", accentColor: A, marginBottom: 4 }}
          />
          <div style={{ fontSize: 11, color: "#64748b", textAlign: "center" }}>{design.sectionSpacing}px</div>
        </Section>

        {/* Background Color */}
        <Section label="Background Color">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="color" value={design.bgColor} onChange={e => update("bgColor", e.target.value)}
              style={{ width: 32, height: 32, border: "none", borderRadius: 6, cursor: "pointer", padding: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: design.bgColor }}>{design.bgColor}</span>
            <button
              onClick={() => update("bgColor", "#ffffff")}
              style={{ marginLeft: "auto", padding: "4px 10px", background: "#f1f5f9", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 11, color: "#64748b" }}
            >
              Reset
            </button>
          </div>
        </Section>

        {/* Background Style */}
        <Section label="Background Style">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {BG_STYLES.map(bs => <Btn key={bs.value} accent={A} active={design.bgStyle === bs.value} onClick={() => update("bgStyle", bs.value)}>{bs.label}</Btn>)}
          </div>
        </Section>

        {/* Border Style */}
        <Section label="Border Style">
          <div style={{ display: "flex", gap: 5 }}>
            {BORDER_STYLES.map(bs => <Btn key={bs.value} accent={A} active={design.borderStyle === bs.value} onClick={() => update("borderStyle", bs.value)} style={{ flex: 1 }}>{bs.label}</Btn>)}
          </div>
        </Section>

        {/* Divider Style */}
        <Section label="Section Divider">
          <div style={{ display: "flex", gap: 5 }}>
            {DIVIDER_STYLES.map(ds => <Btn key={ds.value} accent={A} active={design.dividerStyle === ds.value} onClick={() => update("dividerStyle", ds.value)} style={{ flex: 1 }}>{ds.label}</Btn>)}
          </div>
        </Section>

        {/* Alignment */}
        <Section label="Header Alignment">
          <div style={{ display: "flex", gap: 5 }}>
            {[["left", "Left"], ["center", "Center"], ["right", "Right"]].map(([val, lbl]) => (
              <Btn key={val} accent={A} active={design.alignment === val} onClick={() => update("alignment", val)} style={{ flex: 1 }}>{lbl}</Btn>
            ))}
          </div>
        </Section>

        {/* Signature Block */}
        <Section label="Signature Block">
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#334155", cursor: "pointer", marginBottom: 10 }}>
            <input type="checkbox" checked={!!design.showSignature} onChange={e => update("showSignature", e.target.checked)} style={{ accentColor: A, width: 14, height: 14 }} />
            Show signature at bottom
          </label>
          {design.showSignature && (
            <input
              type="text"
              value={design.signatureText || ""}
              onChange={e => update("signatureText", e.target.value)}
              placeholder="Signature text (defaults to your name)"
              style={{
                width: "100%", padding: "8px 10px", border: "1.5px solid #e2e8f0",
                borderRadius: 7, fontSize: 12, outline: "none", boxSizing: "border-box",
                fontFamily: "'Playfair Display', serif",
              }}
              onFocus={e => e.target.style.borderColor = A}
              onBlur={e => e.target.style.borderColor = "#e2e8f0"}
            />
          )}
        </Section>

        {/* Profile Photo */}
        <Section label="Profile Photo">
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#334155", cursor: "pointer", marginBottom: 12 }}>
            <input type="checkbox" checked={design.showPhoto} onChange={e => update("showPhoto", e.target.checked)} style={{ accentColor: A, width: 14, height: 14 }} />
            Show photo on resume
          </label>
          {design.showPhoto && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
              {design.photo ? (
                <div style={{ position: "relative", width: 72, height: 72 }}>
                  <img src={design.photo} alt="profile" style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", border: `3px solid ${A}`, display: "block" }} />
                  <button
                    onClick={() => update("photo", null)}
                    style={{ position: "absolute", top: -4, right: -4, width: 20, height: 20, borderRadius: "50%", background: "#ef4444", color: "white", border: "none", cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileRef.current.click()}
                  style={{ width: 72, height: 72, borderRadius: "50%", border: `2px dashed ${A}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: `${A}08`, fontSize: 22 }}
                >
                  📷
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
              <button
                onClick={() => fileRef.current.click()}
                style={{ padding: "7px 14px", background: A, color: "white", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600 }}
              >
                {design.photo ? "Change Photo" : "Upload Photo"}
              </button>
              {design.photo && (
                <button
                  onClick={() => update("photo", null)}
                  style={{ padding: "6px 12px", background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 11, fontWeight: 600 }}
                >
                  Remove Photo
                </button>
              )}
            </div>
          )}
        </Section>

      </div>
    );
  }
