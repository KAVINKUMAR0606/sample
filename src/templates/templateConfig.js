/**
 * templateConfig.js
 *
 * Single source of truth for every template.
 * Adding a new template = adding one entry here. Nothing else needs to change.
 *
 * Each entry shape:
 * {
 *   id          : string          — matches templateRegistry key (lowercase)
 *   label       : string          — display name
 *   accent      : string          — primary color (used in modal preview)
 *   targetProfiles: string[]      — "fresher" | "experienced" | "creative" | "career_change" | "student"
 *   tags        : string[]        — short labels shown in modal cards
 *   desc        : string          — one-line description shown in modal
 *   defaultDesign : object        — merged over DEFAULT_DESIGN on template apply
 *   defaultSections: object[]     — ordered section list with visibility flags
 *   formSchema  : object[]        — ordered tab definitions for FormPanel
 *                  { key, label, sectionIds[] }
 *                  sectionIds links a tab to one or more section ids so the
 *                  tab only appears when at least one of those sections is visible.
 *                  key "personal" is always included first regardless.
 * }
 */

export const TEMPLATE_CONFIG = [
  // ─────────────────────────────────────────────────────────────────────────
  // MODERN  — gradient header, sidebar layout, fresher / student focused
  // ─────────────────────────────────────────────────────────────────────────
  {
    id:    "modern",
    label: "Modern",
    accent: "#4f46e5",
    targetProfiles: ["student", "fresher"],
    tags:  ["Student", "Fresher"],
    desc:  "Gradient header · Two-column sidebar layout",

    defaultDesign: {
      font:            "Inter, system-ui, sans-serif",
      accent:          "#4f46e5",
      accentSecondary: "#7c3aed",
      alignment:       "left",
      fontSize:        11,
      lineHeight:      1.5,
      letterSpacing:   0,
      sectionSpacing:  11,
      bgColor:         "#ffffff",
      bgStyle:         "plain",
      borderStyle:     "none",
      dividerStyle:    "line",
      layout:          "sidebar",
      showPhoto:       false,
      showSignature:   false,
      colAssign: {
        skills:         "left",
        education:      "left",
        certifications: "left",
        languages:      "left",
        objective:      "right",
        experience:     "right",
        projects:       "right",
      },
    },

    defaultSections: [
      { id: "objective",      label: "Career Objective", icon: "🎯", visible: true  },
      { id: "experience",     label: "Experience",        icon: "💼", visible: true  },
      { id: "education",      label: "Education",         icon: "🎓", visible: true  },
      { id: "skills",         label: "Skills",            icon: "💻", visible: true  },
      { id: "projects",       label: "Projects",          icon: "🚀", visible: true  },
      { id: "certifications", label: "Certifications",    icon: "🏆", visible: true  },
      { id: "languages",      label: "Languages",         icon: "🌐", visible: false },
      { id: "achievements",   label: "Achievements",      icon: "⭐", visible: false },
    ],

    // Tabs shown in FormPanel when this template is active.
    // sectionIds: tab appears only when at least one listed section is visible.
    // Omit sectionIds (or use []) to always show the tab.
    formSchema: [
      { key: "personal",     label: "👤 Personal",     sectionIds: []                          },
      { key: "objective",    label: "🎯 Objective",     sectionIds: ["objective"]               },
      { key: "education",    label: "🎓 Education",     sectionIds: ["education"]               },
      { key: "skills",       label: "💻 Skills",        sectionIds: ["skills"]                  },
      { key: "projects",     label: "🚀 Projects",      sectionIds: ["projects"]                },
      { key: "certs",        label: "🏆 Certs",         sectionIds: ["certifications"]          },
      { key: "experience",   label: "💼 Experience",    sectionIds: ["experience"]              },
      { key: "languages",    label: "🌐 Languages",     sectionIds: ["languages"]               },
      { key: "achievements", label: "⭐ Achievements",  sectionIds: ["achievements"]            },
      { key: "interests",    label: "🎨 Interests",     sectionIds: ["interests"]               },
      { key: "publications", label: "📄 Publications",  sectionIds: ["publications"]            },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // MINIMAL  — clean centered header, two-column, student / career-change
  // ─────────────────────────────────────────────────────────────────────────
  {
    id:    "minimal",
    label: "Minimal",
    accent: "#059669",
    targetProfiles: ["student", "career_change"],
    tags:  ["Student", "Career Change"],
    desc:  "Clean centered header · Classic two-column",

    defaultDesign: {
      font:            "Georgia, serif",
      accent:          "#059669",
      accentSecondary: "#047857",
      alignment:       "center",
      fontSize:        11,
      lineHeight:      1.6,
      letterSpacing:   0.3,
      sectionSpacing:  13,
      bgColor:         "#ffffff",
      bgStyle:         "plain",
      borderStyle:     "none",
      dividerStyle:    "line",
      layout:          "two-col",
      showPhoto:       false,
      showSignature:   false,
      colAssign: {
        education:      "left",
        skills:         "left",
        languages:      "left",
        objective:      "right",
        experience:     "right",
        projects:       "right",
        certifications: "right",
      },
    },

    defaultSections: [
      { id: "objective",      label: "Career Objective", icon: "🎯", visible: true  },
      { id: "education",      label: "Education",         icon: "🎓", visible: true  },
      { id: "skills",         label: "Skills",            icon: "💻", visible: true  },
      { id: "projects",       label: "Projects",          icon: "🚀", visible: true  },
      { id: "certifications", label: "Certifications",    icon: "🏆", visible: true  },
      { id: "experience",     label: "Experience",        icon: "💼", visible: true  },
      { id: "languages",      label: "Languages",         icon: "🌐", visible: false },
      { id: "achievements",   label: "Achievements",      icon: "⭐", visible: false },
    ],

    formSchema: [
      { key: "personal",     label: "👤 Personal",    sectionIds: []                 },
      { key: "objective",    label: "🎯 Objective",    sectionIds: ["objective"]      },
      { key: "education",    label: "🎓 Education",    sectionIds: ["education"]      },
      { key: "skills",       label: "💻 Skills",       sectionIds: ["skills"]         },
      { key: "projects",     label: "🚀 Projects",     sectionIds: ["projects"]       },
      { key: "certs",        label: "🏆 Certs",        sectionIds: ["certifications"] },
      { key: "experience",   label: "💼 Experience",   sectionIds: ["experience"]     },
      { key: "languages",    label: "🌐 Languages",    sectionIds: ["languages"]      },
      { key: "achievements", label: "⭐ Achievements", sectionIds: ["achievements"]   },
      { key: "interests",    label: "🎨 Interests",    sectionIds: ["interests"]      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PROFESSIONAL  — corporate solid header, sidebar, fresher / corporate
  // ─────────────────────────────────────────────────────────────────────────
  {
    id:    "professional",
    label: "Professional",
    accent: "#1d4ed8",
    targetProfiles: ["fresher", "experienced"],
    tags:  ["Fresher", "Corporate"],
    desc:  "Corporate solid header · Sidebar layout",

    defaultDesign: {
      font:            "'Open Sans', sans-serif",
      accent:          "#1d4ed8",
      accentSecondary: "#1e40af",
      alignment:       "left",
      fontSize:        11,
      lineHeight:      1.5,
      letterSpacing:   0,
      sectionSpacing:  12,
      bgColor:         "#ffffff",
      bgStyle:         "plain",
      borderStyle:     "none",
      dividerStyle:    "line",
      layout:          "sidebar",
      showPhoto:       false,
      showSignature:   true,
      signatureText:   "",
      colAssign: {
        education:      "left",
        skills:         "left",
        certifications: "left",
        languages:      "left",
        objective:      "right",
        experience:     "right",
        projects:       "right",
      },
    },

    defaultSections: [
      { id: "objective",      label: "Career Objective", icon: "🎯", visible: true },
      { id: "experience",     label: "Experience",        icon: "💼", visible: true },
      { id: "education",      label: "Education",         icon: "🎓", visible: true },
      { id: "skills",         label: "Skills",            icon: "💻", visible: true },
      { id: "certifications", label: "Certifications",    icon: "🏆", visible: true },
      { id: "projects",       label: "Projects",          icon: "🚀", visible: true },
      { id: "languages",      label: "Languages",         icon: "🌐", visible: true },
    ],

    formSchema: [
      { key: "personal",     label: "👤 Personal",    sectionIds: []                 },
      { key: "objective",    label: "🎯 Objective",    sectionIds: ["objective"]      },
      { key: "experience",   label: "💼 Experience",   sectionIds: ["experience"]     },
      { key: "education",    label: "🎓 Education",    sectionIds: ["education"]      },
      { key: "skills",       label: "💻 Skills",       sectionIds: ["skills"]         },
      { key: "certs",        label: "🏆 Certs",        sectionIds: ["certifications"] },
      { key: "projects",     label: "🚀 Projects",     sectionIds: ["projects"]       },
      { key: "languages",    label: "🌐 Languages",    sectionIds: ["languages"]      },
      { key: "achievements", label: "⭐ Achievements", sectionIds: ["achievements"]   },
      { key: "publications", label: "📄 Publications", sectionIds: ["publications"]   },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CREATIVE  — bold colored sidebar, accent strip, career-change / design
  // ─────────────────────────────────────────────────────────────────────────
  {
    id:    "creative",
    label: "Creative",
    accent: "#7c3aed",
    targetProfiles: ["creative", "career_change"],
    tags:  ["Career Change", "Design"],
    desc:  "Bold colored sidebar · Accent strip design",

    defaultDesign: {
      font:            "Poppins, sans-serif",
      accent:          "#7c3aed",
      accentSecondary: "#6d28d9",
      alignment:       "left",
      fontSize:        11,
      lineHeight:      1.6,
      letterSpacing:   0,
      sectionSpacing:  12,
      bgColor:         "#ffffff",
      bgStyle:         "plain",
      borderStyle:     "none",
      dividerStyle:    "none",
      layout:          "sidebar",
      showPhoto:       true,
      showSignature:   false,
      colAssign: {
        skills:         "left",
        education:      "left",
        languages:      "left",
        certifications: "left",
        objective:      "right",
        experience:     "right",
        projects:       "right",
      },
    },

    defaultSections: [
      { id: "objective",      label: "Career Objective", icon: "🎯", visible: true  },
      { id: "skills",         label: "Skills",            icon: "💻", visible: true  },
      { id: "projects",       label: "Projects",          icon: "🚀", visible: true  },
      { id: "experience",     label: "Experience",        icon: "💼", visible: true  },
      { id: "education",      label: "Education",         icon: "🎓", visible: true  },
      { id: "certifications", label: "Certifications",    icon: "🏆", visible: false },
      { id: "languages",      label: "Languages",         icon: "🌐", visible: true  },
      { id: "achievements",   label: "Achievements",      icon: "⭐", visible: false },
      { id: "interests",      label: "Interests",         icon: "🎨", visible: false },
    ],

    formSchema: [
      { key: "personal",     label: "👤 Personal",    sectionIds: []                 },
      { key: "objective",    label: "🎯 Objective",    sectionIds: ["objective"]      },
      { key: "skills",       label: "💻 Skills",       sectionIds: ["skills"]         },
      { key: "projects",     label: "🚀 Projects",     sectionIds: ["projects"]       },
      { key: "experience",   label: "💼 Experience",   sectionIds: ["experience"]     },
      { key: "education",    label: "🎓 Education",    sectionIds: ["education"]      },
      { key: "certs",        label: "🏆 Certs",        sectionIds: ["certifications"] },
      { key: "languages",    label: "🌐 Languages",    sectionIds: ["languages"]      },
      { key: "achievements", label: "⭐ Achievements", sectionIds: ["achievements"]   },
      { key: "interests",    label: "🎨 Interests",    sectionIds: ["interests"]      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // EXECUTIVE  — top-border header, balanced layout, senior / experienced
  // ─────────────────────────────────────────────────────────────────────────
  {
    id:    "executive",
    label: "Executive",
    accent: "#111827",
    targetProfiles: ["experienced", "senior"],
    tags:  ["Senior", "Experienced"],
    desc:  "Top-border header · Clean executive style",

    defaultDesign: {
      font:            "'Playfair Display', serif",
      accent:          "#111827",
      accentSecondary: "#374151",
      alignment:       "left",
      fontSize:        11,
      lineHeight:      1.6,
      letterSpacing:   0.3,
      sectionSpacing:  14,
      bgColor:         "#ffffff",
      bgStyle:         "plain",
      borderStyle:     "none",
      dividerStyle:    "double",
      layout:          "balanced",
      showPhoto:       false,
      showSignature:   true,
      signatureText:   "",
      colAssign: {
        education:      "left",
        certifications: "left",
        languages:      "left",
        objective:      "right",
        experience:     "right",
        projects:       "right",
        skills:         "right",
      },
    },

    defaultSections: [
      { id: "objective",      label: "Career Objective", icon: "🎯", visible: true },
      { id: "experience",     label: "Experience",        icon: "💼", visible: true },
      { id: "education",      label: "Education",         icon: "🎓", visible: true },
      { id: "skills",         label: "Skills",            icon: "💻", visible: true },
      { id: "projects",       label: "Projects",          icon: "🚀", visible: true },
      { id: "certifications", label: "Certifications",    icon: "🏆", visible: true },
      { id: "languages",      label: "Languages",         icon: "🌐", visible: true },
      { id: "achievements",   label: "Achievements",      icon: "⭐", visible: true },
      { id: "publications",   label: "Publications",      icon: "📄", visible: false },
    ],

    formSchema: [
      { key: "personal",     label: "👤 Personal",    sectionIds: []                 },
      { key: "objective",    label: "🎯 Objective",    sectionIds: ["objective"]      },
      { key: "experience",   label: "💼 Experience",   sectionIds: ["experience"]     },
      { key: "education",    label: "🎓 Education",    sectionIds: ["education"]      },
      { key: "skills",       label: "💻 Skills",       sectionIds: ["skills"]         },
      { key: "projects",     label: "🚀 Projects",     sectionIds: ["projects"]       },
      { key: "certs",        label: "🏆 Certs",        sectionIds: ["certifications"] },
      { key: "languages",    label: "🌐 Languages",    sectionIds: ["languages"]      },
      { key: "achievements", label: "⭐ Achievements", sectionIds: ["achievements"]   },
      { key: "publications", label: "📄 Publications", sectionIds: ["publications"]   },
    ],
  },
];

// ─── Lookup helpers ───────────────────────────────────────────────────────────

/** O(1) lookup by id (case-insensitive). */
const _byId = Object.fromEntries(TEMPLATE_CONFIG.map(t => [t.id.toLowerCase(), t]));

export function getTemplateConfig(id) {
  return _byId[id?.toLowerCase()] ?? TEMPLATE_CONFIG[0];
}

/**
 * Returns the design + sections preset for a given template id.
 * Drop-in replacement for the old TEMPLATE_PRESETS[name] lookup.
 */
export function getTemplatePreset(id) {
  const cfg = getTemplateConfig(id);
  return { design: cfg.defaultDesign, sections: cfg.defaultSections };
}

/**
 * Returns the sectionMeta entry for a given section id within a template.
 * Falls back to { col: "right", weight: "primary" } if not defined.
 */
export function getSectionMeta(templateId, sectionId) {
  const cfg = getTemplateConfig(templateId);
  return cfg.sectionMeta?.[sectionId] ?? { col: "right", weight: "primary" };
}

/**
 * Builds the ordered FormPanel tab list for the active template + current sections.
 *
 * @param {string}   templateId       Active template id
 * @param {object[]} sections         Current sections array from useResumeState
 * @param {boolean}  ignoreVisibility When true, show ALL schema tabs regardless of
 *                                    section visibility — used by Edit Info panel so
 *                                    users can fill data for hidden sections too.
 * @returns {object[]}  Array of { key, label, sectionId? } tab descriptors
 */
export function buildFormTabs(templateId, sections, ignoreVisibility = false) {
  const cfg        = getTemplateConfig(templateId);
  const allIds     = new Set((sections || []).map(s => s.id));
  const visibleIds = new Set((sections || []).filter(s => s.visible).map(s => s.id));

  const tabs = [];
  const seen = new Set();

  for (const tab of cfg.formSchema) {
    if (seen.has(tab.key)) continue;
    const alwaysShow = !tab.sectionIds || tab.sectionIds.length === 0;
    const hasMatch   = tab.sectionIds?.some(id => ignoreVisibility ? allIds.has(id) : visibleIds.has(id));
    if (alwaysShow || hasMatch) {
      seen.add(tab.key);
      tabs.push(tab);
    }
  }

  // Append custom section tabs
  for (const s of sections || []) {
    if (!ignoreVisibility && !s.visible) continue;
    if (s.id !== "custom" && !s.id.startsWith("custom_")) continue;
    const key = `custom__${s.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      tabs.push({ key, label: `✏️ ${s.label || "Custom"}`, sectionId: s.id, sectionLabel: s.label || "Custom Section" });
    }
  }

  return tabs;
}
