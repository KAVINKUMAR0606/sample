import { useState } from "react";
import { TEMPLATE_CONFIG } from "../../templates/templateConfig";

/* ─── Template mini-previews ─────────────────────────────────────────────── */
// Renders real user data at thumbnail scale; falls back to placeholder text
function buildPreviews(data) {
  const p         = data?.personal || {};
  const name      = p.name  || "Your Name";
  const email     = p.email || "email@example.com";
  const phone     = p.phone || "";
  const contact   = [email, phone].filter(Boolean).join(" · ") || "email@example.com";
  const edu       = data?.education?.[0];
  const eduLabel  = edu?.degree || "Degree";
  const eduYear   = edu?.year   || "";
  const proj      = data?.projects?.[0];
  const projTitle = proj?.title || "Project";
  const projTech  = proj?.tech  || "";
  const skills    = data?.skills?.technical || [];
  const skill1    = skills[0] || "Skill 1";
  const skill2    = skills[1] || "Skill 2";
  const skill3    = skills[2] || "Skill 3";
  const objective = data?.objective || "Motivated professional seeking opportunities...";

  // Shared section heading style
  const sh = (A) => ({
    fontSize: 4.5, fontWeight: 800, color: A,
    textTransform: "uppercase", letterSpacing: 0.6,
    borderBottom: `1px solid ${A}25`,
    paddingBottom: 2, marginBottom: 4,
    display: "flex", alignItems: "center", gap: 3,
  });

  return {
    // ── Modern: gradient header + tinted sidebar ──────────────────────────
    modern: (A = "#4f46e5") => (
      <div style={{ width: "100%", height: "100%", fontFamily: "Inter, Arial", fontSize: 6, background: "white", overflow: "hidden" }}>
        <div style={{ background: `linear-gradient(135deg, ${A}, #7c3aed)`, padding: "9px 11px", color: "white", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -15, top: -15, width: 50, height: 50, borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
          <div style={{ fontWeight: 800, fontSize: 9.5, letterSpacing: "-0.2px" }}>{name}</div>
          <div style={{ opacity: 0.8, fontSize: 5, marginTop: 2 }}>{contact}</div>
        </div>
        <div style={{ height: 2, background: `linear-gradient(90deg, ${A}, #7c3aed, ${A}40)` }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 0, padding: "7px 8px" }}>
          <div style={{ background: `${A}06`, borderRight: `1.5px solid ${A}12`, paddingRight: 6, marginRight: 6 }}>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />SKILLS</div>
            {[skill1, skill2, skill3].filter(Boolean).map((s, i) => (
              <div key={i} style={{ fontSize: 4.5, background: `${A}12`, color: A, borderRadius: 8, padding: "1px 5px", marginBottom: 2, display: "inline-block", marginRight: 2 }}>{s}</div>
            ))}
            <div style={{ ...sh(A), marginTop: 6 }}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />EDUCATION</div>
            <div style={{ fontSize: 5, fontWeight: 700, color: "#111" }}>{eduLabel}</div>
            {eduYear && <div style={{ fontSize: 4.5, color: A, background: `${A}12`, borderRadius: 8, padding: "1px 5px", display: "inline-block", marginTop: 1 }}>{eduYear}</div>}
          </div>
          <div>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />OBJECTIVE</div>
            <div style={{ fontSize: 4.5, color: "#444", lineHeight: 1.5, marginBottom: 6 }}>{objective.slice(0, 70)}...</div>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />PROJECTS</div>
            <div style={{ fontSize: 5, fontWeight: 700, color: "#111" }}>{projTitle}</div>
            {projTech && <div style={{ fontSize: 4.5, color: A, background: `${A}12`, borderRadius: 8, padding: "1px 5px", display: "inline-block", marginTop: 1 }}>{projTech}</div>}
          </div>
        </div>
      </div>
    ),

    // ── Minimal: serif, centered, double rule ─────────────────────────────
    minimal: (A = "#059669") => (
      <div style={{ width: "100%", height: "100%", fontFamily: "Georgia, serif", fontSize: 6, background: "white", overflow: "hidden", padding: "10px 10px 8px" }}>
        <div style={{ height: 2.5, background: A, borderRadius: 1, marginBottom: 8 }} />
        <div style={{ textAlign: "center", marginBottom: 6 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase", color: "#111" }}>{name}</div>
          <div style={{ fontSize: 4.5, color: A, fontWeight: 500, letterSpacing: 1, marginTop: 2, textTransform: "uppercase" }}>Professional</div>
          <div style={{ fontSize: 4.5, color: "#666", marginTop: 3 }}>{contact}</div>
        </div>
        <div style={{ height: 1, background: `${A}30`, marginBottom: 7 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <div style={{ paddingRight: 6, borderRight: `1px solid ${A}18` }}>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />EDUCATION</div>
            <div style={{ fontSize: 5, fontWeight: 700, color: "#111" }}>{eduLabel}</div>
            {eduYear && <div style={{ fontSize: 4.5, color: "#777" }}>{eduYear}</div>}
          </div>
          <div>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />PROJECTS</div>
            <div style={{ fontSize: 5, fontWeight: 700, color: "#111" }}>{projTitle}</div>
            {projTech && <div style={{ fontSize: 4.5, color: "#777", fontStyle: "italic" }}>{projTech}</div>}
          </div>
        </div>
      </div>
    ),

    // ── Professional: solid header + dark sidebar ─────────────────────────
    professional: (A = "#1d4ed8") => (
      <div style={{ width: "100%", height: "100%", fontFamily: "Arial", fontSize: 6, background: "white", overflow: "hidden" }}>
        <div style={{ background: A, padding: "9px 11px", color: "white", position: "relative" }}>
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 4, background: "rgba(255,255,255,0.15)" }} />
          <div style={{ fontSize: 9.5, fontWeight: 700 }}>{name}</div>
          <div style={{ fontSize: 4.5, opacity: 0.8, marginTop: 2 }}>✉ {email}</div>
        </div>
        <div style={{ height: 3, background: `linear-gradient(90deg, ${A}ee, ${A}40)` }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr" }}>
          <div style={{ background: A, padding: "7px 7px", color: "white" }}>
            <div style={{ fontSize: 4.5, fontWeight: 800, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>SKILLS</div>
            {[skill1, skill2, skill3].filter(Boolean).map((s, i) => (
              <div key={i} style={{ fontSize: 4.5, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>▸ {s}</div>
            ))}
            <div style={{ fontSize: 4.5, fontWeight: 800, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: 0.5, marginTop: 6, marginBottom: 4 }}>EDUCATION</div>
            <div style={{ fontSize: 4.5, color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>{eduLabel}</div>
          </div>
          <div style={{ padding: "7px 8px" }}>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />OBJECTIVE</div>
            <div style={{ fontSize: 4.5, color: "#444", lineHeight: 1.5, marginBottom: 6 }}>{objective.slice(0, 70)}...</div>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />PROJECTS</div>
            <div style={{ fontSize: 5, fontWeight: 700, color: "#111" }}>{projTitle}</div>
          </div>
        </div>
      </div>
    ),

    // ── Creative: bold colored sidebar + clean main ───────────────────────
    creative: (A = "#7c3aed") => (
      <div style={{ width: "100%", height: "100%", fontFamily: "Arial", fontSize: 6, background: "white", overflow: "hidden", display: "flex" }}>
        <div style={{ width: "33%", background: `linear-gradient(175deg, ${A}, ${A}dd)`, padding: "10px 8px", color: "white", flexShrink: 0, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -20, right: -20, width: 50, height: 50, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,0.2)", margin: "0 auto 5px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, border: "1.5px solid rgba(255,255,255,0.3)" }}>👤</div>
          <div style={{ fontSize: 5.5, fontWeight: 800, textAlign: "center", marginBottom: 2 }}>{name}</div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.2)", margin: "5px 0" }} />
          <div style={{ fontSize: 4, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 700, marginBottom: 3 }}>SKILLS</div>
          {[skill1, skill2].filter(Boolean).map((s, i) => (
            <div key={i} style={{ fontSize: 4.5, color: "rgba(255,255,255,0.88)", marginBottom: 2 }}>▸ {s}</div>
          ))}
        </div>
        <div style={{ flex: 1, padding: "10px 9px" }}>
          <div style={{ borderBottom: `2.5px solid ${A}`, paddingBottom: 5, marginBottom: 6 }}>
            <div style={{ fontSize: 9.5, fontWeight: 900, color: "#1e1e2e", letterSpacing: "-0.2px" }}>{name}</div>
            <div style={{ fontSize: 4.5, color: A, fontWeight: 600, marginTop: 2 }}>Creative Professional</div>
          </div>
          <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />PROJECTS</div>
          <div style={{ fontSize: 5, fontWeight: 700, color: "#111" }}>{projTitle}</div>
          {projTech && <div style={{ fontSize: 4.5, color: A, background: `${A}12`, borderRadius: 8, padding: "1px 5px", display: "inline-block", marginTop: 1 }}>{projTech}</div>}
        </div>
      </div>
    ),

    // ── Executive: top border, Playfair, balanced ─────────────────────────
    executive: (A = "#111827") => (
      <div style={{ width: "100%", height: "100%", fontFamily: "Georgia, serif", fontSize: 6, background: "white", overflow: "hidden" }}>
        <div style={{ borderTop: `4px solid ${A}`, padding: "8px 11px 7px", borderBottom: `1px solid ${A}18`, display: "flex", alignItems: "flex-start", gap: 8 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: A, letterSpacing: 0.3, fontFamily: "Georgia, serif" }}>{name}</div>
            <div style={{ fontSize: 4.5, color: "#555", fontStyle: "italic", marginTop: 2 }}>Senior Professional</div>
            <div style={{ fontSize: 4.5, color: "#666", marginTop: 3 }}>{contact}</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2.5fr", gap: 0, padding: "8px 11px" }}>
          <div style={{ paddingRight: 8, borderRight: `1px solid ${A}12` }}>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />EDUCATION</div>
            <div style={{ fontSize: 4.5, fontWeight: 700, color: A }}>{eduLabel}</div>
            {eduYear && <div style={{ fontSize: 4, color: "#777", marginTop: 1 }}>{eduYear}</div>}
          </div>
          <div style={{ paddingLeft: 8 }}>
            <div style={sh(A)}><span style={{ width: 2, height: 8, background: A, borderRadius: 1, display: "inline-block" }} />PROFILE</div>
            <div style={{ fontSize: 4.5, color: "#444", lineHeight: 1.6 }}>{objective.slice(0, 100)}...</div>
          </div>
        </div>
      </div>
    ),
  };
}

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function TemplateModal({ current, onChange, onClose, careerProfile, resumeData }) {
  const [hovered, setHovered] = useState(null);
  const TEMPLATE_PREVIEWS = buildPreviews(resumeData);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

        .tm-overlay {
          position: fixed; inset: 0; z-index: 600;
          background: rgba(0,0,0,.65); backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center; padding: 20px;
          animation: tmFadeIn .2s both;
        }
        @keyframes tmFadeIn { from{opacity:0} to{opacity:1} }

        .tm-box {
          background: #08090a; border-radius: 20px;
          width: 820px; max-width: 95vw; max-height: 90vh;
          overflow: hidden; display: flex; flex-direction: column;
          box-shadow: 0 32px 100px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.07);
          animation: tmScaleIn .28s cubic-bezier(.22,1,.36,1) both;
          font-family: 'DM Sans', system-ui, sans-serif;
        }
        @keyframes tmScaleIn { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:none} }

        .tm-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 24px 28px 20px; border-bottom: 1px solid rgba(255,255,255,.06);
          flex-shrink: 0;
        }
        .tm-title {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: #fff; letter-spacing: -0.03em; margin-bottom: 4px;
        }
        .tm-subtitle { font-size: 13px; color: #4b5563; }
        .tm-close {
          width: 32px; height: 32px; border-radius: 8px; border: 1px solid rgba(255,255,255,.1);
          background: rgba(255,255,255,.05); cursor: pointer; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center; color: #6b7280;
          transition: background .15s, color .15s, transform .15s;
        }
        .tm-close:hover { background: rgba(255,255,255,.1); color: #e5e7eb; transform: scale(1.08); }

        .tm-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 14px; padding: 20px 28px 28px;
          overflow-y: auto;
          scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.08) transparent;
        }
        .tm-grid::-webkit-scrollbar { width: 4px; }
        .tm-grid::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 4px; }

        .tm-card {
          border-radius: 14px; overflow: hidden; cursor: pointer;
          border: 1.5px solid transparent;
          background: #111113;
          transition: transform .22s cubic-bezier(.22,1,.36,1),
                      box-shadow .22s,
                      border-color .22s;
          position: relative;
        }
        .tm-card:hover  { transform: translateY(-3px); }
        .tm-card.active { border-color: var(--card-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--card-accent) 20%, transparent), 0 12px 40px rgba(0,0,0,.35); }

        .tm-preview {
          height: 170px; position: relative; overflow: hidden;
          background: #f4f4f5;
        }
        .tm-preview-inner { position: absolute; inset: 0; }

        .tm-hover-overlay {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity .18s;
          background: rgba(8,9,10,.5);
        }
        .tm-card:hover .tm-hover-overlay { opacity: 1; }
        .tm-apply-pill {
          padding: 7px 18px; border-radius: 999px;
          font-size: 12px; font-weight: 700; color: #fff;
          background: var(--card-accent);
          box-shadow: 0 4px 16px rgba(0,0,0,.35);
          transform: translateY(4px); transition: transform .18s;
        }
        .tm-card:hover .tm-apply-pill { transform: translateY(0); }

        .tm-check {
          position: absolute; top: 10px; right: 10px;
          width: 24px; height: 24px; border-radius: 50%;
          background: var(--card-accent); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800;
          box-shadow: 0 3px 10px rgba(0,0,0,.3);
        }

        .tm-rec-badge {
          position: absolute; top: 10px; left: 10px;
          background: #059669; color: #fff;
          font-size: 9px; font-weight: 700; letter-spacing: .04em;
          padding: 3px 8px; border-radius: 6px;
          display: flex; align-items: center; gap: 4px;
        }

        .tm-card-footer {
          padding: 12px 14px; border-top: 1px solid rgba(255,255,255,.06);
        }
        .tm-card-name {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 800;
          letter-spacing: -0.02em; margin-bottom: 3px;
        }
        .tm-card-desc { font-size: 11px; color: #4b5563; margin-bottom: 8px; line-height: 1.4; }
        .tm-card-tags { display: flex; gap: 5px; flex-wrap: wrap; }
        .tm-tag {
          font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 5px;
          letter-spacing: .02em;
        }
        .tm-active-chip {
          font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 5px;
          background: color-mix(in srgb, var(--card-accent) 18%, transparent);
          color: var(--card-accent);
          border: 1px solid color-mix(in srgb, var(--card-accent) 25%, transparent);
        }
      `}</style>

      <div className="tm-overlay" onClick={onClose}>
        <div className="tm-box" onClick={e => e.stopPropagation()}>

          <div className="tm-header">
            <div>
              <div className="tm-title">Choose Template</div>
              <div className="tm-subtitle">Select a template — it applies instantly to your resume</div>
            </div>
            <button className="tm-close" onClick={onClose} aria-label="Close">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1l10 10M11 1 1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <div className="tm-grid">
            {TEMPLATE_CONFIG.map(cfg => {
              const A      = cfg.accent;
              // current may be "Modern" (capitalised) or "modern" — normalise both
              const active = current?.toLowerCase() === cfg.id;
              const isRec  = careerProfile && cfg.targetProfiles?.includes(careerProfile);
              const preview = TEMPLATE_PREVIEWS[cfg.id];

              return (
                <div
                  key={cfg.id}
                  className={`tm-card ${active ? "active" : ""}`}
                  style={{ "--card-accent": A }}
                  onClick={() => onChange(cfg.label)}
                  onMouseEnter={() => setHovered(cfg.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="tm-preview">
                    <div className="tm-preview-inner">
                      {preview ? preview(A) : (
                        <div style={{ width: "100%", height: "100%", background: `${A}18`, display: "flex", alignItems: "center", justifyContent: "center", color: A, fontWeight: 700, fontSize: 13 }}>
                          {cfg.label}
                        </div>
                      )}
                    </div>

                    {!active && (
                      <div className="tm-hover-overlay">
                        <div className="tm-apply-pill">Apply Template</div>
                      </div>
                    )}

                    {active && <div className="tm-check">✓</div>}

                    {isRec && (
                      <div className="tm-rec-badge">
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                          <path d="M4 0l.9 2.7H8L5.6 4.4l.9 2.7L4 5.4l-2.5 1.7.9-2.7L0 2.7h3.1z"/>
                        </svg>
                        Recommended
                      </div>
                    )}
                  </div>

                  <div className="tm-card-footer">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                      <div className="tm-card-name" style={{ color: active ? A : "#f9fafb" }}>
                        {cfg.label}
                      </div>
                      {active && <div className="tm-active-chip">Active</div>}
                    </div>
                    <div className="tm-card-desc">{cfg.desc}</div>
                    <div className="tm-card-tags">
                      {cfg.tags.map(tag => (
                        <span
                          key={tag}
                          className="tm-tag"
                          style={{ background: `${A}15`, color: A, border: `1px solid ${A}25` }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
