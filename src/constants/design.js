export const FONTS = [
  { label: "Inter", value: "Inter, system-ui, sans-serif", category: "Sans-serif" },
  { label: "Poppins", value: "Poppins, sans-serif", category: "Sans-serif" },
  { label: "Roboto", value: "Roboto, sans-serif", category: "Sans-serif" },
  { label: "Open Sans", value: "'Open Sans', sans-serif", category: "Sans-serif" },
  { label: "Montserrat", value: "Montserrat, sans-serif", category: "Sans-serif" },
  { label: "Lato", value: "Lato, sans-serif", category: "Sans-serif" },
  { label: "Raleway", value: "Raleway, sans-serif", category: "Sans-serif" },
  { label: "Nunito", value: "Nunito, sans-serif", category: "Sans-serif" },
  { label: "Source Sans Pro", value: "'Source Sans 3', sans-serif", category: "Sans-serif" },
  { label: "Playfair Display", value: "'Playfair Display', serif", category: "Serif" },
  { label: "Georgia", value: "Georgia, serif", category: "Serif" },
  { label: "Merriweather", value: "Merriweather, serif", category: "Serif" },
];

export const FONT_SIZES = [8, 9, 10, 11, 12, 13, 14, 16, 18, 20];
export const LINE_HEIGHTS = [1.2, 1.4, 1.5, 1.6, 1.8, 2.0];
export const LETTER_SPACINGS = [
  { label: "0", value: 0 },
  { label: "0.3", value: 0.3 },
  { label: "0.5", value: 0.5 },
  { label: "0.8", value: 0.8 },
  { label: "1.2", value: 1.2 },
  { label: "1.6", value: 1.6 },
];
export const BORDER_STYLES = [
  { label: "None", value: "none" },
  { label: "Solid", value: "solid" },
  { label: "Dashed", value: "dashed" },
  { label: "Dotted", value: "dotted" },
];
export const DIVIDER_STYLES = [
  { label: "Line", value: "line" },
  { label: "Double", value: "double" },
  { label: "Dots", value: "dots" },
  { label: "None", value: "none" },
];

export const COLOR_PRESETS = [
  { label: "Indigo", value: "#4f46e5" },
  { label: "Blue", value: "#2563eb" },
  { label: "Teal", value: "#0d9488" },
  { label: "Green", value: "#059669" },
  { label: "Black", value: "#111827" },
  { label: "Red", value: "#dc2626" },
  { label: "Purple", value: "#7c3aed" },
  { label: "Orange", value: "#ea580c" },
];

export const BG_STYLES = [
  { label: "Plain", value: "plain" },
  { label: "Grid", value: "grid" },
  { label: "Dots", value: "dots" },
  { label: "Gradient", value: "gradient" },
  { label: "Warm", value: "warm" },
];

export const LAYOUT_PRESETS = [
  { id: "sidebar", label: "Sidebar", icon: "▐▬", desc: "Narrow left sidebar" },
  { id: "two-col", label: "Two Column", icon: "▐▌", desc: "Equal two columns" },
  { id: "single", label: "Single", icon: "▬", desc: "Full-width layout" },
  { id: "balanced", label: "Balanced", icon: "▌▐", desc: "Wide left column" },
];

// Full catalog shown in the Add Section popup
export const SECTION_LIBRARY = [
  { id: "objective",      icon: "🎯", label: "Career Objective",    desc: "Professional summary or career goal",              preview: "Motivated software engineer with 2+ years experience...",                          premium: false },
  { id: "experience",     icon: "💼", label: "Experience",          desc: "Work history with roles, companies and dates",      preview: "Software Engineer @ Google\nJan 2023 – Present\n• Built scalable APIs...",      premium: false },
  { id: "education",      icon: "🎓", label: "Education",           desc: "Degrees, institutions and graduation years",        preview: "B.Tech Computer Science\nIIT Delhi · 2024 · CGPA 8.9",                          premium: false },
  { id: "skills",         icon: "💻", label: "Skills",              desc: "Technical and soft skills with tags",               preview: "React • Node.js • Python • SQL\nLeadership • Communication",                   premium: false },
  { id: "projects",       icon: "🚀", label: "Projects",            desc: "Personal or academic projects with tech stack",     preview: "E-Commerce App\nReact, Node.js, MongoDB\nBuilt full-stack shopping platform...", premium: false },
  { id: "certifications", icon: "🏆", label: "Certifications",      desc: "Professional certifications and courses",          preview: "AWS Solutions Architect\nAmazon Web Services · 2024",                          premium: false },
  { id: "languages",      icon: "🌐", label: "Languages",           desc: "Spoken languages and proficiency levels",          preview: "English (Fluent) • Hindi (Native)\nFrench (Intermediate)",                    premium: false },
  { id: "achievements",   icon: "⭐", label: "Achievements",        desc: "Awards, honors and recognitions",                  preview: "• National Hackathon Winner 2023\n• Dean's List — 3 consecutive semesters",     premium: false },
  { id: "interests",      icon: "🎨", label: "Interests",           desc: "Hobbies and personal interests",                   preview: "Open Source Contribution • Photography\nTravel • Chess",                       premium: false },
  { id: "publications",   icon: "📄", label: "Publications",        desc: "Research papers and articles",                     preview: "Deep Learning for NLP — IEEE 2024\nCo-authored with Prof. Sharma",              premium: true  },
  { id: "skillbars",      icon: "📊", label: "Skill Progress Bars", desc: "Visual skill proficiency with progress bars",      preview: "React ████████░░ 80%\nPython ██████████ 95%",                                 premium: true  },
  { id: "philosophy",     icon: "💭", label: "Life Philosophy",     desc: "Personal values and professional philosophy",      preview: "\"I believe in building technology that empowers people.\"",                      premium: true  },
  { id: "custom",         icon: "✏️", label: "Custom Section",      desc: "Build your own section with custom fields",        preview: "Your custom title\nYour custom content here...",                               premium: false },
];

export const DEFAULT_BLOCK_SETTINGS = {
  education: { showGPA: true, showInstitution: true, showLocation: true, showDate: true, showBullets: true, showLogo: false },
  experience: { showDate: true, showLocation: true, showBullets: true, showCompany: true },
  projects: { showTech: true, showDate: true, showBullets: true },
  certifications: { showOrg: true, showDate: true },
  skills: { showSoft: true, showTechnical: true },
  languages: { showLevel: true },
};

export const DEFAULT_DESIGN = {
  font: "Inter, system-ui, sans-serif",
  accent: "#4f46e5",
  accentSecondary: "#7c3aed",
  alignment: "left",
  showPhoto: false,
  photo: null,
  fontSize: 11,
  lineHeight: 1.5,
  letterSpacing: 0,
  sectionSpacing: 11,
  bgColor: "#ffffff",
  bgStyle: "plain",
  borderStyle: "none",
  dividerStyle: "line",
  blockStyles: {},
  blockSettings: DEFAULT_BLOCK_SETTINGS,
  layout: "sidebar",
  colAssign: null,
  showSignature: false,
  signatureText: "",
};
