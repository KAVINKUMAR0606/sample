import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   Inject styles once
───────────────────────────────────────────── */
const STYLE_ID = "layout-builder-styles";
if (!document.getElementById(STYLE_ID)) {
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');

    @keyframes lb-overlay-in {
      from { opacity: 0 }
      to   { opacity: 1 }
    }
    @keyframes lb-modal-in {
      from { opacity: 0; transform: translateY(20px) scale(.97); }
      to   { opacity: 1; transform: translateY(0)   scale(1);   }
    }
    @keyframes lb-badge-pop {
      0%   { transform: scale(0.6); opacity: 0; }
      70%  { transform: scale(1.1); }
      100% { transform: scale(1);   opacity: 1; }
    }
    @keyframes lb-drop-pulse {
      0%, 100% { border-color: rgba(99,102,241,.4); }
      50%       { border-color: rgba(99,102,241,.85); }
    }

    .lb-overlay { animation: lb-overlay-in .22s ease both; font-family: 'DM Sans', sans-serif; }
    .lb-modal   { animation: lb-modal-in .3s cubic-bezier(.22,1,.36,1) both; }

    .lb-layout-card {
      border-radius: 14px; overflow: hidden; cursor: pointer;
      border: 1.5px solid rgba(255,255,255,.09);
      background: rgba(255,255,255,.04);
      transition: border-color .18s, transform .18s, box-shadow .18s, background .18s;
      will-change: transform;
    }
    .lb-layout-card:hover:not(.is-active) {
      border-color: rgba(255,255,255,.2);
      background: rgba(255,255,255,.07);
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(0,0,0,.4);
    }
    .lb-layout-card.is-active {
      border-color: var(--lb-accent-40);
      background: var(--lb-accent-08);
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(0,0,0,.4), 0 0 0 1px var(--lb-accent-30);
    }

    .lb-active-badge {
      animation: lb-badge-pop .22s cubic-bezier(.34,1.56,.64,1) both;
      font-size: 9px; font-weight: 800; letter-spacing: .06em;
      text-transform: uppercase;
      padding: 2px 8px; border-radius: 20px;
      background: var(--lb-accent); color: white;
    }

    .lb-drop-zone {
      border-radius: 12px; padding: 14px;
      border: 2px dashed rgba(255,255,255,.12);
      background: rgba(255,255,255,.025);
      transition: border-color .15s, background .15s;
      min-height: 160px;
    }
    .lb-drop-zone.is-over {
      border-color: var(--lb-accent-60);
      background: var(--lb-accent-06);
      animation: lb-drop-pulse .9s ease infinite;
    }

    .lb-drag-chip {
      padding: 9px 12px; border-radius: 9px; margin-bottom: 7px;
      background: rgba(255,255,255,.05);
      border: 1.5px solid rgba(255,255,255,.09);
      cursor: grab; font-size: 12px; font-weight: 500;
      display: flex; align-items: center; gap: 9px;
      user-select: none;
      transition: background .12s, border-color .12s, box-shadow .12s, opacity .12s, transform .12s;
      will-change: transform;
    }
    .lb-drag-chip:hover {
      background: rgba(255,255,255,.09);
      border-color: rgba(255,255,255,.18);
      box-shadow: 0 4px 14px rgba(0,0,0,.35);
      transform: translateX(2px);
    }
    .lb-drag-chip.is-dragging {
      opacity: .35; transform: scale(.97);
    }
    .lb-drag-chip:active { cursor: grabbing; }

    .lb-section-label { font-size: 10px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; }

    .lb-close-btn {
      width: 32px; height: 32px; border-radius: 8px;
      border: 1.5px solid rgba(255,255,255,.1);
      background: rgba(255,255,255,.05);
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      font-size: 18px; color: rgba(255,255,255,.4);
      transition: background .15s, border-color .15s, color .15s;
      flex-shrink: 0;
    }
    .lb-close-btn:hover {
      background: rgba(239,68,68,.14);
      border-color: rgba(239,68,68,.3);
      color: #f87171;
    }

    .lb-apply-btn {
      font-family: 'DM Sans', sans-serif;
      padding: 10px 26px;
      background: linear-gradient(135deg, var(--lb-accent), var(--lb-accent-light));
      color: white; border: none; border-radius: 10px;
      cursor: pointer; font-size: 13px; font-weight: 700;
      letter-spacing: .02em;
      box-shadow: 0 4px 18px var(--lb-accent-35);
      transition: transform .15s, box-shadow .15s, filter .15s;
    }
    .lb-apply-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 8px 26px var(--lb-accent-50);
      filter: brightness(1.08);
    }
    .lb-apply-btn:active { transform: translateY(0); }

    .lb-cancel-btn {
      font-family: 'DM Sans', sans-serif;
      padding: 10px 18px;
      background: transparent;
      border: 1.5px solid rgba(255,255,255,.12);
      border-radius: 10px; cursor: pointer;
      font-size: 13px; font-weight: 500; color: rgba(255,255,255,.4);
      transition: border-color .15s, color .15s;
    }
    .lb-cancel-btn:hover {
      border-color: rgba(255,255,255,.28);
      color: rgba(255,255,255,.75);
    }

    .lb-scrollbar::-webkit-scrollbar { width: 4px; }
    .lb-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .lb-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 4px; }
    .lb-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,.2); }

    .lb-col-header-dot {
      width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
    }
    .lb-section-count {
      font-size: 10px; color: rgba(255,255,255,.28);
      background: rgba(255,255,255,.06);
      padding: 2px 8px; border-radius: 20px;
    }
    .lb-empty-drop {
      text-align: center; padding: 28px 0;
      color: rgba(255,255,255,.18); font-size: 12px;
      pointer-events: none; user-select: none;
    }
    .lb-empty-drop-icon { font-size: 22px; margin-bottom: 6px; opacity: .5; }
  `;
  document.head.appendChild(style);
}

/* ─────────────────────────────────────────────
   Constants
───────────────────────────────────────────── */
const LAYOUT_CONFIGS = {
  "sidebar":  { left: ["skills","education","certifications","languages"], right: ["objective","experience","projects"], cols: "1fr 2fr" },
  "two-col":  { left: ["education","skills","languages"], right: ["objective","experience","projects","certifications"], cols: "1fr 1fr" },
  "single":   { left: [], right: ["objective","experience","education","skills","projects","certifications","languages"], cols: "1fr" },
  "balanced": { left: ["objective","education","certifications"], right: ["experience","projects","skills","languages"], cols: "2fr 3fr" },
};

const LAYOUTS = [
  { id: "sidebar",  label: "Sidebar",       desc: "Narrow sidebar + wide content area",  cols: "1fr 2fr",  icon: "▐" },
  { id: "two-col",  label: "Two Column",    desc: "Equal width mirrored columns",         cols: "1fr 1fr",  icon: "▌▐" },
  { id: "single",   label: "Single",        desc: "Full-width single column flow",        cols: "1fr",      icon: "█" },
  { id: "balanced", label: "Balanced",      desc: "Weighted left + full right column",    cols: "2fr 3fr",  icon: "▍▐" },
];

/* ─────────────────────────────────────────────
   Mini SVG preview
───────────────────────────────────────────── */
function LayoutPreview({ id, accent, active }) {
  const c  = active ? accent : "rgba(255,255,255,.22)";
  const lo = active ? .85 : .6;
  const bar = (w, h, x, y, op = 1) => (
    <rect x={x} y={y} width={w} height={h} rx={1.5} fill={c} opacity={op * (active ? 1 : .7)} />
  );

  const shapes = {
    sidebar: <>
      <rect x={2} y={2} width={76} height={10} rx={2} fill={c} opacity={lo} />
      {bar(19,4,2,16,.7)}{bar(19,3,2,23,.45)}{bar(19,3,2,29,.45)}
      {bar(19,4,2,37,.7)}{bar(19,3,2,44,.45)}{bar(19,3,2,50,.45)}
      {bar(19,4,2,60,.7)}{bar(19,3,2,67,.45)}
      {bar(47,4,27,16,.7)}{bar(47,3,27,23,.38)}{bar(38,3,27,29,.38)}
      {bar(47,4,27,37,.7)}{bar(47,3,27,44,.38)}{bar(34,3,27,50,.38)}
      {bar(47,4,27,60,.7)}{bar(47,3,27,67,.38)}{bar(30,3,27,73,.38)}
      <line x1={24} y1={14} x2={24} y2={90} stroke={c} strokeWidth={.5} opacity={.25}/>
    </>,
    "two-col": <>
      <rect x={2} y={2} width={76} height={10} rx={2} fill={c} opacity={lo} />
      {bar(33,4,2,16,.7)}{bar(33,3,2,23,.45)}{bar(26,3,2,29,.45)}
      {bar(33,4,2,40,.7)}{bar(33,3,2,47,.45)}{bar(20,3,2,53,.45)}
      {bar(33,4,43,16,.7)}{bar(33,3,43,23,.45)}{bar(26,3,43,29,.45)}
      {bar(33,4,43,40,.7)}{bar(33,3,43,47,.45)}{bar(20,3,43,53,.45)}
      <line x1={39} y1={14} x2={39} y2={80} stroke={c} strokeWidth={.5} opacity={.25}/>
    </>,
    single: <>
      <rect x={2} y={2} width={76} height={10} rx={2} fill={c} opacity={lo} />
      {bar(76,4,2,16,.7)}{bar(76,3,2,23,.38)}{bar(58,3,2,29,.38)}
      {bar(76,4,2,38,.7)}{bar(76,3,2,45,.38)}{bar(66,3,2,51,.38)}{bar(50,3,2,57,.38)}
      {bar(76,4,2,66,.7)}{bar(76,3,2,73,.38)}{bar(42,3,2,79,.38)}
    </>,
    balanced: <>
      <rect x={2} y={2} width={76} height={10} rx={2} fill={c} opacity={lo} />
      {bar(27,4,2,16,.7)}{bar(27,3,2,23,.45)}{bar(21,3,2,29,.45)}
      {bar(27,4,2,40,.7)}{bar(27,3,2,47,.45)}{bar(18,3,2,53,.45)}
      {bar(27,4,2,64,.7)}{bar(27,3,2,71,.45)}
      {bar(41,4,35,16,.7)}{bar(41,3,35,23,.45)}{bar(33,3,35,29,.45)}
      {bar(41,4,35,40,.7)}{bar(41,3,35,47,.45)}{bar(29,3,35,53,.45)}
      {bar(41,4,35,64,.7)}{bar(41,3,35,71,.45)}{bar(25,3,35,77,.45)}
      <line x1={32} y1={14} x2={32} y2={88} stroke={c} strokeWidth={.5} opacity={.25}/>
    </>,
  };

  return (
    <div style={{
      width: "100%", aspectRatio: "4/5",
      background: active ? `${accent}12` : "rgba(0,0,0,.22)",
      borderRadius: 8, padding: 8,
      display: "flex", alignItems: "center", justifyContent: "center",
      border: `1px solid ${active ? `${accent}28` : "rgba(255,255,255,.06)"}`,
      transition: "all .18s",
    }}>
      <svg viewBox="0 0 80 92" style={{ width: "100%", height: "100%" }}>
        {shapes[id] || shapes.single}
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function LayoutBuilder({ design, setDesign, sections, onClose }) {
  const accent      = design?.accent || "#6366f1";
  const currentLayout = design?.layout || "sidebar";

  /* derive CSS vars from accent */
  const cssVars = {
    "--lb-accent":       accent,
    "--lb-accent-light": lightenHex(accent, 25),
    "--lb-accent-08":    `${accent}14`,
    "--lb-accent-06":    `${accent}0F`,
    "--lb-accent-30":    `${accent}4D`,
    "--lb-accent-35":    `${accent}59`,
    "--lb-accent-40":    `${accent}66`,
    "--lb-accent-50":    `${accent}80`,
    "--lb-accent-60":    `${accent}99`,
  };

  const [dragSec,    setDragSec]    = useState(null);
  const [dragTarget, setDragTarget] = useState(null);

  const visibleSections = sections?.filter(s => s.visible) || [];
  const config          = LAYOUT_CONFIGS[currentLayout] || LAYOUT_CONFIGS["sidebar"];

  const [colAssign, setColAssign] = useState(() => {
    if (design?.colAssign) return design.colAssign;
    const a = {};
    config.left.forEach(id  => { a[id] = "left";  });
    config.right.forEach(id => { a[id] = "right"; });
    return a;
  });

  useEffect(() => {
    if (design?.colAssign) setColAssign(design.colAssign);
  }, [design?.colAssign]);

  /* Escape key */
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const applyLayout = (layoutId) => {
    const cfg = LAYOUT_CONFIGS[layoutId] || LAYOUT_CONFIGS["sidebar"];
    const a   = {};
    cfg.left.forEach(id  => { a[id] = "left";  });
    cfg.right.forEach(id => { a[id] = "right"; });
    setColAssign(a);
    setDesign(prev => ({ ...prev, layout: layoutId, colAssign: a }));
  };

  const handleDrop = (col) => {
    if (!dragSec) return;
    const next = { ...colAssign, [dragSec]: col };
    setColAssign(next);
    setDesign(prev => ({ ...prev, colAssign: next }));
    setDragSec(null);
    setDragTarget(null);
  };

  const leftSecs  = visibleSections.filter(s => colAssign[s.id] === "left");
  const rightSecs = visibleSections.filter(s => colAssign[s.id] !== "left");
  const isSingle  = currentLayout === "single";
  const activeLabel = LAYOUTS.find(l => l.id === currentLayout)?.label ?? "—";

  return (
    <div
      className="lb-overlay"
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(2,4,12,.80)",
        backdropFilter: "blur(10px) saturate(180%)",
        WebkitBackdropFilter: "blur(10px) saturate(180%)",
        ...cssVars,
      }}
      onClick={onClose}
    >
      <div
        className="lb-modal lb-scrollbar"
        onClick={e => e.stopPropagation()}
        style={{
          width: "78vw", maxWidth: 1020, maxHeight: "88vh",
          display: "flex", flexDirection: "column", overflow: "hidden",
          background: "linear-gradient(160deg, #0f1120 0%, #0a0d1a 100%)",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,.09)",
          boxShadow: "0 40px 100px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.04) inset",
          ...cssVars,
        }}
      >

        {/* ══ HEADER ══ */}
        <div style={{
          padding: "22px 28px 0", flexShrink: 0,
          borderBottom: "1px solid rgba(255,255,255,.07)",
          paddingBottom: 18,
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${accent}, ${lightenHex(accent, 25)})`,
                  boxShadow: `0 0 8px ${accent}99`,
                }} />
                <h2 style={{
                  margin: 0, fontFamily: "'Syne', sans-serif",
                  fontSize: 18, fontWeight: 800, letterSpacing: "-.03em",
                  color: "#f1f5f9",
                }}>
                  Layout Builder
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255,255,255,.3)", letterSpacing: ".01em" }}>
                Choose a column structure, then drag sections into place
              </p>
            </div>
            <button className="lb-close-btn" onClick={onClose} aria-label="Close">×</button>
          </div>
        </div>

        {/* ══ SCROLLABLE BODY ══ */}
        <div className="lb-scrollbar" style={{ flex: 1, overflowY: "auto", padding: "24px 28px 28px" }}>

          {/* ── Layout preset grid ── */}
          <div style={{ marginBottom: 28 }}>
            <div style={{
              fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
              color: "rgba(255,255,255,.3)", marginBottom: 14,
            }}>
              Column Structure
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
              {LAYOUTS.map(l => {
                const active = currentLayout === l.id;
                return (
                  <div
                    key={l.id}
                    className={`lb-layout-card ${active ? "is-active" : ""}`}
                    onClick={() => applyLayout(l.id)}
                    style={cssVars}
                  >
                    {/* Preview area */}
                    <div style={{ padding: "14px 14px 10px" }}>
                      <LayoutPreview id={l.id} accent={accent} active={active} />
                    </div>

                    {/* Label area */}
                    <div style={{
                      padding: "10px 14px 14px",
                      borderTop: `1px solid ${active ? `${accent}22` : "rgba(255,255,255,.06)"}`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{
                          fontFamily: "'Syne', sans-serif",
                          fontSize: 12.5, fontWeight: 800,
                          color: active ? accent : "#e2e8f0",
                          letterSpacing: "-.01em",
                        }}>
                          {l.label}
                        </span>
                        {active && <span className="lb-active-badge" style={cssVars}>Active</span>}
                      </div>
                      <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.3)", lineHeight: 1.45, marginBottom: 5 }}>
                        {l.desc}
                      </div>
                      <div style={{
                        fontSize: 9.5, fontFamily: "'SF Mono','Fira Code',monospace",
                        color: active ? `${accent}99` : "rgba(255,255,255,.18)",
                        letterSpacing: ".03em",
                      }}>
                        {l.cols}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Drag-and-drop columns ── */}
          {!isSingle && (
            <div>
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase",
                color: "rgba(255,255,255,.3)", marginBottom: 14,
              }}>
                Section Placement
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {["left","right"].map(col => {
                  const secs  = col === "left" ? leftSecs : rightSecs;
                  const isOver = dragTarget === col;

                  return (
                    <div
                      key={col}
                      className={`lb-drop-zone ${isOver ? "is-over" : ""}`}
                      style={{ ...cssVars }}
                      onDragOver={e => { e.preventDefault(); setDragTarget(col); }}
                      onDrop={() => handleDrop(col)}
                      onDragLeave={() => setDragTarget(null)}
                    >
                      {/* Column header */}
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <div className="lb-col-header-dot" style={{ background: col === "left" ? accent : `${accent}88` }} />
                        <span className="lb-section-label" style={{ color: "rgba(255,255,255,.5)" }}>
                          {col === "left" ? "Left Column" : "Right Column"}
                        </span>
                        <span className="lb-section-count" style={{ marginLeft: "auto" }}>
                          {secs.length} section{secs.length !== 1 ? "s" : ""}
                        </span>
                      </div>

                      {/* Section chips */}
                      {secs.length === 0 ? (
                        <div className="lb-empty-drop">
                          <div className="lb-empty-drop-icon">⤵</div>
                          Drop sections here
                        </div>
                      ) : (
                        secs.map(sec => (
                          <div
                            key={sec.id}
                            className={`lb-drag-chip ${dragSec === sec.id ? "is-dragging" : ""}`}
                            draggable
                            onDragStart={() => setDragSec(sec.id)}
                            onDragEnd={() => { setDragSec(null); setDragTarget(null); }}
                          >
                            {/* Grip handle */}
                            <svg width="10" height="14" viewBox="0 0 10 14" fill="rgba(255,255,255,.2)" style={{ flexShrink: 0 }}>
                              <circle cx="3" cy="3"  r="1.2"/><circle cx="7" cy="3"  r="1.2"/>
                              <circle cx="3" cy="7"  r="1.2"/><circle cx="7" cy="7"  r="1.2"/>
                              <circle cx="3" cy="11" r="1.2"/><circle cx="7" cy="11" r="1.2"/>
                            </svg>
                            <span style={{ fontSize: 14, lineHeight: 1 }}>{sec.icon}</span>
                            <span style={{ color: "rgba(255,255,255,.7)", fontSize: 12.5, fontWeight: 500 }}>
                              {sec.label}
                            </span>
                            {/* col badge */}
                            <span style={{
                              marginLeft: "auto", fontSize: 9, fontWeight: 700,
                              padding: "2px 7px", borderRadius: 20, flexShrink: 0,
                              background: col === "left" ? `${accent}22` : "rgba(255,255,255,.06)",
                              color: col === "left" ? accent : "rgba(255,255,255,.3)",
                              letterSpacing: ".04em", textTransform: "uppercase",
                            }}>
                              {col}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>

              <p style={{
                marginTop: 12, textAlign: "center",
                fontSize: 11, color: "rgba(255,255,255,.2)", letterSpacing: ".01em",
              }}>
                Drag chips between columns to reassign sections
              </p>
            </div>
          )}

          {/* Single-column info panel */}
          {isSingle && (
            <div style={{
              borderRadius: 12, padding: "18px 20px",
              background: "rgba(255,255,255,.03)",
              border: "1.5px solid rgba(255,255,255,.07)",
              display: "flex", alignItems: "center", gap: 14,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                background: `${accent}18`, border: `1px solid ${accent}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18,
              }}>
                ☰
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", marginBottom: 3 }}>
                  Single Column Mode
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,.35)", lineHeight: 1.5 }}>
                  All sections stack vertically in one full-width column. Section ordering is controlled from the resume editor directly.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ══ FOOTER ══ */}
        <div style={{
          padding: "14px 28px",
          borderTop: "1px solid rgba(255,255,255,.07)",
          background: "rgba(0,0,0,.25)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
        }}>
          {/* Status */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 7, height: 7, borderRadius: "50%",
              background: accent, boxShadow: `0 0 6px ${accent}`,
            }} />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,.3)" }}>
              Layout:{" "}
              <span style={{ fontWeight: 700, color: accent }}>{activeLabel}</span>
            </span>
            {!isSingle && (
              <>
                <span style={{ color: "rgba(255,255,255,.15)", fontSize: 11 }}>·</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,.25)" }}>
                  {leftSecs.length}L / {rightSecs.length}R
                </span>
              </>
            )}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button className="lb-cancel-btn" onClick={onClose}>Cancel</button>
            <button className="lb-apply-btn" style={cssVars} onClick={onClose}>
              Apply Layout ✓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Utility: lighten a hex color
───────────────────────────────────────────── */
function lightenHex(hex, amount) {
  try {
    const n = parseInt(hex.replace("#",""), 16);
    const r = Math.min(255, (n >> 16) + amount);
    const g = Math.min(255, ((n >> 8) & 0xff) + amount);
    const b = Math.min(255, (n & 0xff) + amount);
    return `#${((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}`;
  } catch { return hex; }
}