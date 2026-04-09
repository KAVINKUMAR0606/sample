import { getTemplateConfig } from "../templates/templateConfig";

// ─── Column layout defaults ───────────────────────────────────────────────────

const LEFT_DEFAULTS = {
  sidebar:   ["skills", "education", "certifications", "languages"],
  "two-col": ["education", "skills", "languages", "certifications"],
  balanced:  ["objective", "education", "certifications"],
};

const COL_TEMPLATE = {
  sidebar:   "1fr 2fr",
  "two-col": "1fr 1fr",
  single:    "1fr",
  balanced:  "2fr 3fr",
};

/**
 * Splits visibleIds into left / right / full buckets with layout intelligence:
 *
 * 1. Sections with pin:"top" in sectionMeta are always placed first in their
 *    column, regardless of where the user dragged them.
 * 2. Column assignment comes from colAssign (user override) → sectionMeta.col
 *    → LEFT_DEFAULTS → right as catch-all.
 * 3. full bucket is mutually exclusive with left/right.
 *
 * @param {string[]} visibleIds   Ordered list of visible section ids (drag order)
 * @param {string}   layout       "sidebar" | "two-col" | "balanced" | "single"
 * @param {object}   colAssign    { [sectionId]: "left"|"right"|"full" }
 * @param {string}   [templateId] Active template id — used to read sectionMeta
 */
export function resolveColumns(visibleIds, layout, colAssign, templateId) {
  const colTemplate = COL_TEMPLATE[layout] ?? COL_TEMPLATE.sidebar;

  if (layout === "single") {
    return { left: [], right: visibleIds, full: [], colTemplate: "1fr" };
  }

  const cfg      = templateId ? getTemplateConfig(templateId) : null;
  const meta     = cfg?.sectionMeta ?? {};
  const leftDef  = LEFT_DEFAULTS[layout] ?? LEFT_DEFAULTS.sidebar;

  // Determine column for each id
  const getCol = (id) => {
    if (colAssign?.[id] === "full")  return "full";
    if (colAssign?.[id] === "left")  return "left";
    if (colAssign?.[id] === "right") return "right";
    if (meta[id]?.col)               return meta[id].col;
    return leftDef.includes(id) ? "left" : "right";
  };

  // Separate pinned-top from the rest within each column
  const pinnedLeft  = [];
  const pinnedRight = [];
  const restLeft    = [];
  const restRight   = [];
  const full        = [];

  for (const id of visibleIds) {
    const col    = getCol(id);
    const pinned = meta[id]?.pin === "top";

    if (col === "full")       { full.push(id);        continue; }
    if (col === "left")       { pinned ? pinnedLeft.push(id)  : restLeft.push(id);  continue; }
    /* right */                 pinned ? pinnedRight.push(id) : restRight.push(id);
  }

  return {
    left:  [...pinnedLeft,  ...restLeft],
    right: [...pinnedRight, ...restRight],
    full,
    colTemplate,
  };
}

/**
 * Returns the bottom-margin (px) for a section in single-column layout
 * based on its weight in the active template's sectionMeta.
 *
 * primary   → 20px  (Experience, Projects — need breathing room)
 * secondary → 14px  (Education, Skills)
 * tertiary  → 8px   (Languages, Interests — compact)
 */
export function getSectionWeight(templateId, sectionId) {
  const cfg    = templateId ? getTemplateConfig(templateId) : null;
  const weight = cfg?.sectionMeta?.[sectionId]?.weight ?? "primary";
  return { primary: 20, secondary: 14, tertiary: 8 }[weight] ?? 16;
}

// ─── Background resolver ──────────────────────────────────────────────────────

const DEFAULT_BG_COLOR = "#ffffff";

export function resolveBg(bgStyle, bgColor, accent) {
  const color      = bgColor  || DEFAULT_BG_COLOR;
  const safeAccent = accent   || "#4f46e5";

  switch (bgStyle) {
    case "gradient":
      return { background: `linear-gradient(135deg, ${color} 0%, ${safeAccent}08 100%)` };
    case "warm":
      return { background: "linear-gradient(135deg, #fffbf0 0%, #fff5e6 100%)" };
    case "grid":
      return {
        background:      color,
        backgroundImage: `linear-gradient(${safeAccent}10 1px, transparent 1px),
                          linear-gradient(90deg, ${safeAccent}10 1px, transparent 1px)`,
        backgroundSize:  "20px 20px",
      };
    case "dots":
      return {
        background:      color,
        backgroundImage: `radial-gradient(${safeAccent}20 1px, transparent 1px)`,
        backgroundSize:  "16px 16px",
      };
    case "plain":
    default:
      return { background: color };
  }
}
