import { useState } from "react";

export default function TopNav({
  score, canUndo, canRedo, undo, redo, reset,
  setShowTemplateModal, setShowLayoutBuilder, setShowAddSection,
  setPage,
  resumeCount, activeResumeName, onOpenResumeManager,
  pdfLoading, downloadPDF,
  downloadDOCX, docxLoading,
  onShareLink, shareCopied,
  setFullScreenPreview,
}) {
  const sc         = score.score;
  const scoreColor = sc >= 75 ? "#00c896" : sc >= 50 ? "#f59e0b" : "#ef4444";
  const circumference = 2 * Math.PI * 8.5;

  const navItems = [
    { label: "Template",  icon: "⬡", action: () => setShowTemplateModal(true) },
    { label: "Layout",    icon: "⊞", action: () => setShowLayoutBuilder(true)  },
    { label: "Section",   icon: "⊕", action: () => setShowAddSection(true)     },
    { label: activeResumeName ? activeResumeName : "Resumes", icon: "📄", action: onOpenResumeManager },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

        .tn-root {
          height: 56px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          padding: 0 18px;
          gap: 6px;
          background: #080809;
          border-bottom: 1px solid #1a1a1e;
          font-family: 'DM Sans', system-ui, sans-serif;
          position: relative;
          z-index: 50;
        }

        .tn-logo {
          font-size: 18px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -.04em;
          font-family: 'Syne', sans-serif;
          margin-right: 6px;
          white-space: nowrap;
        }
        .tn-logo em {
          color: #00c896;
          font-style: normal;
          position: relative;
        }

        .tn-divider {
          width: 1px;
          height: 20px;
          background: #1f1f24;
          flex-shrink: 0;
          margin: 0 6px;
        }

        .tn-nav-btn {
          font-size: 12px;
          padding: 6px 13px;
          border-radius: 8px;
          cursor: pointer;
          border: 1.5px solid #1e1e22;
          background: #111113;
          color: #888;
          font-family: 'DM Sans', inherit;
          font-weight: 600;
          transition: all .15s;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 5px;
          letter-spacing: .01em;
        }
        .tn-nav-btn:hover {
          background: #1a1a1e;
          border-color: #2e2e34;
          color: #ddd;
        }
        .tn-nav-btn.resume-btn {
          border-color: rgba(99,102,241,.25);
          background: rgba(99,102,241,.06);
          color: #818cf8;
          max-width: 140px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .tn-nav-btn.resume-btn:hover {
          background: rgba(99,102,241,.12);
          border-color: rgba(99,102,241,.4);
          color: #a5b4fc;
        }

        .tn-spacer { flex: 1; }

        .tn-hist-group {
          display: flex;
          align-items: center;
          background: #111113;
          border: 1.5px solid #1e1e22;
          border-radius: 9px;
          overflow: hidden;
        }
        .tn-hist-btn {
          width: 32px; height: 32px;
          border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          background: transparent;
          color: rgba(255,255,255,.35);
          flex-shrink: 0;
          transition: all .15s;
        }
        .tn-hist-btn + .tn-hist-btn {
          border-left: 1px solid #1e1e22;
        }
        .tn-hist-btn:not(:disabled):hover {
          background: rgba(255,255,255,.07);
          color: rgba(255,255,255,.8);
        }
        .tn-hist-btn:disabled { opacity: .2; cursor: default; }
        .tn-hist-btn.danger:not(:disabled):hover {
          background: rgba(239,68,68,.12);
          color: rgba(239,68,68,.75);
        }

        .tn-ats-wrap {
          display: flex; align-items: center; gap: 9px;
          background: #111113;
          border: 1.5px solid #1e1e22;
          border-radius: 9px;
          padding: 5px 13px 5px 9px;
          transition: border-color .2s;
        }
        .tn-ats-wrap:hover { border-color: #2e2e34; }
        .tn-ats-pct {
          font-size: 13px; font-weight: 800;
          font-family: 'Syne', sans-serif;
          letter-spacing: -.02em;
        }
        .tn-ats-label { font-size: 10px; color: #444; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; }

        .tn-btn-docx {
          font-size: 12px; padding: 7px 14px; border-radius: 8px; cursor: pointer;
          border: 1.5px solid #1e1e22; background: #111113; color: #818cf8;
          font-weight: 700; font-family: 'DM Sans', inherit;
          transition: all .15s; white-space: nowrap;
        }
        .tn-btn-docx:hover:not(:disabled) { background: rgba(99,102,241,.1); border-color: rgba(99,102,241,.3); }
        .tn-btn-docx:disabled { opacity: .4; cursor: default; }

        .tn-btn-share {
          font-size: 12px; padding: 7px 14px; border-radius: 8px; cursor: pointer;
          border: 1.5px solid #1e1e22; background: #111113; color: #888;
          font-weight: 600; font-family: 'DM Sans', inherit;
          transition: all .15s; white-space: nowrap;
        }
        .tn-btn-share:hover { background: #1a1a1e; border-color: #2e2e34; color: #ddd; }

          font-size: 12px; padding: 7px 15px; border-radius: 8px; cursor: pointer;
          border: 1.5px solid #1e1e22; background: #111113; color: #888;
          font-family: 'DM Sans', inherit; font-weight: 600;
          transition: all .15s; white-space: nowrap;
        }
        .tn-btn-preview:hover {
          background: #1a1a1e; border-color: #2e2e34; color: #ddd;
        }

        .tn-btn-pdf {
          font-size: 12px; padding: 7px 18px; border-radius: 8px; cursor: pointer;
          border: none;
          background: #00c896;
          color: #000;
          font-weight: 800;
          font-family: 'DM Sans', inherit;
          transition: all .15s;
          white-space: nowrap;
          box-shadow: 0 2px 12px rgba(0,200,150,.25);
          letter-spacing: .01em;
        }
        .tn-btn-pdf:hover:not(:disabled) {
          background: #00dba6;
          box-shadow: 0 4px 18px rgba(0,200,150,.4);
          transform: translateY(-1px);
        }
        .tn-btn-pdf:disabled { opacity: .45; cursor: default; box-shadow: none; transform: none; }

        .tn-home-btn {
          font-size: 12px; padding: 7px 14px; border-radius: 8px; cursor: pointer;
          border: 1.5px solid #1e1e22; background: transparent; color: #555;
          font-family: 'DM Sans', inherit; font-weight: 600;
          transition: all .15s;
        }
        .tn-home-btn:hover { color: #999; background: #111113; border-color: #2e2e34; }
      `}</style>

      <header className="tn-root">
        {/* Logo */}
        <div className="tn-logo">Smart<em>Resume</em></div>

        <div className="tn-divider" />

        {/* Nav items */}
        {navItems.map((b, idx) => (
          <button
            key={b.label}
            className={`tn-nav-btn ${idx === navItems.length - 1 ? "resume-btn" : ""}`}
            onClick={b.action}
            title={b.label}
          >
            <span style={{ fontSize: 11 }}>{b.icon}</span>
            {b.label}
          </button>
        ))}

        <div className="tn-divider" />

        {/* History controls */}
        <div className="tn-hist-group">
          <button className="tn-hist-btn" onClick={undo} disabled={!canUndo} title="Undo"><UndoIcon /></button>
          <button className="tn-hist-btn" onClick={redo} disabled={!canRedo} title="Redo"><RedoIcon /></button>
          <button className="tn-hist-btn danger" onClick={() => { if (confirm("Reset all resume data?")) reset(); }} title="Reset">
            <ResetIcon />
          </button>
        </div>

        <div className="tn-spacer" />

        {/* ATS Score ring */}
        <div className="tn-ats-wrap">
          <svg width="24" height="24" viewBox="0 0 22 22">
            <circle cx="11" cy="11" r="8.5" fill="none" stroke="#1e1e22" strokeWidth="3"/>
            <circle cx="11" cy="11" r="8.5" fill="none" stroke={scoreColor} strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - sc / 100)}
              strokeLinecap="round" transform="rotate(-90 11 11)"
              style={{ transition: "stroke-dashoffset .6s ease" }}
            />
          </svg>
          <div>
            <div className="tn-ats-pct" style={{ color: scoreColor }}>{sc}%</div>
            <div className="tn-ats-label">ATS score</div>
          </div>
        </div>

        <button className="tn-btn-share" onClick={onShareLink} title="Copy shareable link">
          {shareCopied ? "✓ Copied!" : "🔗 Share"}
        </button>

        <button className="tn-btn-docx" onClick={downloadDOCX} disabled={docxLoading} title="Export as Word document">
          {docxLoading ? "Saving…" : "⬇ DOCX"}
        </button>

        <button className="tn-btn-preview" onClick={() => setFullScreenPreview(true)}>
          👁 Preview
        </button>

        <button className="tn-btn-pdf" onClick={downloadPDF} disabled={pdfLoading}>
          {pdfLoading ? "Saving…" : "↓ Export PDF"}
        </button>

        <div className="tn-divider" />

        <button className="tn-home-btn" onClick={() => setPage("landing")}>Home</button>
      </header>
    </>
  );
}

/* ── Inline SVG Icons ───────────────────────────────────────────────── */
function UndoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 4.5h6.5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4.5 2 2 4.5 4.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function RedoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M12 4.5H5.5a3.5 3.5 0 0 0 0 7H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.5 2 12 4.5 9.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function ResetIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1.5 7a5.5 5.5 0 1 0 1.1-3.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M1.5 2.5v3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}