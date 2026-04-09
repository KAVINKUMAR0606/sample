const BLOCK_FIELDS = {
  education: [
    { key: "showGPA", label: "GPA / Grade" },
    { key: "showInstitution", label: "Institution Name" },
    { key: "showLocation", label: "Location" },
    { key: "showDate", label: "Date Period" },
    { key: "showBullets", label: "Bullet Points" },
    { key: "showLogo", label: "Institution Logo" },
  ],
  experience: [
    { key: "showCompany", label: "Company Name" },
    { key: "showDate", label: "Date Period" },
    { key: "showLocation", label: "Location" },
    { key: "showBullets", label: "Bullet Points" },
  ],
  projects: [
    { key: "showTech", label: "Tech Stack" },
    { key: "showDate", label: "Date" },
    { key: "showBullets", label: "Bullet Points" },
  ],
  certifications: [
    { key: "showOrg", label: "Issuing Organization" },
    { key: "showDate", label: "Date" },
  ],
  skills: [
    { key: "showTechnical", label: "Technical Skills" },
    { key: "showSoft", label: "Soft Skills" },
  ],
  languages: [{ key: "showLevel", label: "Proficiency Level" }],
};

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

export default function BlockSettingsPanel({
  blockId,
  design,
  setDesign,
  onClose,
}) {
  const fields = BLOCK_FIELDS[blockId];
  const settings = design?.blockSettings?.[blockId] || {};
  const accent = design?.accent || "#4f46e5";

  const toggle = (key) => {
    setDesign((prev) => ({
      ...prev,
      blockSettings: {
        ...prev.blockSettings,
        [blockId]: {
          ...(prev.blockSettings?.[blockId] || {}),
          [key]: !(settings[key] !== false),
        },
      },
    }));
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-slate-200 w-[300px] max-w-[90vw] animate-scale-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h3 className="text-[14px] font-bold text-slate-900">
            {BLOCK_LABELS[blockId] || blockId} Settings
          </h3>

          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition text-slate-500 text-sm"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-4">
          {!fields ? (
            <div className="text-xs text-slate-400">
              No configurable settings for this block.
            </div>
          ) : (
            <>
              <p className="text-[11px] text-slate-500 mb-3">
                Toggle fields to show or hide them in the preview
              </p>

              <div className="flex flex-col gap-2">
                {fields.map((f) => {
                  const on = settings[f.key] !== false;

                  return (
                    <div
                      key={f.key}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg border transition ${
                        on
                          ? "border-indigo-200 bg-indigo-50"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <span className="text-[12px] font-medium text-slate-700">
                        {f.label}
                      </span>

                      {/* Toggle */}
                      <button
                        onMouseDown={(e) => {
                          e.preventDefault();
                          toggle(f.key);
                        }}
                        className={`relative w-9 h-5 rounded-full transition ${
                          on ? "bg-indigo-600" : "bg-slate-300"
                        }`}
                      >
                        <span
                          className={`absolute top-[3px] w-3.5 h-3.5 bg-white rounded-full shadow transition-all ${
                            on ? "left-[18px]" : "left-[3px]"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}