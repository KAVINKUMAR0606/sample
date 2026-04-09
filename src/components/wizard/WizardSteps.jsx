import { useState } from "react";
import { CAREER_PROFILES, EXPERT_SUGGESTIONS } from "../../constants/wizard";
import { getTemplatePreset, TEMPLATE_CONFIG }  from "../../templates/templateConfig";
import { FIELD_SKILLS } from "../../constants";
import { FIn, FTa, Chip, SectionHead, SuggestionBox, iStyle } from "./WizardPrimitives";

// ── Section icons for conflict dialog ────────────────────────────────────────
const SECTION_ICONS = {
  experience: "💼", education: "🎓", skills: "💻", projects: "🚀",
  certifications: "🏆", languages: "🌐", objective: "🎯", achievements: "⭐",
  interests: "🎨", publications: "📄",
};

// ── Step: Career Profile ─────────────────────────────────────────────────────
export function StepProfile({ careerProfile, onSelect }) {
  const [pending,   setPending]   = useState(null);   // profileId waiting for conflict resolution
  const [conflicts, setConflicts] = useState([]);     // [{ id, label, keep: bool }]

  const handleProfileClick = (profileId) => {
    const profile        = CAREER_PROFILES[profileId];
    const presetSections = getTemplatePreset(profile.recommendedTemplate)?.sections || [];

    // Sections in the template that are NOT in the profile's visible list
    const conflicting = presetSections
      .filter(s => s.visible && !profile.visibleSections.includes(s.id))
      .map(s => ({ id: s.id, label: s.label, icon: s.icon || SECTION_ICONS[s.id] || "📄", keep: false }));

    if (conflicting.length === 0) {
      // No conflicts — apply immediately
      applyProfile(profileId, []);
    } else {
      setPending(profileId);
      setConflicts(conflicting);
    }
  };

  const applyProfile = (profileId, resolvedConflicts) => {
    const profile        = CAREER_PROFILES[profileId];
    const presetSections = getTemplatePreset(profile.recommendedTemplate)?.sections || [];
    const keptIds        = resolvedConflicts.filter(c => c.keep).map(c => c.id);
    const finalVisible   = [...profile.visibleSections, ...keptIds];

    const ordered = profile.sectionOrder
      .map(id => presetSections.find(s => s.id === id))
      .filter(Boolean);
    const rest = presetSections.filter(s => !profile.sectionOrder.includes(s.id));
    const profileSections = [...ordered, ...rest].map(s => ({
      ...s, visible: finalVisible.includes(s.id),
    }));

    onSelect(profileId, profileSections);
    setPending(null);
    setConflicts([]);
  };

  const toggleKeep = (id) =>
    setConflicts(prev => prev.map(c => c.id === id ? { ...c, keep: !c.keep } : c));

  return (
    <div>
      <SectionHead title="What's your career stage?" subtitle="This shapes your resume structure and template recommendation." />

      {/* Profile cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {Object.values(CAREER_PROFILES).map(p => {
          const active = careerProfile === p.id;
          return (
            <button
              key={p.id} onClick={() => handleProfileClick(p.id)}
              style={{
                padding: "16px 14px", borderRadius: 12, cursor: "pointer", textAlign: "left",
                border: `2px solid ${active ? "#4f46e5" : "#e2e8f0"}`,
                background: active ? "#ede9fe" : "white",
                boxShadow: active ? "0 0 0 4px rgba(79,70,229,.1)" : "0 1px 3px rgba(0,0,0,.05)",
                transition: "all .15s",
              }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "#c7d2fe"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.08)"; } }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,.05)"; } }}
            >
              <div style={{ fontSize: 22, marginBottom: 8 }}>{p.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: active ? "#4f46e5" : "#0f172a", marginBottom: 3 }}>{p.label}</div>
              <div style={{ fontSize: 11, color: "#64748b", lineHeight: 1.5 }}>{p.desc}</div>
            </button>
          );
        })}
      </div>

      {/* ── Conflict resolution dialog ── */}
      {pending && conflicts.length > 0 && (
        <div style={{
          marginTop: 20, background: "#fffbeb",
          border: "1.5px solid #fde68a", borderRadius: 12, padding: "16px 18px",
          animation: "conflictIn .25s cubic-bezier(.22,1,.36,1) both",
        }}>
          <style>{`@keyframes conflictIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }`}</style>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 16 }}>⚠️</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#92400e" }}>
              This template includes sections you may not need
            </span>
          </div>
          <p style={{ fontSize: 12, color: "#78350f", margin: "0 0 14px", lineHeight: 1.5 }}>
            As a <strong>{CAREER_PROFILES[pending]?.label}</strong>, decide which sections to keep:
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            {conflicts.map(c => (
              <div
                key={c.id}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 12px", borderRadius: 8, background: "white",
                  border: `1.5px solid ${c.keep ? "#4f46e5" : "#e2e8f0"}`,
                  transition: "border-color .15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{c.label}</div>
                    <div style={{ fontSize: 11, color: "#94a3b8" }}>
                      {c.keep ? "Will be included" : "Will be hidden"}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    onClick={() => c.keep && toggleKeep(c.id)}
                    style={{
                      padding: "5px 12px", borderRadius: 6, border: "1.5px solid", cursor: "pointer",
                      fontSize: 11, fontWeight: 700, transition: "all .15s",
                      borderColor: !c.keep ? "#dc2626" : "#e2e8f0",
                      background: !c.keep ? "#fee2e2" : "white",
                      color: !c.keep ? "#dc2626" : "#94a3b8",
                    }}
                  >
                    Remove
                  </button>
                  <button
                    onClick={() => !c.keep && toggleKeep(c.id)}
                    style={{
                      padding: "5px 12px", borderRadius: 6, border: "1.5px solid", cursor: "pointer",
                      fontSize: 11, fontWeight: 700, transition: "all .15s",
                      borderColor: c.keep ? "#4f46e5" : "#e2e8f0",
                      background: c.keep ? "#ede9fe" : "white",
                      color: c.keep ? "#4f46e5" : "#94a3b8",
                    }}
                  >
                    Keep
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => { setPending(null); setConflicts([]); }}
              style={{
                flex: 1, padding: "9px", borderRadius: 8, border: "1.5px solid #e2e8f0",
                background: "white", color: "#64748b", cursor: "pointer",
                fontSize: 12, fontWeight: 600, transition: "all .15s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#94a3b8"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#e2e8f0"}
            >
              ← Cancel
            </button>
            <button
              onClick={() => applyProfile(pending, conflicts)}
              style={{
                flex: 2, padding: "9px", borderRadius: 8, border: "none",
                background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
                color: "white", cursor: "pointer",
                fontSize: 12, fontWeight: 700,
                boxShadow: "0 3px 12px rgba(79,70,229,.3)",
                transition: "all .15s",
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 5px 18px rgba(79,70,229,.45)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 3px 12px rgba(79,70,229,.3)"}
            >
              Apply Profile →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Template thumbnail previews (mini resume mockup) ────────────────────────
const TEMPLATE_SWATCHES = {
  Modern:       ["#4f46e5", "#7c3aed", "#0ea5e9", "#059669", "#dc2626", "#d97706"],
  Minimal:      ["#059669", "#0f172a", "#0284c7", "#7c3aed", "#be185d", "#b45309"],
  Professional: ["#1d4ed8", "#0f172a", "#0369a1", "#047857", "#7c3aed", "#b91c1c"],
  Creative:     ["#7c3aed", "#db2777", "#0ea5e9", "#059669", "#f59e0b", "#ef4444"],
  Executive:    ["#111827", "#1d4ed8", "#0f766e", "#7c3aed", "#be185d", "#b45309"],
};

function TemplateThumbnail({ cfg, active, onClick }) {
  const color = cfg.accent;
  const isExec = cfg.id === "executive";
  const isSidebar = ["modern", "professional", "creative"].includes(cfg.id);

  return (
    <div
      onClick={onClick}
      style={{
        cursor: "pointer",
        border: `2.5px solid ${active ? color : "#e2e8f0"}`,
        borderRadius: 6,
        overflow: "hidden",
        background: "#fff",
        transition: "all .18s",
        boxShadow: active ? `0 0 0 3px ${color}30, 0 8px 24px rgba(0,0,0,.12)` : "0 2px 8px rgba(0,0,0,.08)",
        transform: active ? "translateY(-2px)" : "none",
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,.14)"; e.currentTarget.style.transform = "translateY(-2px)"; } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.08)"; e.currentTarget.style.transform = "none"; } }}
    >
      {/* Header strip */}
      {isExec ? (
        <div style={{ borderTop: `4px solid ${color}`, padding: "10px 10px 6px", background: "#fff" }}>
          <div style={{ fontSize: 9, fontWeight: 800, color: "#111", letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>SAANVI PATEL</div>
          <div style={{ fontSize: 6, color: "#888", marginBottom: 6 }}>New Delhi · saanvi@sample.in</div>
          <div style={{ height: 1, background: "#ddd", marginBottom: 6 }} />
        </div>
      ) : isSidebar ? (
        <div style={{ display: "flex", height: 44 }}>
          <div style={{ width: 36, background: color, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 8, gap: 3 }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(255,255,255,.35)" }} />
            <div style={{ width: 20, height: 2, background: "rgba(255,255,255,.5)", borderRadius: 2 }} />
            <div style={{ width: 16, height: 2, background: "rgba(255,255,255,.35)", borderRadius: 2 }} />
          </div>
          <div style={{ flex: 1, padding: "8px 8px 4px", background: "#fff" }}>
            <div style={{ fontSize: 8, fontWeight: 800, color: "#111", marginBottom: 2 }}>SAANVI PATEL</div>
            <div style={{ fontSize: 5.5, color: "#888" }}>New Delhi · saanvi@sample.in</div>
          </div>
        </div>
      ) : (
        <div style={{ background: "#fff", padding: "10px 10px 6px", borderBottom: `2px solid ${color}` }}>
          <div style={{ fontSize: 9, fontWeight: 800, color: "#111", textAlign: "center", marginBottom: 1 }}>SAANVI PATEL</div>
          <div style={{ fontSize: 5.5, color: "#888", textAlign: "center" }}>New Delhi · saanvi@sample.in</div>
        </div>
      )}

      {/* Body lines */}
      <div style={{ padding: "6px 10px 10px", display: "flex", gap: 6 }}>
        {isSidebar ? (
          <>
            <div style={{ width: 26, display: "flex", flexDirection: "column", gap: 3 }}>
              {["SKILLS", "EDUCATION"].map(s => (
                <div key={s}>
                  <div style={{ fontSize: 4.5, fontWeight: 700, color, marginBottom: 2, letterSpacing: .5 }}>{s}</div>
                  <div style={{ height: 1.5, background: "#eee", marginBottom: 2 }} />
                  {[14, 18, 12].map((w, i) => <div key={i} style={{ height: 2, width: w, background: "#ddd", borderRadius: 1, marginBottom: 1.5 }} />)}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
              {["EXPERIENCE", "PROJECTS"].map(s => (
                <div key={s}>
                  <div style={{ fontSize: 4.5, fontWeight: 700, color, marginBottom: 2, letterSpacing: .5 }}>{s}</div>
                  <div style={{ height: 1.5, background: "#eee", marginBottom: 2 }} />
                  {["100%", "80%", "90%", "70%"].map((w, i) => <div key={i} style={{ height: 2, width: w, background: "#ddd", borderRadius: 1, marginBottom: 1.5 }} />)}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
            {["EDUCATION", "PROFESSIONAL SUMMARY", "SKILLS", "WORK HISTORY"].map(s => (
              <div key={s}>
                <div style={{ fontSize: 4.5, fontWeight: 700, color, marginBottom: 2, letterSpacing: .5 }}>{s}</div>
                <div style={{ height: 1, background: "#eee", marginBottom: 2 }} />
                {["100%", "85%", "70%"].map((w, i) => <div key={i} style={{ height: 2, width: w, background: "#ddd", borderRadius: 1, marginBottom: 1.5 }} />)}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Step: Template ───────────────────────────────────────────────────────────
export function StepTemplate({ template, careerProfile, onTemplateChange }) {
  const profile     = CAREER_PROFILES[careerProfile];
  const recommended = profile?.recommendedTemplates || [];
  const [filterCols, setFilterCols] = useState(null); // null | 1 | 2
  const [filterPhoto, setFilterPhoto] = useState(null); // null | true | false

  const filtered = TEMPLATE_CONFIG.filter(cfg => {
    if (filterPhoto === true  && !cfg.defaultDesign?.showPhoto) return false;
    if (filterPhoto === false &&  cfg.defaultDesign?.showPhoto) return false;
    if (filterCols === 1 && cfg.defaultDesign?.layout !== "single") return false;
    if (filterCols === 2 && cfg.defaultDesign?.layout === "single") return false;
    return true;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Page heading */}
      <div style={{ textAlign: "center", padding: "28px 24px 20px", borderBottom: "1px solid #f0f0f0" }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: -0.5 }}>
          Best templates for your career stage
        </h2>
        <p style={{ margin: "6px 0 0", fontSize: 13, color: "#64748b" }}>
          You can always change your template later.
        </p>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Filters sidebar */}
        <div style={{ width: 180, flexShrink: 0, padding: "24px 20px", borderRight: "1px solid #f0f0f0", overflowY: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Filters</span>
            {(filterCols !== null || filterPhoto !== null) && (
              <button
                onClick={() => { setFilterCols(null); setFilterPhoto(null); }}
                style={{ fontSize: 11, color: "#4f46e5", background: "none", border: "none", cursor: "pointer", fontWeight: 600, padding: 0 }}
              >
                Clear filters
              </button>
            )}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: .08, marginBottom: 10 }}>HEADSHOT</div>
            {[{ label: "With photo", val: true }, { label: "Without photo", val: false }].map(({ label, val }) => (
              <label key={label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer", fontSize: 13, color: "#334155" }}>
                <input
                  type="checkbox"
                  checked={filterPhoto === val}
                  onChange={() => setFilterPhoto(filterPhoto === val ? null : val)}
                  style={{ width: 14, height: 14, accentColor: "#4f46e5", cursor: "pointer" }}
                />
                {label}
              </label>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: .08, marginBottom: 10 }}>COLUMNS</div>
            {[{ label: "1 column", val: 1 }, { label: "2 columns", val: 2 }].map(({ label, val }) => (
              <label key={label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer", fontSize: 13, color: "#334155" }}>
                <input
                  type="checkbox"
                  checked={filterCols === val}
                  onChange={() => setFilterCols(filterCols === val ? null : val)}
                  style={{ width: 14, height: 14, accentColor: "#4f46e5", cursor: "pointer" }}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        {/* Template cards grid */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {filtered.map(cfg => {
              const active = template === cfg.label;
              const isRec  = recommended.includes(cfg.label);
              const swatches = TEMPLATE_SWATCHES[cfg.label] || [cfg.accent];
              return (
                <div key={cfg.id} style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {/* Thumbnail */}
                  <div style={{ position: "relative" }}>
                    <TemplateThumbnail cfg={cfg} active={active} onClick={() => onTemplateChange(cfg.label)} />
                    {/* Recommended badge */}
                    {isRec && (
                      <div style={{
                        position: "absolute", bottom: 0, left: 0, right: 0,
                        background: "#f59e0b", color: "#fff",
                        fontSize: 9, fontWeight: 800, textAlign: "center",
                        padding: "5px 0", letterSpacing: .8, textTransform: "uppercase",
                      }}>
                        RECOMMENDED
                      </div>
                    )}
                  </div>
                  {/* Color swatches */}
                  <div style={{ display: "flex", justifyContent: "center", gap: 5, padding: "10px 0 4px" }}>
                    {swatches.map((sw, i) => (
                      <button
                        key={i}
                        onClick={() => onTemplateChange(cfg.label)}
                        title={sw}
                        style={{
                          width: 18, height: 18, borderRadius: "50%", background: sw,
                          border: (active && i === 0) ? `2.5px solid #0f172a` : "2px solid transparent",
                          cursor: "pointer", padding: 0, outline: "none",
                          boxShadow: "0 1px 3px rgba(0,0,0,.2)",
                          transition: "transform .15s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.2)"}
                        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom action bar */}
      <div style={{ borderTop: "1px solid #f0f0f0", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fafafa" }}>
        <span style={{ fontSize: 13, color: "#64748b" }}>
          {template ? <><strong style={{ color: "#0f172a" }}>{template}</strong> selected</> : "No template selected"}
        </span>
      </div>
    </div>
  );
}

// ── Step: Personal ───────────────────────────────────────────────────────────
export function StepPersonal({ resumeData, update, field, setField }) {
  const personal    = resumeData.personal;
  const suggestions = EXPERT_SUGGESTIONS.objective[field] || EXPERT_SUGGESTIONS.objective.default;

  return (
    <div>
      <SectionHead title="Personal details" subtitle="Your contact info and career objective." />
      <div style={{ display: "flex", gap: 10 }}>
        <FIn half label="Full Name *"  value={personal.name}    onChange={v => update("personal", "name", v)}    placeholder="Aarav Kumar" />
        <FIn half label="Email *"      value={personal.email}   onChange={v => update("personal", "email", v)}   placeholder="aarav@email.com" type="email" />
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <FIn half label="Phone"        value={personal.phone}   onChange={v => update("personal", "phone", v)}   placeholder="+91 9876543210" />
        <FIn half label="City"         value={personal.address} onChange={v => update("personal", "address", v)} placeholder="Chennai, TN" />
      </div>
      <FIn label="LinkedIn URL" value={personal.linkedin} onChange={v => update("personal", "linkedin", v)} placeholder="linkedin.com/in/you" />

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Your Field
        </label>
        <select value={field} onChange={e => setField(e.target.value)} style={iStyle}>
          {Object.keys(FIELD_SKILLS).map(f => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      <SuggestionBox
        title="Expert Objective Templates — click to use"
        items={suggestions}
        onPick={text => update("objective", text)}
      />
      <FTa
        label="Career Objective"
        value={resumeData.objective}
        onChange={v => update("objective", v)}
        placeholder="A motivated graduate seeking entry-level roles..."
        rows={3}
      />
    </div>
  );
}

// ── Step: Education ──────────────────────────────────────────────────────────
export function StepEducation({ resumeData, updateList }) {
  const edu = resumeData.education[0] || {};
  return (
    <div>
      <SectionHead title="Education" subtitle="Your highest qualification." />
      <FIn label="Degree / Course"       value={edu.degree}     onChange={v => updateList("education", 0, "degree", v)}     placeholder="B.Tech Computer Science" />
      <FIn label="College / Institution" value={edu.college}    onChange={v => updateList("education", 0, "college", v)}    placeholder="IIT Delhi" />
      <FIn label="University"            value={edu.university} onChange={v => updateList("education", 0, "university", v)} placeholder="Anna University" />
      <div style={{ display: "flex", gap: 10 }}>
        <FIn half label="Year"    value={edu.year}  onChange={v => updateList("education", 0, "year", v)}  placeholder="2025" />
        <FIn half label="CGPA / %" value={edu.grade} onChange={v => updateList("education", 0, "grade", v)} placeholder="8.7 CGPA" />
      </div>
      <SuggestionBox
        title="Coursework suggestions — click to add"
        items={EXPERT_SUGGESTIONS.education.default}
        onPick={text => {
          const cur = resumeData.education[0]?.university || "";
          updateList("education", 0, "university", cur || text);
        }}
      />
    </div>
  );
}

// ── Step: Skills ─────────────────────────────────────────────────────────────
export function StepSkills({ resumeData, addSkill, removeSkill, field }) {
  const [input, setInput]   = useState("");
  const fieldSuggestions    = FIELD_SKILLS[field] || [];
  const expertSoft          = (EXPERT_SUGGESTIONS.skills[field] || EXPERT_SUGGESTIONS.skills.default).soft || [];

  const addTech = skill => {
    if (!skill.trim()) return;
    addSkill("technical", skill);
    setInput("");
  };

  return (
    <div>
      <SectionHead title="Skills" subtitle="Add technical skills relevant to your field." />

      {/* Suggested chips */}
      <div style={{ background: "#f0f9ff", border: "1.5px solid #bae6fd", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#0284c7", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          💡 Suggested for {field}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {fieldSuggestions.map(s => (
            <Chip
              key={s} label={s}
              active={resumeData.skills.technical.includes(s)}
              onClick={() => resumeData.skills.technical.includes(s) ? removeSkill("technical", s) : addTech(s)}
            />
          ))}
        </div>
      </div>

      {/* Custom input */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTech(input)}
          placeholder="Type a skill & press Enter"
          style={{ ...iStyle, flex: 1 }}
          onFocus={e => Object.assign(e.target.style, { borderColor: "#4f46e5", boxShadow: "0 0 0 3px rgba(79,70,229,.1)" })}
          onBlur={e => Object.assign(e.target.style, { borderColor: "#e2e8f0", boxShadow: "none" })}
        />
        <button
          onClick={() => addTech(input)}
          style={{ padding: "9px 16px", background: "#4f46e5", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}
          onMouseEnter={e => e.currentTarget.style.background = "#4338ca"}
          onMouseLeave={e => e.currentTarget.style.background = "#4f46e5"}
        >
          Add
        </button>
      </div>

      {/* Added skills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {resumeData.skills.technical.map(s => (
          <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", background: "#ede9fe", color: "#4f46e5", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
            {s}
            <button onClick={() => removeSkill("technical", s)} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#7c3aed", fontSize: 14, lineHeight: 1, padding: 0 }}>×</button>
          </span>
        ))}
      </div>

      {/* Soft skills */}
      {expertSoft.length > 0 && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#475569", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Soft Skills</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {expertSoft.map(s => (
              <Chip
                key={s} label={s}
                active={resumeData.skills.soft.includes(s)}
                onClick={() => resumeData.skills.soft.includes(s) ? removeSkill("soft", s) : addSkill("soft", s)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Step: Projects ───────────────────────────────────────────────────────────
export function StepProjects({ resumeData, updateList, addItem, field }) {
  const suggestions = EXPERT_SUGGESTIONS.projects[field] || EXPERT_SUGGESTIONS.projects.default;

  const applyProject = proj => {
    const idx    = resumeData.projects.findIndex(p => !p.title);
    const target = idx >= 0 ? idx : resumeData.projects.length - 1;
    updateList("projects", target, "title",       proj.title);
    updateList("projects", target, "tech",        proj.tech);
    updateList("projects", target, "description", proj.description || proj.desc || "");
  };

  return (
    <div>
      <SectionHead title="Projects" subtitle="Showcase what you've built. Projects are your biggest differentiator." />
      <SuggestionBox title="Expert Project Templates — click to fill" items={suggestions} onPick={applyProject} />

      {resumeData.projects.map((proj, i) => (
        <div key={proj.id} style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "14px 16px", marginBottom: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Project #{i + 1}
          </div>
          <FIn label="Title"      value={proj.title}       onChange={v => updateList("projects", i, "title", v)}       placeholder="E-Commerce App" />
          <FIn label="Tech Stack" value={proj.tech}        onChange={v => updateList("projects", i, "tech", v)}        placeholder="React, Node.js, MongoDB" />
          <FTa label="Description" value={proj.description} onChange={v => updateList("projects", i, "description", v)} placeholder="What you built and its impact..." rows={2} />
        </div>
      ))}

      <button
        onClick={() => addItem("projects", { title: "", description: "", tech: "" })}
        style={{ width: "100%", padding: "10px", background: "#f8fafc", color: "#4f46e5", border: "1.5px dashed #c7d2fe", borderRadius: 10, cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all .15s" }}
        onMouseEnter={e => { e.currentTarget.style.background = "#ede9fe"; e.currentTarget.style.borderColor = "#4f46e5"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#c7d2fe"; }}
      >
        + Add Another Project
      </button>
    </div>
  );
}
