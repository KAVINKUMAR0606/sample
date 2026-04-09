import { useState, useRef, useEffect } from "react";
import { CAREER_PROFILES }  from "../../constants/wizard";
import { getTemplatePreset } from "../../templates/templateConfig";
import ScaledCanvas          from "../builder/ScaledCanvas";
import A4Canvas              from "../canvas/A4Canvas";
import { StepProfile, StepTemplate, StepPersonal, StepEducation, StepSkills, StepProjects } from "./WizardSteps";
import StepFinalize          from "./StepFinalize";

const STEPS = [
  { id: "profile",   label: "Profile",   icon: "◎" },
  { id: "template",  label: "Template",  icon: "▣" },
  { id: "personal",  label: "Personal",  icon: "◈" },
  { id: "education", label: "Education", icon: "◇" },
  { id: "skills",    label: "Skills",    icon: "◆" },
  { id: "projects",  label: "Projects",  icon: "◉" },
  { id: "finalize",  label: "Finalize",  icon: "✦" },
];

/* ─── Step Indicator ─────────────────────────────────────────────────────── */
function StepIndicator({ step, onJump }) {
  return (
    <div className="wz-step-track">
      {STEPS.map((s, i) => {
        const done   = i < step;
        const active = i === step;
        return (
          <div key={s.id} className="wz-step-item">
            {i > 0 && (
              <div className={`wz-step-line ${done ? "done" : ""}`} />
            )}
            <div className="wz-step-node-wrap">
              <div
                className={`wz-step-node ${done ? "done" : active ? "active" : "idle"}`}
                onClick={() => done && onJump(i)}
                title={s.label}
              >
                {done ? "✓" : <span className="wz-step-icon">{s.icon}</span>}
              </div>
              <span className={`wz-step-lbl ${active ? "active" : done ? "done" : ""}`}>
                {s.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Preview Shimmer Overlay ────────────────────────────────────────────── */
function PreviewLabel({ template }) {
  return (
    <div className="wz-preview-label">
      <span className="wz-preview-dot" />
      <span>Live Preview</span>
      <span className="wz-preview-sep">·</span>
      <span className="wz-preview-tpl">{template}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function WizardFlow({
  resumeData, update, updateList, addItem, addSkill, removeSkill,
  field, setField,
  template, onTemplateChange,
  renderTemplate,
  onDone, onDownload,
}) {
  const [step, setStep]           = useState(0);
  const [careerProfile, setCareerProfile] = useState(null);
  const [prevStep, setPrevStep]   = useState(0);
  const [animDir, setAnimDir]     = useState("forward");
  const canvasRef                 = useRef(null);

  const progress    = ((step + 1) / STEPS.length) * 100;
  const isFinalStep = STEPS[step].id === "finalize";

  const canAdvance = () => {
    if (step === 0) return !!careerProfile;
    if (step === 2) return !!(resumeData.personal.name?.trim() && resumeData.personal.email?.trim());
    return true;
  };

  const goNext = () => {
    if (!canAdvance()) return;
    setAnimDir("forward");
    setPrevStep(step);
    setStep(s => s + 1);
  };
  const goBack = () => {
    if (step === 0) return;
    setAnimDir("back");
    setPrevStep(step);
    setStep(s => s - 1);
  };
  const goJump = (i) => {
    setAnimDir(i > step ? "forward" : "back");
    setPrevStep(step);
    setStep(i);
  };

  const handleProfileSelect = (profileId, profileSections) => {
    setCareerProfile(profileId);
    const profile = CAREER_PROFILES[profileId];
    // profileSections already resolved by StepProfile conflict dialog
    // If not provided (shouldn't happen), fall back to default
    if (profileSections) {
      onTemplateChange(profile.recommendedTemplate, profileSections);
    } else {
      const presetSections = getTemplatePreset(profile.recommendedTemplate)?.sections || [];
      const ordered        = profile.sectionOrder.map(id => presetSections.find(s => s.id === id)).filter(Boolean);
      const rest           = presetSections.filter(s => !profile.sectionOrder.includes(s.id));
      const sections       = [...ordered, ...rest].map(s => ({ ...s, visible: profile.visibleSections.includes(s.id) }));
      onTemplateChange(profile.recommendedTemplate, sections);
    }
  };

  const renderStep = () => {
    switch (STEPS[step].id) {
      case "profile":   return <StepProfile   careerProfile={careerProfile} onSelect={handleProfileSelect} />;
      case "template":  return <StepTemplate  template={template} careerProfile={careerProfile} onTemplateChange={onTemplateChange} />;
      case "personal":  return <StepPersonal  resumeData={resumeData} update={update} field={field} setField={setField} />;
      case "education": return <StepEducation resumeData={resumeData} updateList={updateList} />;
      case "skills":    return <StepSkills    resumeData={resumeData} addSkill={addSkill} removeSkill={removeSkill} field={field} />;
      case "projects":  return <StepProjects  resumeData={resumeData} updateList={updateList} addItem={addItem} field={field} />;
      case "finalize":  return <StepFinalize  resumeData={resumeData} template={template} onDownload={onDownload} onDone={onDone} />;
      default:          return null;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        .wz-root {
          height: 100vh; display: flex; flex-direction: column;
          font-family: 'DM Sans', system-ui, sans-serif;
          background: #f4f4f5; overflow: hidden; color: #08090a;
        }

        /* ── header ── */
        .wz-header {
          background: #08090a; flex-shrink: 0;
          border-bottom: 1px solid rgba(255,255,255,.06);
        }
        .wz-progress-rail { height: 2px; background: rgba(255,255,255,.06); }
        .wz-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4);
          transition: width .45s cubic-bezier(.22,1,.36,1);
          box-shadow: 0 0 8px rgba(99,102,241,.6);
        }
        .wz-header-inner {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 28px; height: 60px;
        }
        .wz-logo {
          display: flex; align-items: center; gap: 10px; flex-shrink: 0;
          font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px; color: #fff; letter-spacing: -0.03em;
        }
        .wz-logo-mark {
          width: 30px; height: 30px; border-radius: 9px; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; font-size: 13px; font-weight: 900;
          box-shadow: 0 4px 14px rgba(99,102,241,.4);
        }
        .wz-skip-btn {
          font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 600;
          color: #4b5563; background: none; border: none; cursor: pointer;
          padding: 6px 12px; border-radius: 8px;
          transition: color .2s, background .2s; flex-shrink: 0;
        }
        .wz-skip-btn:hover { color: #9ca3af; background: rgba(255,255,255,.05); }

        /* ── step track ── */
        .wz-step-track { display: flex; align-items: center; gap: 0; }
        .wz-step-item { display: flex; align-items: center; }
        .wz-step-line {
          width: 24px; height: 1.5px; border-radius: 2px;
          background: rgba(255,255,255,.1);
          transition: background .35s;
        }
        .wz-step-line.done { background: #6366f1; box-shadow: 0 0 6px rgba(99,102,241,.5); }
        .wz-step-node-wrap { display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .wz-step-node {
          width: 30px; height: 30px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 800; transition: all .25s cubic-bezier(.22,1,.36,1);
          border: 1.5px solid transparent;
        }
        .wz-step-node.idle { background: rgba(255,255,255,.05); color: #4b5563; border-color: rgba(255,255,255,.08); cursor: default; }
        .wz-step-node.done {
          background: #6366f1; color: #fff; cursor: pointer;
          box-shadow: 0 3px 12px rgba(99,102,241,.4);
        }
        .wz-step-node.done:hover { transform: scale(1.12); box-shadow: 0 5px 18px rgba(99,102,241,.55); }
        .wz-step-node.active {
          background: rgba(99,102,241,.15); color: #818cf8;
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,.18);
          animation: stepPulse 2.5s ease-in-out infinite;
        }
        @keyframes stepPulse { 0%,100%{box-shadow:0 0 0 3px rgba(99,102,241,.18)} 50%{box-shadow:0 0 0 5px rgba(99,102,241,.1)} }
        .wz-step-icon { font-size: 13px; }
        .wz-step-lbl { font-size: 9px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #374151; white-space: nowrap; }
        .wz-step-lbl.active { color: #818cf8; }
        .wz-step-lbl.done   { color: #6366f1; }

        /* ── body ── */
        .wz-body { flex: 1; display: grid; grid-template-columns: 440px 1fr; overflow: hidden; }
        .wz-body.full-width { grid-template-columns: 1fr; }

        /* ── form pane ── */
        .wz-form-pane {
          background: #fff; border-right: 1px solid #e4e4e7;
          display: flex; flex-direction: column; overflow: hidden;
        }

        /* step header inside pane */
        .wz-step-header {
          padding: 22px 28px 16px;
          border-bottom: 1px solid #f4f4f5; flex-shrink: 0;
        }
        .wz-step-eyebrow { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: #6366f1; margin-bottom: 4px; }
        .wz-step-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: #08090a; letter-spacing: -0.02em; }

        .wz-form-scroll {
          flex: 1; overflow-y: auto; padding: 20px 28px 16px;
          scrollbar-width: thin; scrollbar-color: #e4e4e7 transparent;
        }
        .wz-form-scroll::-webkit-scrollbar { width: 4px; }
        .wz-form-scroll::-webkit-scrollbar-thumb { background: #e4e4e7; border-radius: 4px; }

        /* step content animation */
        .wz-step-content { animation: stepIn .3s cubic-bezier(.22,1,.36,1) both; }
        @keyframes stepIn { from{opacity:0;transform:translateX(16px)} to{opacity:1;transform:none} }

        /* ── footer nav ── */
        .wz-footer {
          padding: 14px 28px; border-top: 1px solid #f4f4f5; flex-shrink: 0;
          display: flex; justify-content: space-between; align-items: center;
          background: #fafafa;
        }
        .wz-step-counter { font-size: 11px; color: #9ca3af; font-weight: 500; font-variant-numeric: tabular-nums; }

        .wz-btn-back {
          padding: 9px 20px; background: #fff; border: 1.5px solid #e4e4e7; border-radius: 10px;
          cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600; color: #6b7280;
          transition: all .18s; display: flex; align-items: center; gap: 6px;
        }
        .wz-btn-back:hover:not(:disabled) { border-color: #c4c4c7; color: #08090a; transform: translateX(-2px); }
        .wz-btn-back:disabled { opacity: .3; cursor: not-allowed; }

        .wz-btn-next {
          padding: 10px 24px; border-radius: 10px; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 700;
          background: #08090a; color: #fff;
          box-shadow: 0 2px 12px rgba(0,0,0,.15);
          transition: all .18s; display: flex; align-items: center; gap: 6px;
          position: relative; overflow: hidden;
        }
        .wz-btn-next::after {
          content:''; position:absolute; inset:0;
          background: linear-gradient(135deg, rgba(99,102,241,.3), rgba(139,92,246,.2));
          opacity:0; transition: opacity .2s; border-radius:10px;
        }
        .wz-btn-next:hover:not(:disabled)::after { opacity:1; }
        .wz-btn-next:hover:not(:disabled) { transform: translateX(2px); box-shadow: 0 6px 22px rgba(0,0,0,.22); }
        .wz-btn-next:disabled { background: #e4e4e7; color: #9ca3af; cursor: not-allowed; box-shadow: none; }

        .wz-btn-finish {
          padding: 10px 24px; border-radius: 10px; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 700;
          background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff;
          box-shadow: 0 4px 18px rgba(99,102,241,.4);
          transition: all .18s;
        }
        .wz-btn-finish:hover { transform: translateY(-1px); box-shadow: 0 8px 28px rgba(99,102,241,.5); }

        /* ── preview pane ── */
        .wz-preview-pane {
          background: #f4f4f5; display: flex; flex-direction: column; align-items: center;
          overflow-y: auto; padding: 24px 16px 32px;
          position: relative;
        }

        /* subtle grid bg */
        .wz-preview-pane::before {
          content:''; position:absolute; inset:0; pointer-events:none; opacity:.4;
          background-image: linear-gradient(#e4e4e7 1px, transparent 1px), linear-gradient(90deg, #e4e4e7 1px, transparent 1px);
          background-size: 28px 28px;
        }

        .wz-preview-label {
          display: flex; align-items: center; gap: 8px;
          font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em;
          color: #9ca3af; margin-bottom: 16px; position: relative; z-index: 1;
        }
        .wz-preview-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #10b981;
          box-shadow: 0 0 6px rgba(16,185,129,.6); animation: livePulse 2s infinite;
        }
        @keyframes livePulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(.8)} }
        .wz-preview-sep { color: #d1d5db; }
        .wz-preview-tpl { color: #6366f1; font-weight: 700; text-transform: capitalize; }

        .wz-preview-canvas-wrap {
          position: relative; z-index: 1;
          border-radius: 8px; overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,.14), 0 0 0 1px rgba(0,0,0,.06);
          transition: box-shadow .3s;
        }
        .wz-preview-canvas-wrap:hover { box-shadow: 0 28px 80px rgba(0,0,0,.2), 0 0 0 1px rgba(0,0,0,.08); }

        .wz-preview-hint {
          margin-top: 14px; font-size: 11px; color: #9ca3af; text-align: center;
          position: relative; z-index: 1; line-height: 1.5;
        }
        .wz-preview-hint strong { color: #6366f1; font-weight: 600; }

        /* ── compact progress pills (mobile fallback) ── */
        @media (max-width: 900px) {
          .wz-step-track { display: none; }
          .wz-body { grid-template-columns: 1fr; }
          .wz-preview-pane { display: none; }
        }
      `}</style>

      <div className="wz-root">

        {/* ── Header ── */}
        <header className="wz-header">
          <div className="wz-progress-rail">
            <div className="wz-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="wz-header-inner">
            <div className="wz-logo">
              <span className="wz-logo-mark">✦</span>
              SmartResume
            </div>
            <StepIndicator step={step} onJump={goJump} />
            <button className="wz-skip-btn" onClick={onDone}>
              Skip to editor →
            </button>
          </div>
        </header>

        {/* ── Body ── */}
        <div className={`wz-body${STEPS[step].id === 'template' ? ' full-width' : ''}`}>

          {/* Left — Form */}
          <div className="wz-form-pane" style={STEPS[step].id === 'template' ? { borderRight: 'none' } : {}}>

            {STEPS[step].id === 'template' ? (
              /* Template step: full-height, self-contained layout */
              <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div className="wz-step-content" key={step} style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  {renderStep()}
                </div>
                <div className="wz-footer">
                  <button className="wz-btn-back" onClick={goBack} disabled={step === 0}>← Back</button>
                  <span className="wz-step-counter">{step + 1} / {STEPS.length}</span>
                  <button className="wz-btn-next" onClick={goNext} disabled={!canAdvance()}>Next →</button>
                </div>
              </div>
            ) : (
              <>
                {/* Step header */}
                <div className="wz-step-header">
                  <div className="wz-step-eyebrow">Step {step + 1} of {STEPS.length}</div>
                  <div className="wz-step-title">{STEPS[step].label}</div>
                </div>

                {/* Scrollable form area */}
                <div className="wz-form-scroll">
                  <div className="wz-step-content" key={step}>
                    {renderStep()}
                  </div>
                </div>

                {/* Footer nav */}
                <div className="wz-footer">
                  <button className="wz-btn-back" onClick={goBack} disabled={step === 0}>
                    ← Back
                  </button>

                  <span className="wz-step-counter">{step + 1} / {STEPS.length}</span>

                  {!isFinalStep ? (
                    <button
                      className="wz-btn-next"
                      onClick={goNext}
                      disabled={!canAdvance()}
                    >
                      {step === STEPS.length - 2 ? "Finish ✓" : "Next →"}
                    </button>
                  ) : (
                    <div style={{ width: 96 }} />
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right — Preview */}
          {STEPS[step].id !== 'template' && (
            <div className="wz-preview-pane">
              <PreviewLabel template={template} />
              <div className="wz-preview-canvas-wrap">
                <ScaledCanvas scale={0.72}>
                  <div onClick={e => e.stopPropagation()}>
                    <A4Canvas canvasRef={canvasRef}>{renderTemplate(true)}</A4Canvas>
                  </div>
                </ScaledCanvas>
              </div>
              <p className="wz-preview-hint">
                Updates as you type &nbsp;·&nbsp; <strong>Full editing after the wizard</strong>
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}