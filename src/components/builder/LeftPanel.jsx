import { useRef, useEffect } from "react";
import { DESIGN_TABS }          from "../../constants/tabs";
import { AI_META, EMPTY_META }  from "../../constants/aiMeta";
import { ScorePanel, ATSPanel, KeywordGapPanel } from "../ai/Panels";
import DesignPanel              from "../design/DesignPanel";
import SectionManager           from "../design/SectionManager";
import PersonalTab              from "../form/PersonalTab";
import EducationTab             from "../form/EducationTab";
import SkillsTab                from "../form/SkillsTab";
import {
  ExperienceTab, ProjectsTab, CertsTab,
  LanguagesTab, AchievementsTab, InterestsTab, PublicationsTab,
  CustomSectionTab,
} from "../form/OtherTabs";



function buildSteps(sections) {
  return (sections || []).filter(s => s.visible).map(s => ({ id: s.id, label: s.label || s.id }));
}

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function LeftPanel({
  activePanel, setActivePanel,
  resumeData, update, updateList, addItem, removeItem, addSkill, removeSkill,
  field, setField,
  aiPanel, setAiPanel,
  designTab, setDesignTab,
  score, ats, gap,
  design, setDesign,
  sections, toggleSection, reorderSections, removeSection,
  setShowAddSection,
  isLoading, aiContent,
  jobDesc, setJobDesc, jobOptimized, setJobOptimized, setAiContent,
  runAI, setResumeData, template,
  activeStep, setActiveStep,
  activeId,
}) {
  const scrollRef = useRef(null);
  const aiMeta = AI_META[aiPanel] || {};
  const STEPS = buildSteps(sections);

  useEffect(() => {
    if (activeStep >= STEPS.length && STEPS.length > 0) setActiveStep(STEPS.length - 1);
  }, [STEPS.length]); // eslint-disable-line

  const closeAI = () => {
    setAiPanel(null);
    setJobOptimized(false);
    setJobDesc("");
    setAiContent("");
  };

  const showAI = !!aiPanel && activePanel === "edit";

  const goNext = () => {
    if (activeStep < STEPS.length - 1) {
      setActiveStep(s => s + 1);
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const goBack = () => {
    if (activeStep > 0) {
      setActiveStep(s => s - 1);
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderStepForm = () => {
    const stepId = STEPS[activeStep]?.id;
    switch (stepId) {
      case "personal":
        return (
          <PersonalTab
            data={resumeData.personal}
            update={(k, v) => update("personal", k, v)}
            objective={resumeData.objective}
            setObjective={v => update("objective", v)}
          />
        );
      case "objective":
        return (
          <PersonalTab
            data={resumeData.personal}
            update={(k, v) => update("personal", k, v)}
            objective={resumeData.objective}
            setObjective={v => update("objective", v)}
            objectiveOnly
          />
        );
      case "education":
        return (
          <EducationTab
            data={resumeData.education}
            updateList={(i, k, v) => updateList("education", i, k, v)}
            addItem={() => addItem("education", { degree: "", college: "", university: "", year: "", grade: "" })}
            removeItem={i => removeItem("education", i)}
          />
        );
      case "experience":
        return (
          <ExperienceTab
            data={resumeData.experience}
            updateList={(i, k, v) => updateList("experience", i, k, v)}
            addItem={() => addItem("experience", { company: "", role: "", duration: "", description: "" })}
            removeItem={i => removeItem("experience", i)}
          />
        );
      case "skills":
        return (
          <SkillsTab
            skills={resumeData.skills}
            addSkill={addSkill}
            removeSkill={removeSkill}
            field={field}
            setField={setField}
          />
        );
      case "projects":
        return (
          <ProjectsTab
            data={resumeData.projects}
            updateList={(i, k, v) => updateList("projects", i, k, v)}
            addItem={() => addItem("projects", { title: "", description: "", tech: "" })}
            removeItem={i => removeItem("projects", i)}
          />
        );
      case "certifications":
        return (
          <CertsTab
            data={resumeData.certifications}
            updateList={(i, k, v) => updateList("certifications", i, k, v)}
            addItem={() => addItem("certifications", { name: "", org: "", year: "" })}
            removeItem={i => removeItem("certifications", i)}
          />
        );
      case "languages":
        return (
          <LanguagesTab
            data={resumeData.languages || []}
            setData={v => setResumeData(prev => ({ ...prev, languages: v }))}
          />
        );
      case "achievements":
        return (
          <AchievementsTab
            value={resumeData.achievements || ""}
            onChange={v => update("achievements", v)}
          />
        );
      case "interests":
        return (
          <InterestsTab
            value={resumeData.interests || ""}
            onChange={v => update("interests", v)}
          />
        );
      case "publications":
        return (
          <PublicationsTab
            data={resumeData.publications || []}
            updateList={(i, k, v) => updateList("publications", i, k, v)}
            addItem={() => addItem("publications", { title: "", journal: "", year: "" })}
            removeItem={i => removeItem("publications", i)}
          />
        );
      default:
        return (
          <CustomSectionTab
            sectionId={stepId}
            sectionLabel={STEPS[activeStep]?.label || stepId}
            customSections={resumeData.customSections || {}}
            setCustomSections={v => setResumeData(prev => ({ ...prev, customSections: v }))}
          />
        );
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

        .lp-root {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #0e0e10;
          font-family: 'DM Sans', system-ui, sans-serif;
          height: 100%;
          min-width: 0;
          border-right: 1px solid #1f1f23;
        }

        /* ── top tab switcher ── */
        .lp-tabs {
          display: flex;
          flex-shrink: 0;
          background: #0e0e10;
          border-bottom: 1px solid #1f1f23;
          padding: 0 6px;
          gap: 2px;
        }
        .lp-tab {
          padding: 15px 20px;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px;
          font-weight: 600;
          border-bottom: 2.5px solid transparent;
          background: transparent;
          transition: color .15s, border-color .15s;
          display: flex;
          align-items: center;
          gap: 7px;
          letter-spacing: 0.01em;
        }
        .lp-tab.active {
          color: #fff;
          border-bottom-color: #00c896;
        }
        .lp-tab.inactive {
          color: #444;
        }
        .lp-tab.inactive:hover { color: #888; }
        .lp-tab-ai {
          margin-left: auto;
          color: #00c896 !important;
          font-weight: 700;
          background: linear-gradient(135deg, rgba(0,200,150,.08), rgba(0,200,150,.03)) !important;
          border-radius: 8px 8px 0 0;
          padding: 15px 18px !important;
        }
        .lp-tab-ai:hover { background: linear-gradient(135deg, rgba(0,200,150,.14), rgba(0,200,150,.06)) !important; }

        /* ── ai panel header ── */
        .lp-ai-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #1f1f23;
          flex-shrink: 0;
          background: #0e0e10;
        }
        .lp-ai-header-left { display: flex; align-items: center; gap: 10px; }
        .lp-ai-icon {
          width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 700;
        }
        .lp-ai-title { font-size: 14px; font-weight: 700; color: #e8eaf0; letter-spacing: -.01em; }
        .lp-close-btn {
          width: 28px; height: 28px; border-radius: 7px; border: 1px solid #2a2a2e;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          background: #1a1a1e; color: #555; transition: all .15s;
        }
        .lp-close-btn:hover { background: #252528; color: #ccc; border-color: #3a3a3e; }

        /* ── step nav header ── */
        .lp-step-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          border-bottom: 1px solid #1f1f23;
          flex-shrink: 0;
          background: #0e0e10;
        }
        .lp-step-nav-arrow {
          width: 32px; height: 32px;
          background: #1a1a1e;
          border: 1px solid #2a2a2e;
          border-radius: 8px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #888;
          font-size: 18px;
          transition: all .15s;
          flex-shrink: 0;
        }
        .lp-step-nav-arrow:not(:disabled):hover {
          background: #222226;
          border-color: #3a3a3e;
          color: #fff;
        }
        .lp-step-nav-arrow:disabled { opacity: .2; cursor: default; }
        .lp-step-nav-info { text-align: center; flex: 1; padding: 0 12px; }
        .lp-step-nav-counter {
          font-size: 10px; color: #444; text-transform: uppercase;
          letter-spacing: .1em; font-weight: 600; margin-bottom: 3px;
        }
        .lp-step-nav-label {
          font-size: 16px; font-weight: 800; color: #f0f2f8;
          font-family: 'Syne', sans-serif; letter-spacing: -.02em;
        }

        /* ── section quick-jump pills ── */
        .lp-pills-row {
          display: flex; gap: 6px; padding: 10px 18px;
          flex-wrap: wrap; border-bottom: 1px solid #1a1a1e;
          flex-shrink: 0; background: #0b0b0d;
        }
        .lp-pill {
          padding: 4px 12px; border-radius: 20px; border: 1.5px solid;
          font-size: 11px; font-weight: 600; cursor: pointer;
          font-family: 'DM Sans', inherit;
          transition: all .15s; white-space: nowrap;
        }
        .lp-pill.active {
          background: #00c896; border-color: #00c896; color: #000;
        }
        .lp-pill.inactive {
          background: transparent; border-color: #252528; color: #555;
        }
        .lp-pill.inactive:hover {
          border-color: #444; color: #aaa;
        }

        /* ── step content animation ── */
        .lp-step-content {
          animation: lpFadeIn .28s cubic-bezier(.22,1,.36,1) both;
        }

        /* ── sticky footer nav ── */
        .lp-step-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 18px; border-top: 1px solid #1f1f23;
          flex-shrink: 0; background: #0b0b0d;
        }
        .lp-step-counter { font-size: 11px; color: #444; font-weight: 600; letter-spacing: .04em; }
        .lp-btn-back {
          padding: 8px 18px; background: #1a1a1e;
          border: 1.5px solid #2a2a2e;
          border-radius: 9px; cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 12px; font-weight: 700; color: #777;
          transition: all .15s;
        }
        .lp-btn-back:hover:not(:disabled) { border-color: #444; color: #ccc; background: #222226; }
        .lp-btn-back:disabled { opacity: .25; cursor: not-allowed; }
        .lp-btn-next {
          padding: 9px 20px; border-radius: 9px; border: none; cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 12px; font-weight: 800; color: #000;
          background: #00c896;
          box-shadow: 0 2px 12px rgba(0,200,150,.25);
          transition: all .15s;
          letter-spacing: .01em;
        }
        .lp-btn-next:hover:not(:disabled) {
          background: #00dba6;
          box-shadow: 0 4px 18px rgba(0,200,150,.4);
          transform: translateY(-1px);
        }
        .lp-btn-next:disabled { background: #1e1e22; color: #333; cursor: not-allowed; box-shadow: none; }

        /* ── scroll area ── */
        .lp-scroll {
          flex: 1; overflow-y: auto; padding: 18px;
          scrollbar-width: thin; scrollbar-color: #2a2a2e transparent;
          background: #0e0e10;
        }
        .lp-scroll::-webkit-scrollbar { width: 3px; }
        .lp-scroll::-webkit-scrollbar-thumb { background: #2a2a2e; border-radius: 3px; }

        /* ── design sub-tabs ── */
        .lp-design-tabs {
          display: flex; border-bottom: 1px solid #1f1f23;
          flex-shrink: 0; background: #0b0b0d; padding: 0 6px;
        }
        .lp-design-tab {
          flex: 1; padding: 13px 0; border: none; background: transparent; cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 12px; font-weight: 600; transition: all .18s; position: relative;
          letter-spacing: .01em;
        }
        .lp-design-tab.active {
          color: #00c896;
          border-bottom: 2.5px solid #00c896;
        }
        .lp-design-tab.inactive { color: #444; }
        .lp-design-tab.inactive:hover { color: #888; }

        /* ── add section btn ── */
        .lp-add-section-btn {
          width: 100%; padding: 12px; margin-bottom: 16px;
          border-radius: 10px; border: 1.5px dashed #252528; background: transparent;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px; font-weight: 700; color: #444;
          cursor: pointer; transition: all .18s;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .lp-add-section-btn:hover {
          border-color: #00c896;
          color: #00c896;
          background: rgba(0,200,150,.04);
        }

        /* ── job targeting ── */
        .lp-job-intro { font-size: 14px; color: #777; margin-bottom: 16px; line-height: 1.7; }
        .lp-job-textarea {
          width: 100%; resize: vertical; padding: 14px 16px;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px; color: #ccc; line-height: 1.7;
          background: #141416; border: 1.5px solid #252528; border-radius: 10px;
          outline: none; transition: border-color .2s; box-sizing: border-box;
        }
        .lp-job-textarea::placeholder { color: #383838; }
        .lp-job-textarea:focus { border-color: #00c896; box-shadow: 0 0 0 3px rgba(0,200,150,.06); }
        .lp-job-submit {
          margin-top: 14px; width: 100%; padding: 13px;
          border-radius: 10px; border: none; cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px; font-weight: 800; color: #fff; letter-spacing: .01em;
          background: linear-gradient(135deg, #059669, #047857);
          box-shadow: 0 4px 16px rgba(5,150,105,.3);
          transition: all .2s;
        }
        .lp-job-submit:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(5,150,105,.45);
        }
        .lp-job-submit:disabled { opacity: .35; cursor: not-allowed; box-shadow: none; transform: none; }

        /* ── loading state ── */
        .lp-loading {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 60px 0; gap: 20px; animation: lpFadeIn .3s both;
        }
        .lp-loading-ring {
          width: 44px; height: 44px; border-radius: 50%;
          border: 3px solid #1f1f23; border-top-color: #00c896;
          animation: lpSpin .75s linear infinite;
        }
        @keyframes lpSpin { to { transform: rotate(360deg); } }
        .lp-loading-title { font-size: 15px; font-weight: 700; color: #e0e2e8; }
        .lp-loading-sub { font-size: 12px; color: #444; margin-top: 3px; }

        /* ── AI result ── */
        .lp-ai-result { animation: lpFadeIn .3s both; }
        @keyframes lpFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: none; }
        }
        .lp-ai-text {
          font-size: 13px; line-height: 1.9; color: #b0b4c0; white-space: pre-wrap;
          background: #111114; border: 1px solid #1f1f23;
          border-radius: 10px; padding: 16px;
        }
        .lp-ai-text strong { color: #00c896; font-weight: 700; }
        .lp-regen-btn {
          margin-top: 16px; padding: 9px 20px; border-radius: 9px; border: none; cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 12px; font-weight: 800; color: #fff;
          transition: all .18s; display: inline-flex; align-items: center; gap: 7px;
          letter-spacing: .01em;
        }
        .lp-regen-btn:hover { transform: translateY(-1px); filter: brightness(1.12); }

        /* ── empty state ── */
        .lp-empty {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 52px 20px; text-align: center; animation: lpFadeIn .3s both;
        }
        .lp-empty-icon {
          width: 64px; height: 64px; border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          font-size: 26px; margin-bottom: 18px;
        }
        .lp-empty-title {
          font-size: 17px; font-weight: 800; color: #e8eaf0;
          margin-bottom: 10px; font-family: 'Syne', sans-serif; letter-spacing: -.02em;
        }
        .lp-empty-hint {
          font-size: 13px; color: #555; line-height: 1.7;
          max-width: 230px; margin-bottom: 28px;
        }
        .lp-empty-btn {
          padding: 11px 26px; border-radius: 9px; border: none; cursor: pointer;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px; font-weight: 800; color: #000;
          background: #00c896;
          box-shadow: 0 3px 14px rgba(0,200,150,.3);
          transition: all .15s; letter-spacing: .01em;
        }
        .lp-empty-btn:hover {
          background: #00dba6;
          box-shadow: 0 6px 20px rgba(0,200,150,.45);
          transform: translateY(-1px);
        }
      `}</style>

      <div className="lp-root">

        {/* ══ Tab Switcher ══ */}
        <div className="lp-tabs">
          <button
            className={`lp-tab ${activePanel === "edit" ? "active" : "inactive"}`}
            onClick={() => { setActivePanel("edit"); closeAI(); }}
          >
            ✏️ Edit
          </button>
          <button
            className={`lp-tab ${activePanel === "design" ? "active" : "inactive"}`}
            onClick={() => setActivePanel("design")}
          >
            🎨 Design
          </button>
          <button
            className="lp-tab lp-tab-ai"
            onClick={() => { setActivePanel("edit"); if (!aiPanel) runAI("improve"); }}
          >
            ✦ AI Assist
          </button>
          <button
            className={`lp-tab ${activePanel === "cover" ? "active" : "inactive"}`}
            style={{ marginLeft: 0 }}
            onClick={() => { setActivePanel("cover"); if (aiPanel !== "coverLetter") { setAiPanel("coverLetter"); runAI("coverLetter"); } }}
          >
            ✉ Cover Letter
          </button>
        </div>

        {/* ══ Edit Panel Content ══ */}
        {activePanel === "edit" && (
          <>
            {/* AI panel header */}
            {showAI && (
              <div className="lp-ai-header">
                <div className="lp-ai-header-left">
                  <span className="lp-ai-icon" style={{ background: `${aiMeta.color}18`, color: aiMeta.color }}>
                    {aiMeta.icon}
                  </span>
                  <span className="lp-ai-title">{aiMeta.title || "AI Tools"}</span>
                </div>
                <button className="lp-close-btn" onClick={closeAI} aria-label="Close AI">
                  <CloseIcon />
                </button>
              </div>
            )}

            {showAI ? (
              <div className="lp-scroll">
                {aiPanel === "score" && <ScorePanel score={score} resumeId={activeId} />}
                {aiPanel === "ats"   && <ATSPanel   ats={ats}   />}
                {aiPanel === "job" && !jobOptimized && !aiContent && (
                  <div style={{ animation: "lpFadeIn .3s both" }}>
                    <p className="lp-job-intro">Paste a job description — AI will tailor your resume and show you exactly which keywords are missing.</p>
                    <textarea className="lp-job-textarea" value={jobDesc} onChange={e => setJobDesc(e.target.value)} rows={9}
                      placeholder={"Paste job description here…\n\nExample:\nWe're looking for a Junior Engineer…\n• Python or JavaScript\n• REST APIs\n• Cloud experience preferred"}
                    />
                    <button className="lp-job-submit" onClick={() => { setJobOptimized(true); runAI("job"); }} disabled={!jobDesc.trim()}>
                      Optimize for This Job →
                    </button>
                    {gap && gap.missing.length > 0 && (
                      <div style={{ marginTop: 16 }}>
                        <KeywordGapPanel gap={gap} />
                      </div>
                    )}
                  </div>
                )}
                {aiPanel !== "score" && aiPanel !== "ats" && isLoading && (
                  <div className="lp-loading">
                    <div className="lp-loading-ring" />
                    <div style={{ textAlign: "center" }}>
                      <div className="lp-loading-title">AI is analyzing…</div>
                      <div className="lp-loading-sub">Generating insights, hang tight</div>
                    </div>
                  </div>
                )}
                {aiPanel !== "score" && aiPanel !== "ats" && !isLoading && aiContent && (
                  <div className="lp-ai-result">
                    <div className="lp-ai-text">
                      {aiContent.split(/(\*\*.*?\*\*)/g).map((part, i) =>
                        part.startsWith("**") && part.endsWith("**")
                          ? <strong key={i}>{part.slice(2, -2)}</strong>
                          : <span key={i}>{part}</span>
                      )}
                    </div>
                    <button className="lp-regen-btn"
                      style={{ background: aiPanel === "job" ? "#059669" : "#18181c", boxShadow: aiPanel === "job" ? "0 3px 12px rgba(5,150,105,.3)" : "0 3px 12px rgba(0,0,0,.3)", border: "1px solid #2a2a2e" }}
                      onClick={aiPanel === "job" ? () => { setJobOptimized(false); setAiContent(""); setJobDesc(""); } : () => runAI(aiPanel)}
                    >
                      {aiPanel === "job" ? <><ArrowLeftIcon /> Try Different Job</> : <><RegenerateIcon /> Regenerate</>}
                    </button>
                  </div>
                )}
                {(aiPanel === "improve" || aiPanel === "interview" || aiPanel === "projects" || aiPanel === "coverLetter") && !isLoading && !aiContent && (() => {
                  const m = EMPTY_META[aiPanel];
                  const accent = aiMeta.color || "#6366f1";
                  return (
                    <div className="lp-empty">
                      <div className="lp-empty-icon" style={{ background: `${accent}14`, color: accent }}>{m.emoji}</div>
                      <div className="lp-empty-title">{m.q}</div>
                      <div className="lp-empty-hint">{m.hint}</div>
                      <button className="lp-empty-btn" onClick={() => runAI(aiPanel)}>{m.btn}</button>
                    </div>
                  );
                })()}
              </div>
            ) : (
              /* ── Edit form ── */
              <>
                {/* Section nav header */}
                <div className="lp-step-nav">
                  <button
                    className="lp-step-nav-arrow"
                    onClick={goBack}
                    disabled={activeStep === 0}
                  >‹</button>
                  <div className="lp-step-nav-info">
                    <div className="lp-step-nav-counter">
                      {activeStep + 1} of {STEPS.length}
                    </div>
                    <div className="lp-step-nav-label">
                      {STEPS[activeStep]?.label}
                    </div>
                  </div>
                  <button
                    className="lp-step-nav-arrow"
                    onClick={goNext}
                    disabled={activeStep === STEPS.length - 1}
                  >›</button>
                </div>

                {/* Section quick-jump pills */}
                <div className="lp-pills-row">
                  {STEPS.map((s, i) => (
                    <button
                      key={s.id}
                      className={`lp-pill ${i === activeStep ? "active" : "inactive"}`}
                      onClick={() => { setActiveStep(i); scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" }); }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {/* Scrollable form */}
                <div className="lp-scroll" ref={scrollRef}>
                  <div className="lp-step-content" key={activeStep}>
                    {renderStepForm()}
                  </div>
                </div>

                {/* Footer nav */}
                <div className="lp-step-footer">
                  <button className="lp-btn-back" onClick={goBack} disabled={activeStep === 0}>← Back</button>
                  <span className="lp-step-counter">{activeStep + 1} / {STEPS.length}</span>
                  <button className="lp-btn-next" onClick={goNext} disabled={activeStep === STEPS.length - 1}>
                    {activeStep === STEPS.length - 1 ? "Done ✓" : "Next →"}
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* ══ Design Panel Content ══ */}
        {activePanel === "design" && (
          <>
            <div className="lp-design-tabs">
              {DESIGN_TABS.map(t => (
                <button
                  key={t.key}
                  className={`lp-design-tab ${designTab === t.key ? "active" : "inactive"}`}
                  onClick={() => setDesignTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="lp-scroll">
              {designTab === "design" && (
                <DesignPanel design={design} setDesign={setDesign} />
              )}
              {designTab === "sections" && (
                <div>
                  <button
                    className="lp-add-section-btn"
                    onClick={() => setShowAddSection(true)}
                  >
                    <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
                    Add New Section
                  </button>
                  <SectionManager
                    sections={sections} onToggle={toggleSection}
                    onReorder={reorderSections} onRemove={removeSection}
                    accent={design.accent} design={design} setDesign={setDesign}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}

/* ── Icons ──────────────────────────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1 1l10 10M11 1 1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
function RegenerateIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1.5 6a4.5 4.5 0 1 0 .9-2.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M1.5 2v2.5H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function ArrowLeftIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M10 6H2M5 3 2 6l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}