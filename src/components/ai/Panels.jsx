import { useEffect, useRef } from "react";
import { Bar }               from "../ui/FormControls";
import { SCORE_BREAKDOWN }   from "../../constants/scoring";
import { appendScoreHistory, loadScoreHistory } from "../../utils/storage";

// ── Sparkline ─────────────────────────────────────────────────────────────────
function Sparkline({ history }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || history.length < 2) return;
    const ctx   = canvas.getContext("2d");
    const W     = canvas.width;
    const H     = canvas.height;
    const pad   = 4;
    const scores = history.map(h => h.score);
    const min   = Math.max(0,   Math.min(...scores) - 5);
    const max   = Math.min(100, Math.max(...scores) + 5);
    const range = max - min || 1;

    const x = (i) => pad + (i / (scores.length - 1)) * (W - pad * 2);
    const y = (v) => H - pad - ((v - min) / range) * (H - pad * 2);

    ctx.clearRect(0, 0, W, H);

    // Fill gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "rgba(0,200,150,.25)");
    grad.addColorStop(1, "rgba(0,200,150,0)");
    ctx.beginPath();
    ctx.moveTo(x(0), y(scores[0]));
    scores.forEach((s, i) => { if (i > 0) ctx.lineTo(x(i), y(s)); });
    ctx.lineTo(x(scores.length - 1), H);
    ctx.lineTo(x(0), H);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(x(0), y(scores[0]));
    scores.forEach((s, i) => { if (i > 0) ctx.lineTo(x(i), y(s)); });
    ctx.strokeStyle = "#00c896";
    ctx.lineWidth   = 1.5;
    ctx.lineJoin    = "round";
    ctx.stroke();

    // Last dot
    const lx = x(scores.length - 1);
    const ly = y(scores[scores.length - 1]);
    ctx.beginPath();
    ctx.arc(lx, ly, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#00c896";
    ctx.fill();
  }, [history]);

  if (history.length < 2) return null;

  const first = history[0].score;
  const last  = history[history.length - 1].score;
  const delta = last - first;

  return (
    <div style={{ marginTop: 12, padding: "10px 12px", background: "#111114", borderRadius: 10, border: "1px solid #1f1f23" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <span style={{ fontSize: 10, color: "#444", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em" }}>
          Score History
        </span>
        <span style={{ fontSize: 11, fontWeight: 700, color: delta >= 0 ? "#00c896" : "#ef4444" }}>
          {delta >= 0 ? "+" : ""}{delta} pts
        </span>
      </div>
      <canvas ref={canvasRef} width={260} height={44} style={{ width: "100%", height: 44, display: "block" }} />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 10, color: "#333" }}>{first}</span>
        <span style={{ fontSize: 10, color: "#00c896", fontWeight: 700 }}>{last}</span>
      </div>
    </div>
  );
}

// ── Score Panel ───────────────────────────────────────────────────────────────
export function ScorePanel({ score: { score, breakdown, suggestions }, resumeId }) {
  const c   = score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
  const lbl = score >= 80 ? "Excellent" : score >= 65 ? "Good" : score >= 45 ? "Fair" : "Needs Work";
  const circumference = 2 * Math.PI * 28;

  // Persist score and load history
  useEffect(() => {
    if (resumeId) appendScoreHistory(resumeId, score);
  }, [score, resumeId]);

  const history = resumeId ? loadScoreHistory(resumeId) : [];

  return (
    <div className="animate-fade-up">
      {/* Score ring card */}
      <div style={{ textAlign: "center", padding: "20px 16px 16px", background: `${c}0a`, borderRadius: 12, marginBottom: 16, border: `1.5px solid ${c}25` }}>
        <div style={{ position: "relative", width: 72, height: 72, margin: "0 auto 12px" }}>
          <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="36" cy="36" r="28" fill="none" stroke="#e2e8f0" strokeWidth="5" />
            <circle cx="36" cy="36" r="28" fill="none" stroke={c} strokeWidth="5"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - score / 100)}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset .8s ease" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: c, lineHeight: 1 }}>{score}</span>
          </div>
        </div>
        <div style={{ fontSize: 11, color: "#64748b" }}>out of 100</div>
        <div style={{ fontWeight: 700, color: c, marginTop: 4, fontSize: 14 }}>{lbl}</div>
        <div style={{ height: 4, background: "#e2e8f0", borderRadius: 4, marginTop: 10, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${score}%`, background: c, borderRadius: 4, transition: "width .8s ease" }} />
        </div>
      </div>

      {/* Sparkline */}
      <Sparkline history={history} />

      {/* Breakdown */}
      <div style={{ marginBottom: 14, marginTop: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#475569", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Score Breakdown
        </div>
        {SCORE_BREAKDOWN.map(item => {
          const val = breakdown[item.key] || 0;
          const pct = Math.round((val / item.max) * 100);
          const c2  = pct >= 75 ? "#10b981" : pct >= 40 ? "#f59e0b" : "#ef4444";
          return (
            <div key={item.key} style={{ marginBottom: 9 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "#475569" }}>{item.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: c2 }}>{val}/{item.max}</span>
              </div>
              <Bar value={val} max={item.max} />
            </div>
          );
        })}
      </div>

      {/* Tips */}
      {suggestions.length > 0 && (
        <div style={{ background: "#fff7ed", border: "1.5px solid #fed7aa", borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#c2410c", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            💡 Top Improvement Tips
          </div>
          {suggestions.map((s, i) => (
            <div key={i} style={{ fontSize: 12, color: "#7c2d12", marginBottom: 6, lineHeight: 1.6, display: "flex", gap: 6 }}>
              <span style={{ color: "#f97316", flexShrink: 0 }}>→</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── ATS Panel ─────────────────────────────────────────────────────────────────
export function ATSPanel({ ats: { score, issues, passed } }) {
  const c   = score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
  const lbl = score >= 75 ? "ATS Friendly" : score >= 50 ? "Moderate Compatibility" : "Low Score — Fix Issues";
  const circumference = 2 * Math.PI * 28;

  return (
    <div className="animate-fade-up">
      <div style={{ textAlign: "center", padding: "20px 16px 16px", background: `${c}0a`, borderRadius: 12, marginBottom: 16, border: `1.5px solid ${c}25` }}>
        <div style={{ position: "relative", width: 72, height: 72, margin: "0 auto 12px" }}>
          <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="36" cy="36" r="28" fill="none" stroke="#e2e8f0" strokeWidth="5" />
            <circle cx="36" cy="36" r="28" fill="none" stroke={c} strokeWidth="5"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - score / 100)}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset .8s ease" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: c }}>{score}%</span>
          </div>
        </div>
        <div style={{ fontSize: 11, color: "#64748b" }}>ATS Compatibility</div>
        <div style={{ fontWeight: 700, color: c, marginTop: 4, fontSize: 13 }}>{lbl}</div>
        <div style={{ height: 4, background: "#e2e8f0", borderRadius: 4, marginTop: 10, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${score}%`, background: c, borderRadius: 4, transition: "width .8s ease" }} />
        </div>
      </div>

      {passed.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#059669", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            ✓ Checks Passed
          </div>
          {passed.map((p, i) => (
            <div key={i} style={{ fontSize: 12, color: "#065f46", marginBottom: 5, display: "flex", gap: 7, alignItems: "flex-start" }}>
              <span style={{ color: "#10b981", flexShrink: 0, fontWeight: 700 }}>✓</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      )}

      {issues.length > 0 && (
        <div style={{ background: "#fef2f2", border: "1.5px solid #fecaca", borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#dc2626", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            ⚠ Issues to Fix
          </div>
          {issues.map((issue, i) => (
            <div key={i} style={{ fontSize: 12, color: "#7f1d1d", marginBottom: 6, display: "flex", gap: 7, alignItems: "flex-start", lineHeight: 1.5 }}>
              <span style={{ flexShrink: 0, color: "#ef4444" }}>→</span>
              <span>{issue}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Keyword Gap Panel ─────────────────────────────────────────────────────────
export function KeywordGapPanel({ gap: { matched, missing, matchPct } }) {
  const c = matchPct >= 70 ? "#10b981" : matchPct >= 40 ? "#f59e0b" : "#ef4444";

  return (
    <div style={{ animation: "lpFadeIn .3s both" }}>
      {/* Match % bar */}
      <div style={{ padding: "14px 16px", background: `${c}0a`, borderRadius: 12, marginBottom: 14, border: `1.5px solid ${c}25` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#e8eaf0" }}>Keyword Match</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: c }}>{matchPct}%</span>
        </div>
        <div style={{ height: 6, background: "#1f1f23", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${matchPct}%`, background: c, borderRadius: 4, transition: "width .6s ease" }} />
        </div>
        <div style={{ fontSize: 11, color: "#555", marginTop: 6 }}>
          {matched.length} of {matched.length + missing.length} keywords found in your resume
        </div>
      </div>

      {/* Missing keywords */}
      {missing.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".05em" }}>
            ✗ Missing Keywords — add these to your resume
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {missing.map((kw, i) => (
              <span key={i} style={{
                padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                background: "#1f1014", color: "#f87171", border: "1px solid #3f1f1f",
              }}>
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Matched keywords */}
      {matched.length > 0 && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#10b981", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".05em" }}>
            ✓ Keywords Already Present
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {matched.slice(0, 15).map((kw, i) => (
              <span key={i} style={{
                padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                background: "#0a1f18", color: "#34d399", border: "1px solid #1a3f2f",
              }}>
                {kw}
              </span>
            ))}
            {matched.length > 15 && (
              <span style={{ fontSize: 11, color: "#444", padding: "3px 6px" }}>+{matched.length - 15} more</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
