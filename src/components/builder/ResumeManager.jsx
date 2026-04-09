import { useState } from "react";

const TEMPLATE_ICONS = {
  Modern:       { icon: "⬡", color: "#6366f1" },
  Minimal:      { icon: "▭", color: "#94a3b8" },
  Professional: { icon: "◈", color: "#3b82f6" },
  Creative:     { icon: "◉", color: "#ec4899" },
  Executive:    { icon: "◆", color: "#f59e0b" },
};

export default function ResumeManager({ resumes, activeId, onSwitch, onCreate, onDelete, onDuplicate, onRename, onClose }) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName]   = useState("");

  const startEdit  = (r) => { setEditingId(r.id); setEditName(r.name); };
  const commitEdit = () => { if (editName.trim()) onRename(editingId, editName.trim()); setEditingId(null); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

        .rm-overlay {
          position: fixed; inset: 0; z-index: 700;
          display: flex; align-items: center; justify-content: center;
          background: rgba(2,2,6,.82);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          animation: rmFadeIn .2s both;
        }
        @keyframes rmFadeIn { from { opacity:0 } to { opacity:1 } }

        .rm-modal {
          width: 540px;
          max-height: 82vh;
          display: flex;
          flex-direction: column;
          background: #0d0d10;
          border-radius: 20px;
          border: 1px solid #1e1e24;
          box-shadow:
            0 0 0 1px rgba(255,255,255,.04),
            0 40px 120px rgba(0,0,0,.8),
            0 0 80px rgba(0,0,0,.4);
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
          animation: rmSlideUp .25s cubic-bezier(.22,1,.36,1) both;
        }
        @keyframes rmSlideUp { from { opacity:0; transform:translateY(16px) scale(.98) } to { opacity:1; transform:none } }

        .rm-header {
          padding: 22px 26px 18px;
          border-bottom: 1px solid #1a1a1e;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-shrink: 0;
        }
        .rm-title {
          font-size: 20px;
          font-weight: 800;
          color: #f0f2f8;
          letter-spacing: -.04em;
          font-family: 'Syne', sans-serif;
          line-height: 1;
          margin-bottom: 5px;
        }
        .rm-subtitle {
          font-size: 12px;
          color: #3a3a44;
          font-weight: 500;
        }
        .rm-close {
          width: 34px; height: 34px;
          border-radius: 9px;
          border: 1.5px solid #1e1e24;
          background: #141417;
          cursor: pointer;
          color: #444;
          font-size: 20px;
          display: flex; align-items: center; justify-content: center;
          transition: all .15s;
          flex-shrink: 0;
        }
        .rm-close:hover { background: #1e1e24; color: #aaa; border-color: #2e2e34; }

        .rm-list {
          overflow-y: auto;
          padding: 16px 20px;
          flex: 1;
          scrollbar-width: thin;
          scrollbar-color: #1e1e22 transparent;
        }
        .rm-list::-webkit-scrollbar { width: 3px; }
        .rm-list::-webkit-scrollbar-thumb { background: #1e1e22; border-radius: 3px; }

        .rm-item {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 13px 15px;
          border-radius: 13px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: all .15s;
          position: relative;
        }
        .rm-item.active {
          background: rgba(99,102,241,.1);
          border: 1.5px solid rgba(99,102,241,.3);
        }
        .rm-item.inactive {
          background: rgba(255,255,255,.02);
          border: 1.5px solid #161618;
        }
        .rm-item.inactive:hover {
          background: rgba(255,255,255,.04);
          border-color: #252528;
        }

        .rm-icon {
          width: 42px; height: 42px;
          border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
          font-weight: 700;
        }
        .rm-name {
          font-size: 14px;
          font-weight: 700;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          letter-spacing: -.01em;
        }
        .rm-meta {
          font-size: 11px;
          color: #3a3a44;
          margin-top: 3px;
          font-weight: 500;
        }
        .rm-active-badge {
          font-size: 10px;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 20px;
          background: rgba(99,102,241,.2);
          color: #a5b4fc;
          flex-shrink: 0;
          letter-spacing: .02em;
          text-transform: uppercase;
        }

        .rm-actions { display: flex; gap: 5px; flex-shrink: 0; }
        .rm-action-btn {
          width: 28px; height: 28px;
          border-radius: 7px; border: 1px solid #1e1e22;
          cursor: pointer; font-size: 12px;
          display: flex; align-items: center; justify-content: center;
          transition: all .15s; font-weight: 600;
        }

        .rm-footer {
          padding: 16px 20px;
          border-top: 1px solid #1a1a1e;
          display: flex; gap: 10px;
          flex-shrink: 0;
          background: #0a0a0d;
        }
        .rm-new-btn {
          flex: 1; padding: 12px;
          border-radius: 11px;
          border: 1.5px dashed rgba(99,102,241,.3);
          background: rgba(99,102,241,.04);
          color: #6366f1;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          transition: all .18s;
          letter-spacing: .01em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .rm-new-btn:hover {
          background: rgba(99,102,241,.1);
          border-color: rgba(99,102,241,.55);
          color: #818cf8;
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(99,102,241,.15);
        }

        .rm-input {
          background: rgba(255,255,255,.06);
          border: 1.5px solid rgba(99,102,241,.45);
          border-radius: 7px;
          padding: 4px 10px;
          color: #f0f2f8;
          font-size: 13px;
          font-weight: 700;
          width: 100%;
          outline: none;
          font-family: 'DM Sans', sans-serif;
          transition: border-color .15s;
        }
        .rm-input:focus { border-color: rgba(99,102,241,.75); box-shadow: 0 0 0 3px rgba(99,102,241,.08); }
      `}</style>

      <div className="rm-overlay" onClick={onClose}>
        <div className="rm-modal" onClick={e => e.stopPropagation()}>

          {/* Header */}
          <div className="rm-header">
            <div>
              <div className="rm-title">My Resumes</div>
              <div className="rm-subtitle">
                {resumes.length} resume{resumes.length !== 1 ? "s" : ""} · switch or create new
              </div>
            </div>
            <button className="rm-close" onClick={onClose}>×</button>
          </div>

          {/* List */}
          <div className="rm-list">
            {resumes.map(r => {
              const isActive = r.id === activeId;
              const tmpl = TEMPLATE_ICONS[r.template] || { icon: "📄", color: "#6366f1" };

              return (
                <div
                  key={r.id}
                  className={`rm-item ${isActive ? "active" : "inactive"}`}
                  onClick={() => { onSwitch(r.id); onClose(); }}
                >
                  {/* Icon */}
                  <div
                    className="rm-icon"
                    style={{
                      background: isActive ? `${tmpl.color}18` : "rgba(255,255,255,.04)",
                      color: isActive ? tmpl.color : "#444",
                    }}
                  >
                    {tmpl.icon}
                  </div>

                  {/* Name + meta */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {editingId === r.id ? (
                      <input
                        autoFocus
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        onBlur={commitEdit}
                        onKeyDown={e => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEditingId(null); }}
                        onClick={e => e.stopPropagation()}
                        className="rm-input"
                      />
                    ) : (
                      <div className="rm-name" style={{ color: isActive ? "#c7d2fe" : "#d0d4e0" }}>
                        {r.name}
                      </div>
                    )}
                    <div className="rm-meta">
                      {r.template} · {r.sections?.filter(s => s.visible).length || 0} sections
                    </div>
                  </div>

                  {/* Active badge */}
                  {isActive && (
                    <span className="rm-active-badge">Active</span>
                  )}

                  {/* Actions */}
                  <div className="rm-actions" onClick={e => e.stopPropagation()}>
                    <RMActionBtn
                      title="Rename"
                      color="rgba(255,255,255,.04)"
                      textColor="rgba(255,255,255,.35)"
                      hoverBg="rgba(255,255,255,.1)"
                      onClick={() => startEdit(r)}
                    >✏️</RMActionBtn>
                    <RMActionBtn
                      title="Duplicate"
                      color="rgba(255,255,255,.04)"
                      textColor="rgba(255,255,255,.35)"
                      hoverBg="rgba(255,255,255,.1)"
                      onClick={() => onDuplicate(r.id)}
                    >⧉</RMActionBtn>
                    {resumes.length > 1 && (
                      <RMActionBtn
                        title="Delete"
                        color="rgba(239,68,68,.08)"
                        textColor="#f87171"
                        hoverBg="rgba(239,68,68,.18)"
                        onClick={() => { if (confirm(`Delete "${r.name}"?`)) onDelete(r.id); }}
                      >×</RMActionBtn>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="rm-footer">
            <button
              className="rm-new-btn"
              onClick={() => { onCreate(); onClose(); }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
              New Resume
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function RMActionBtn({ children, onClick, title, color, textColor, hoverBg }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      title={title}
      onClick={onClick}
      className="rm-action-btn"
      style={{
        background: hovered ? hoverBg : color,
        color: textColor,
        borderColor: "#1e1e22",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
}