import DraggableSectionList from "../canvas/DraggableSectionList";

const COL_OPTIONS = [
  { value: "left",  label: "L", title: "Left column" },
  { value: "right", label: "R", title: "Right column" },
  { value: "full",  label: "↔", title: "Full width" },
];

export default function SectionManager({ sections, onToggle, onReorder, onRemove, accent = "#4f46e5", design, setDesign }) {
  const visible   = sections.filter(s => s.visible);
  const hidden    = sections.filter(s => !s.visible);
  const colAssign = design?.colAssign || {};
  const isSingle  = design?.layout === "single";

  const setCol = (id, col) => {
    if (!setDesign) return;
    setDesign(prev => ({ ...prev, colAssign: { ...(prev.colAssign || {}), [id]: col } }));
  };

  const currentCol = (id) => {
    if (isSingle) return "full";
    return colAssign[id] || "right";
  };

  return (
    <div>
      <div className="font-bold text-xs text-[#374151] mb-1.5">Resume Sections</div>
      <div className="text-[10px] text-[#9ca3af] mb-3 leading-relaxed">
        Drag to reorder · Toggle to show/hide · Set column placement
      </div>

      {sections.length === 0 ? (
        <div className="text-center py-6 text-[#9ca3af] text-xs">
          No sections yet. Click <strong>➕ Add New Section</strong> above to get started.
        </div>
      ) : (
        <div className="mb-4">
          {/* Draggable visible sections */}
          <DraggableSectionList
            items={visible}
            accent={accent}
            onReorder={(from, to) => {
              const fromId  = visible[from].id;
              const toId    = visible[to].id;
              const fromIdx = sections.findIndex(s => s.id === fromId);
              const toIdx   = sections.findIndex(s => s.id === toId);
              onReorder(fromIdx, toIdx);
            }}
            renderItem={(sec, i, dragHandleProps) => (
              <div
                {...dragHandleProps}
                style={{
                  ...dragHandleProps.style,
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "8px 10px", borderRadius: 8, marginBottom: 4,
                  background: "white", border: "1.5px solid #e2e8f0",
                  cursor: "grab", userSelect: "none",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.background = `${accent}06`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "white"; }}
              >
                <span className="text-[#d1d5db] text-sm shrink-0">⠿</span>
                <span className="text-[13px] shrink-0">{sec.icon}</span>
                <span className="flex-1 text-xs font-semibold text-[#1e1e2e] min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">{sec.label}</span>

                {!isSingle && (
                  <div className="flex gap-0.5 shrink-0">
                    {COL_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={e => { e.stopPropagation(); setCol(sec.id, opt.value); }}
                        title={opt.title}
                        style={{
                          width: 22, height: 22, borderRadius: 4, border: "none",
                          background: currentCol(sec.id) === opt.value ? accent : "#f1f5f9",
                          color: currentCol(sec.id) === opt.value ? "white" : "#6b7280",
                          cursor: "pointer", fontSize: 10, fontWeight: 700,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Toggle ON */}
                <button
                  onClick={e => { e.stopPropagation(); onToggle(sec.id); }}
                  title="Hide section"
                  style={{ width: 34, height: 18, borderRadius: 9, border: "none", background: accent, position: "relative", cursor: "pointer", flexShrink: 0, transition: "background 0.2s" }}
                >
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: 19, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                </button>

                {onRemove && (
                  <button
                    onClick={e => { e.stopPropagation(); onRemove(sec.id); }}
                    title="Remove section"
                    style={{ width: 20, height: 20, borderRadius: 4, border: "none", background: "#fee2e2", color: "#dc2626", cursor: "pointer", flexShrink: 0, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}
                  >×</button>
                )}
              </div>
            )}
          />

          {/* Hidden sections — always shown below, never disappear */}
          {hidden.map(sec => (
            <div
              key={sec.id}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 10px", borderRadius: 8, marginBottom: 4,
                background: "#f9fafb", border: "1.5px dashed #e2e8f0",
                opacity: 0.6, userSelect: "none",
              }}
            >
              <span style={{ color: "#d1d5db", fontSize: 14, flexShrink: 0 }}>⠿</span>
              <span style={{ fontSize: 13, flexShrink: 0 }}>{sec.icon}</span>
              <span style={{ flex: 1, fontSize: 12, fontWeight: 500, color: "#6b7280", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sec.label}</span>
              <span style={{ fontSize: 10, color: "#9ca3af", fontStyle: "italic", flexShrink: 0 }}>hidden</span>

              {/* Toggle OFF */}
              <button
                onClick={() => onToggle(sec.id)}
                title="Show section"
                style={{ width: 34, height: 18, borderRadius: 9, border: "none", background: "#e5e7eb", position: "relative", cursor: "pointer", flexShrink: 0, transition: "background 0.2s" }}
              >
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
              </button>

              {onRemove && (
                <button
                  onClick={() => onRemove(sec.id)}
                  title="Remove section"
                  style={{ width: 20, height: 20, borderRadius: 4, border: "none", background: "#fee2e2", color: "#dc2626", cursor: "pointer", flexShrink: 0, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}
                >×</button>
              )}
            </div>
          ))}
        </div>
      )}

      {!isSingle && (
        <div className="mt-3 py-2 px-2.5 bg-[#f8fafc] rounded-lg text-[10px] text-[#9ca3af] leading-relaxed">
          <strong className="text-[#6b7280]">L</strong> = left column &nbsp;·&nbsp;
          <strong className="text-[#6b7280]">R</strong> = right column &nbsp;·&nbsp;
          <strong className="text-[#6b7280]">↔</strong> = full width
        </div>
      )}
    </div>
  );
}
