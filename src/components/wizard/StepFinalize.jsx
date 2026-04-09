import { calcScore } from "../../utils/scoring";

const CHECKLIST = [
  ["Name & Email",      d => !!(d.personal.name && d.personal.email)],
  ["Career Objective",  d => !!d.objective],
  ["Education",         d => !!d.education[0]?.degree],
  ["Skills added",      d => d.skills.technical.length > 0],
  ["At least 1 project",d => !!d.projects[0]?.title],
  ["Phone number",      d => !!d.personal.phone],
];

export default function StepFinalize({ resumeData, template, onDownload, onDone }) {
  const { score: pct } = calcScore(resumeData);
  const scoreColor     = pct >= 80 ? "#059669" : pct >= 50 ? "#d97706" : "#dc2626";
  const completedCount = CHECKLIST.filter(([, fn]) => fn(resumeData)).length;
  const circumference  = 2 * Math.PI * 26;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

      {/* Heading */}
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", margin: "0 0 5px", letterSpacing: "-0.02em" }}>
          Your resume is ready!
        </h2>
        <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
          Review it on the right, then download or open the full editor.
        </p>
      </div>

      {/* Score card */}
      <div style={{
        background: `linear-gradient(135deg, ${scoreColor}08, ${scoreColor}14)`,
        border: `1.5px solid ${scoreColor}30`,
        borderRadius: 12, padding: "16px 18px",
        display: "flex", alignItems: "center", gap: 16,
      }}>
        {/* Ring */}
        <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0 }}>
          <svg width="64" height="64" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="32" cy="32" r="26" fill="none" stroke="#e2e8f0" strokeWidth="5" />
            <circle
              cx="32" cy="32" r="26" fill="none"
              stroke={scoreColor} strokeWidth="5"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - pct / 100)}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset .8s ease" }}
            />
          </svg>
          <div style={{
            position: "absolute", inset: 0, display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 14, fontWeight: 800, color: scoreColor,
          }}>
            {pct}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>
            Resume Score: {pct}/100
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
            {completedCount}/6 sections filled · {template} template
          </div>
          {pct < 70 && (
            <div style={{ fontSize: 11, color: "#d97706", marginTop: 5, fontWeight: 600 }}>
              💡 Add more details in the editor to boost your score
            </div>
          )}
        </div>
      </div>

      {/* Checklist */}
      <div style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "14px 16px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#475569", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Completion Checklist
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {CHECKLIST.map(([label, fn]) => {
            const done = fn(resumeData);
            return (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{
                  width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                  background: done ? "#059669" : "#f1f5f9",
                  border: `1.5px solid ${done ? "#059669" : "#e2e8f0"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 9, color: done ? "white" : "#94a3b8",
                  transition: "all .2s",
                }}>
                  {done ? "✓" : ""}
                </div>
                <span style={{ fontSize: 12, color: done ? "#0f172a" : "#94a3b8", fontWeight: done ? 500 : 400 }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <button
        onClick={onDownload}
        style={{
          width: "100%", padding: "13px", border: "none", borderRadius: 10, cursor: "pointer",
          fontSize: 14, fontWeight: 700, color: "white",
          background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
          boxShadow: "0 4px 16px rgba(79,70,229,.35)",
          transition: "box-shadow .15s, transform .15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 6px 22px rgba(79,70,229,.45)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(79,70,229,.35)"; e.currentTarget.style.transform = ""; }}
      >
        ↓ Download PDF
      </button>

      <button
        onClick={onDone}
        style={{
          width: "100%", padding: "13px", background: "white",
          color: "#4f46e5", border: "1.5px solid #c7d2fe", borderRadius: 10,
          cursor: "pointer", fontSize: 14, fontWeight: 600,
          transition: "background .15s, border-color .15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#f5f3ff"; e.currentTarget.style.borderColor = "#4f46e5"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#c7d2fe"; }}
      >
        Open Full Editor →
      </button>
    </div>
  );
}
