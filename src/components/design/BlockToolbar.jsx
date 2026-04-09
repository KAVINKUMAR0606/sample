
import { useState } from "react";
import { FONTS } from "../../constants/design";

const BLOCK_LABELS = {
  objective: "Career Objective",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  languages: "Languages",
  header: "Header / Profile",
};

const MULTI_ENTRY_BLOCKS = [
  "education",
  "experience",
  "projects",
  "certifications",
];

const ITEM_TEMPLATES = {
  education: { degree: "", college: "", university: "", year: "", grade: "" },
  experience: { company: "", role: "", duration: "", description: "" },
  projects: { title: "", description: "", tech: "" },
  certifications: { name: "", org: "" },
};

export default function BlockToolbar({
  blockId,
  onAdd,
  onDelete,
  onDuplicate,
  onOpenSettings,
  onClose,
  setDesign,
  design,
  onMoveUp,
  onMoveDown,
}) {
  const [showStyle, setShowStyle] = useState(false);

  const isMulti = MULTI_ENTRY_BLOCKS.includes(blockId);
  const blockStyle = design?.blockStyles?.[blockId] || {};
  const accent = design?.accent || "#4f46e5";
  const sectionBg = blockStyle.sectionBg || "plain";

  const updateStyle = (key, val) => {
    setDesign((prev) => ({
      ...prev,
      blockStyles: {
        ...prev.blockStyles,
        [blockId]: {
          ...(prev.blockStyles?.[blockId] || {}),
          [key]: val,
        },
      },
    }));
  };

  const btnBase =
    "flex items-center gap-1 px-2 py-[4px] text-[11px] font-semibold rounded-md border transition cursor-pointer whitespace-nowrap";

  const btnInactive = "border-slate-200 bg-white text-slate-700 hover:bg-slate-100";
  const btnActive = "bg-indigo-600 border-indigo-600 text-white";

  return (
    <div className="absolute top-[-48px] left-0 z-[300] bg-white border border-slate-200 shadow-lg rounded-lg px-2 py-1 flex items-center gap-1 flex-wrap max-w-[90vw]">

      {/* Label */}
      <span className="text-[10px] font-bold text-indigo-600 pr-2 border-r border-slate-200 mr-1">
        {BLOCK_LABELS[blockId] || blockId}
      </span>

      {/* Move */}
      {onMoveUp && (
        <button className={`${btnBase} ${btnInactive}`} onClick={onMoveUp}>
          ↑ Up
        </button>
      )}

      {onMoveDown && (
        <button className={`${btnBase} ${btnInactive}`} onClick={onMoveDown}>
          ↓ Down
        </button>
      )}

      {(onMoveUp || onMoveDown) && (
        <div className="w-px h-5 bg-slate-200 mx-1" />
      )}

      {/* Multi-entry controls */}
      {isMulti && (
        <>
          <button
            className={`${btnBase} ${btnInactive}`}
            onClick={() => onAdd(blockId, ITEM_TEMPLATES[blockId])}
          >
            ＋ Add
          </button>

          <button
            className={`${btnBase} ${btnInactive}`}
            onClick={() => onDuplicate(blockId)}
          >
            ⧉ Dup
          </button>

          <button
            className={`${btnBase} border-red-200 text-red-600 hover:bg-red-50`}
            onClick={() => onDelete(blockId)}
          >
            🗑 Del
          </button>
        </>
      )}

      <div className="w-px h-5 bg-slate-200 mx-1" />

      {/* Style Panel */}
      <div className="relative">
        <button
          className={`${btnBase} ${
            showStyle ? btnActive : btnInactive
          }`}
          onClick={() => setShowStyle((s) => !s)}
        >
          Aa Style
        </button>

        {showStyle && (
          <>
            <div
              className="fixed inset-0 z-[399]"
              onClick={() => setShowStyle(false)}
            />

            <div className="absolute top-8 left-0 z-[400] bg-white border border-slate-200 shadow-xl rounded-lg p-3 w-[230px]">

              <div className="text-[10px] font-bold text-slate-500 mb-1">
                FONT
              </div>

              <select
                value={blockStyle.fontFamily || ""}
                onChange={(e) => updateStyle("fontFamily", e.target.value)}
                className="w-full text-[11px] border border-slate-200 rounded-md px-2 py-1 mb-2"
              >
                <option value="">Default</option>
                {FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>

              {/* Bold / Normal */}
              <div className="flex gap-1 mb-2">
                {["bold", "normal"].map((val) => (
                  <button
                    key={val}
                    onClick={() => updateStyle("fontWeight", val)}
                    className={`flex-1 py-[4px] text-[11px] rounded-md border ${
                      blockStyle.fontWeight === val
                        ? btnActive
                        : btnInactive
                    }`}
                  >
                    {val === "bold" ? "B" : "N"}
                  </button>
                ))}
              </div>

              {/* Align */}
              <div className="flex gap-1 mb-2">
                {[
                  ["left", "⬅"],
                  ["center", "↔"],
                  ["right", "➡"],
                ].map(([val, icon]) => (
                  <button
                    key={val}
                    onClick={() => updateStyle("textAlign", val)}
                    className={`flex-1 py-[4px] text-[11px] rounded-md border ${
                      blockStyle.textAlign === val
                        ? btnActive
                        : btnInactive
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>

              {/* Colors */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-500">Text</span>

                <input
                  type="color"
                  value={blockStyle.color || "#1e1e2e"}
                  onChange={(e) => updateStyle("color", e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer"
                />

                <span className="text-[10px] text-slate-500">BG</span>

                <input
                  type="color"
                  value={blockStyle.background || "#ffffff"}
                  onChange={(e) => updateStyle("background", e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer"
                />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="w-px h-5 bg-slate-200 mx-1" />

      {/* Background styles */}
      {["plain", "card", "gradient", "pattern"].map((bg) => (
        <button
          key={bg}
          onClick={() => updateStyle("sectionBg", bg)}
          className={`${btnBase} ${
            sectionBg === bg ? btnActive : btnInactive
          }`}
        >
          {bg === "plain"
            ? "○"
            : bg === "card"
            ? "▭"
            : bg === "gradient"
            ? "◑"
            : "⊞"}
        </button>
      ))}

      <div className="w-px h-5 bg-slate-200 mx-1" />

      {/* Settings */}
      <button
        className={`${btnBase} ${btnInactive}`}
        onClick={() => onOpenSettings(blockId)}
      >
        ⚙ Settings
      </button>

      {/* Close */}
      <button
        onClick={onClose}
        className="ml-1 w-6 h-6 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-xs"
      >
        ×
      </button>
    </div>
  );
}
