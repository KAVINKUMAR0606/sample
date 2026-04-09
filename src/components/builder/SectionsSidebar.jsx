export default function SectionsSidebar({ sections, activeStep, onStepClick }) {
  const visible = (sections || []).filter(s => s.visible);
  const pct = sections?.length ? Math.round((visible.length / sections.length) * 100) : 100;

  return (
    <div style={{ background: "#141414", borderRight: "1px solid #222", display: "flex", flexDirection: "column", overflowY: "auto", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ padding: "16px 16px 10px", fontSize: 10, letterSpacing: ".1em", color: "#444", textTransform: "uppercase", fontWeight: 500 }}>Sections</div>
      {visible.map((s, i) => (
        <div
          key={s.id}
          onClick={() => onStepClick(i)}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "9px 16px", cursor: "pointer",
            background: i === activeStep ? "#1a2a24" : "transparent",
            transition: "background .1s",
          }}
          onMouseEnter={e => { if (i !== activeStep) e.currentTarget.style.background = "#1a1a1a"; }}
          onMouseLeave={e => { e.currentTarget.style.background = i === activeStep ? "#1a2a24" : "transparent"; }}
        >
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#00c896", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg viewBox="0 0 10 8" fill="none" width="9" height="9">
              <path d="M1 4l3 3 5-6" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontSize: 13, color: i === activeStep ? "#fff" : "#aaa", fontWeight: i === activeStep ? 600 : 400 }}>
            {s.label || s.id}
          </span>
        </div>
      ))}
      <div style={{ marginTop: "auto", padding: "14px 16px", borderTop: "1px solid #222" }}>
        <div style={{ fontSize: 12, color: "#00c896", marginBottom: 6 }}>All done ✓</div>
        <div style={{ height: 4, borderRadius: 2, background: "#222" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: "#00c896", borderRadius: 2 }} />
        </div>
      </div>
    </div>
  );
}
