import { useState } from "react";
import { inputStyle, SecTitle } from "../ui/FormControls";
import { FIELD_SKILLS, SOFT_SKILLS_LIST } from "../../constants";

const AddRow = ({ value, onChange, onKeyDown, onAdd, placeholder, color = "#4f46e5" }) => (
  <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
    <input
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      style={{ ...inputStyle, flex: 1 }}
      onFocus={e => Object.assign(e.target.style, { borderColor: color, boxShadow: `0 0 0 3px ${color}18` })}
      onBlur={e => Object.assign(e.target.style, { borderColor: "#e2e8f0", boxShadow: "none" })}
    />
    <button
      onClick={onAdd}
      style={{
        padding: "0 16px",
        height: 38,
        background: color,
        color: "white",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        fontSize: 12,
        fontWeight: 700,
        whiteSpace: "nowrap",
        flexShrink: 0,
        transition: "opacity .15s",
      }}
      onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
      onMouseLeave={e => e.currentTarget.style.opacity = "1"}
    >
      Add
    </button>
  </div>
);

const Chip = ({ label, onRemove, bg, color }) => (
  <span style={{
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    padding: "4px 10px",
    background: bg,
    color,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    lineHeight: 1,
  }}>
    {label}
    <button
      onClick={onRemove}
      style={{ border: "none", background: "transparent", cursor: "pointer", color, padding: 0, fontSize: 14, lineHeight: 1, display: "flex", alignItems: "center" }}
    >
      ×
    </button>
  </span>
);

export default function SkillsTab({ skills, addSkill, removeSkill, field, setField }) {
  const [skillInput, setSkillInput] = useState("");
  const [softInput,  setSoftInput]  = useState("");
  const suggested = FIELD_SKILLS[field] || [];

  const handleAddTechnical = (s = skillInput) => {
    if (!s.trim()) return;
    addSkill("technical", s.trim());
    setSkillInput("");
  };

  const handleAddSoft = (s = softInput) => {
    if (!s.trim()) return;
    addSkill("soft", s.trim());
    setSoftInput("");
  };

  return (
    <div>
      <SecTitle>Skills</SecTitle>

      {/* Field selector */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Your Field of Study
        </label>
        <select
          value={field}
          onChange={e => setField(e.target.value)}
          style={{ ...inputStyle }}
          onFocus={e => Object.assign(e.target.style, { borderColor: "#4f46e5", boxShadow: "0 0 0 3px rgba(79,70,229,.1)" })}
          onBlur={e => Object.assign(e.target.style, { borderColor: "#e2e8f0", boxShadow: "none" })}
        >
          {Object.keys(FIELD_SKILLS).map(f => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      {/* Suggested chips */}
      <div style={{ background: "#f0f9ff", border: "1.5px solid #bae6fd", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#0284c7", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          💡 Suggested for {field}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {suggested.map(s => {
            const active = skills.technical.includes(s);
            return (
              <button
                key={s}
                onClick={() => active ? removeSkill("technical", s) : addSkill("technical", s)}
                style={{
                  padding: "4px 10px",
                  fontSize: 11,
                  fontWeight: 600,
                  borderRadius: 20,
                  cursor: "pointer",
                  border: `1.5px solid ${active ? "#0284c7" : "#bae6fd"}`,
                  background: active ? "#0284c7" : "white",
                  color: active ? "white" : "#0284c7",
                  transition: "all .15s",
                }}
              >
                {active ? "✓ " : "+ "}{s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Technical skills */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Technical Skills
        </label>
        <AddRow
          value={skillInput}
          onChange={e => setSkillInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAddTechnical()}
          onAdd={handleAddTechnical}
          placeholder="Type skill & press Enter"
          color="#4f46e5"
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {skills.technical.map(s => (
            <Chip key={s} label={s} onRemove={() => removeSkill("technical", s)} bg="#ede9fe" color="#4f46e5" />
          ))}
        </div>
      </div>

      {/* Soft skills */}
      <div>
        <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Soft Skills
        </label>
        <AddRow
          value={softInput}
          onChange={e => setSoftInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAddSoft()}
          onAdd={handleAddSoft}
          placeholder="Type soft skill & press Enter"
          color="#059669"
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
          {skills.soft.map(s => (
            <Chip key={s} label={s} onRemove={() => removeSkill("soft", s)} bg="#dcfce7" color="#059669" />
          ))}
        </div>

        {/* Quick-add soft skills */}
        <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>Quick add:</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {SOFT_SKILLS_LIST.filter(s => !skills.soft.includes(s)).slice(0, 8).map(s => (
            <button
              key={s}
              onClick={() => addSkill("soft", s)}
              style={{
                padding: "3px 9px",
                fontSize: 11,
                border: "1px solid #d1fae5",
                borderRadius: 20,
                cursor: "pointer",
                background: "white",
                color: "#059669",
                transition: "all .15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#dcfce7"; e.currentTarget.style.borderColor = "#059669"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#d1fae5"; }}
            >
              + {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
