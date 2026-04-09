import { useState } from "react";
import { FInput, FTextarea, inputStyle } from "../ui/FormControls";
import { FIELD_SKILLS } from "../../constants";

const STEPS = ["Personal", "Education", "Skills", "Projects"];

function StepIndicator({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: "16px 20px 14px" }}>
      {STEPS.map((label, i) => {
        const done   = i < current;
        const active = i === current;
        return (
          <div key={label} style={{ display: "flex", alignItems: "center" }}>
            {i > 0 && (
              <div style={{ width: 24, height: 2, background: done ? "#4f46e5" : "#e2e8f0", borderRadius: 1, transition: "background .3s" }} />
            )}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{
                width: 26, height: 26, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700,
                background: done ? "#4f46e5" : active ? "#ede9fe" : "#f1f5f9",
                color:      done ? "white"   : active ? "#4f46e5" : "#94a3b8",
                border:     active ? "2px solid #4f46e5" : "2px solid transparent",
                boxShadow:  active ? "0 0 0 3px rgba(79,70,229,.15)" : "none",
                transition: "all .2s",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, color: active ? "#4f46e5" : "#94a3b8", whiteSpace: "nowrap" }}>
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const SLabel = ({ children }) => (
  <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>{children}</div>
);

export default function OnboardingForm({
  resumeData, update, updateList, addItem,
  addSkill, removeSkill, field, setField,
  onDone, inline = false,
}) {
  const [step, setStep]           = useState(0);
  const [skillInput, setSkillInput] = useState("");
  const personal  = resumeData.personal;
  const edu       = resumeData.education[0] || {};
  const suggested = FIELD_SKILLS[field] || [];

  const canNext = () => step === 0 ? !!(personal.name?.trim() && personal.email?.trim()) : true;
  const next    = () => { if (step < STEPS.length - 1) setStep(s => s + 1); };
  const back    = () => setStep(s => s - 1);

  const body = (
    <>
      <StepIndicator current={step} />

      {/* Divider */}
      <div style={{ height: 1, background: "#f1f5f9", flexShrink: 0 }} />

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 8px" }}>

        {step === 0 && (
          <div>
            <SLabel>Personal Information</SLabel>
            <FInput label="Full Name *"    value={personal.name}    onChange={v => update("personal", "name", v)}    placeholder="Aarav Kumar" />
            <FInput label="Email *"        value={personal.email}   onChange={v => update("personal", "email", v)}   placeholder="aarav@email.com" type="email" />
            <FInput label="Phone"          value={personal.phone}   onChange={v => update("personal", "phone", v)}   placeholder="+91 9876543210" type="tel" />
            <FInput label="City / Address" value={personal.address} onChange={v => update("personal", "address", v)} placeholder="Chennai, Tamil Nadu" />
            <FInput label="LinkedIn URL"   value={personal.linkedin} onChange={v => update("personal", "linkedin", v)} placeholder="linkedin.com/in/you" />
            <FTextarea label="Career Objective" value={resumeData.objective} onChange={v => update("objective", v)}
              placeholder="A motivated graduate seeking entry-level software development roles..." rows={3} />
          </div>
        )}

        {step === 1 && (
          <div>
            <SLabel>Education</SLabel>
            <FInput label="Degree / Course"       value={edu.degree}     onChange={v => updateList("education", 0, "degree", v)}     placeholder="B.Tech Computer Science" />
            <FInput label="College / Institution" value={edu.college}    onChange={v => updateList("education", 0, "college", v)}    placeholder="IIT Delhi" />
            <FInput label="University"            value={edu.university} onChange={v => updateList("education", 0, "university", v)} placeholder="Anna University" />
            <div style={{ display: "flex", gap: 10 }}>
              <FInput half label="Year"     value={edu.year}  onChange={v => updateList("education", 0, "year", v)}  placeholder="2025" />
              <FInput half label="CGPA / %" value={edu.grade} onChange={v => updateList("education", 0, "grade", v)} placeholder="8.7 CGPA" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <SLabel>Skills</SLabel>

            {/* Field selector */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Your Field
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

            {/* Suggested */}
            {suggested.length > 0 && (
              <div style={{ background: "#f0f9ff", border: "1.5px solid #bae6fd", borderRadius: 8, padding: "10px 12px", marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0284c7", marginBottom: 7 }}>💡 Suggested</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {suggested.map(s => {
                    const active = resumeData.skills.technical.includes(s);
                    return (
                      <button
                        key={s}
                        onClick={() => addSkill("technical", s)}
                        disabled={active}
                        style={{
                          padding: "3px 9px", fontSize: 11, fontWeight: 600, borderRadius: 20, cursor: active ? "default" : "pointer",
                          border: `1.5px solid ${active ? "#0284c7" : "#bae6fd"}`,
                          background: active ? "#0284c7" : "white",
                          color: active ? "white" : "#0284c7",
                        }}
                      >
                        {active ? "✓ " : "+ "}{s}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom skill input */}
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Technical Skills
            </label>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <input
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") { addSkill("technical", skillInput); setSkillInput(""); } }}
                placeholder="Type skill & Enter"
                style={{ ...inputStyle, flex: 1 }}
                onFocus={e => Object.assign(e.target.style, { borderColor: "#4f46e5", boxShadow: "0 0 0 3px rgba(79,70,229,.1)" })}
                onBlur={e => Object.assign(e.target.style, { borderColor: "#e2e8f0", boxShadow: "none" })}
              />
              <button
                onClick={() => { addSkill("technical", skillInput); setSkillInput(""); }}
                style={{ padding: "0 14px", height: 38, background: "#4f46e5", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700, flexShrink: 0 }}
              >
                Add
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {resumeData.skills.technical.map(s => (
                <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", background: "#ede9fe", color: "#4f46e5", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                  {s}
                  <button onClick={() => removeSkill("technical", s)} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#7c3aed", padding: 0, fontSize: 14, lineHeight: 1 }}>×</button>
                </span>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 6 }}>
              <SLabel>Projects</SLabel>
              <span style={{ fontSize: 11, color: "#94a3b8" }}>(optional)</span>
            </div>
            <p style={{ fontSize: 12, color: "#64748b", marginBottom: 14, marginTop: -4 }}>Add a project to boost your resume score.</p>
            {resumeData.projects.map((proj, i) => (
              <div key={proj.id} style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "12px 14px", marginBottom: 12 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Project #{i + 1}</div>
                <FInput label="Project Title" value={proj.title}       onChange={v => updateList("projects", i, "title", v)}       placeholder="E-Commerce App" />
                <FInput label="Tech Stack"    value={proj.tech}        onChange={v => updateList("projects", i, "tech", v)}        placeholder="React, Node.js, MongoDB" />
                <FTextarea label="Description" value={proj.description} onChange={v => updateList("projects", i, "description", v)} placeholder="What you built and its impact..." rows={2} />
              </div>
            ))}
            <button
              onClick={() => addItem("projects", { title: "", description: "", tech: "" })}
              style={{ width: "100%", padding: "9px 16px", background: "#f8fafc", color: "#4f46e5", border: "1.5px dashed #c7d2fe", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all .15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#ede9fe"; e.currentTarget.style.borderColor = "#4f46e5"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#c7d2fe"; }}
            >
              + Add Another Project
            </button>
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div style={{ padding: "12px 20px", background: "#fafafa", borderTop: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexShrink: 0 }}>
        {step > 0 ? (
          <button
            onClick={back}
            style={{ padding: "8px 16px", background: "white", border: "1.5px solid #e2e8f0", color: "#475569", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all .15s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#cbd5e1"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#e2e8f0"}
          >
            ← Back
          </button>
        ) : (
          <button
            onClick={onDone}
            style={{ padding: "8px 16px", background: "white", border: "1.5px solid #e2e8f0", color: "#94a3b8", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 500 }}
          >
            Skip →
          </button>
        )}

        {step < STEPS.length - 1 ? (
          <button
            onClick={next}
            disabled={!canNext()}
            style={{
              padding: "8px 20px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: "none",
              cursor: canNext() ? "pointer" : "not-allowed",
              background: canNext() ? "#4f46e5" : "#e2e8f0",
              color:      canNext() ? "white"   : "#94a3b8",
              boxShadow:  canNext() ? "0 2px 8px rgba(79,70,229,.25)" : "none",
              transition: "all .15s",
            }}
          >
            Next →
          </button>
        ) : (
          <button
            onClick={onDone}
            style={{ padding: "8px 20px", background: "#059669", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700, boxShadow: "0 2px 8px rgba(5,150,105,.25)" }}
          >
            Start Editing →
          </button>
        )}
      </div>
    </>
  );

  if (inline) return <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>{body}</div>;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, background: "rgba(0,0,0,.45)", backdropFilter: "blur(4px)" }}>
      <div className="animate-scale-in" style={{ background: "white", borderRadius: 16, boxShadow: "0 24px 80px rgba(0,0,0,.3)", width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", maxHeight: "90vh" }}>
        {body}
      </div>
    </div>
  );
}
