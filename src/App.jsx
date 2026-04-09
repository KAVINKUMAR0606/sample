import { useState, useCallback, useRef, useMemo } from "react";
import { Routes, Route, useNavigate }             from "react-router-dom";
import { calcScore, calcATS, calcKeywordGap } from "./utils/scoring";
import { useResumeState }                         from "./hooks/useResumeState";
import { useResumes }                             from "./hooks/useResumes";
import { useAI }                                  from "./hooks/useAI";
import { useResumeActions }                       from "./hooks/useResumeActions";
import TemplateRenderer                           from "./templates/engine/TemplateRenderer";

import LandingPage       from "./components/LandingPage";
import WizardFlow        from "./components/wizard/WizardFlow";
import FullScreenPreview from "./components/canvas/FullScreenPreview";
import BuilderPage       from "./pages/BuilderPage";
import SharedResumePage  from "./pages/SharedResumePage";

export default function App() {
  const navigate = useNavigate();

  // ── UI state ──────────────────────────────────────────────────────────────
  const [activePanel,       setActivePanel]       = useState("edit");
  const [designTab,         setDesignTab]         = useState("design");
  const [field,             setField]             = useState("Computer Science / IT");
  const [blockSettingsId,   setBlockSettingsId]   = useState(null);
  const [leftPanelWidth]                          = useState(420);
  const [showLayoutBuilder, setShowLayoutBuilder] = useState(false);
  const [showAddSection,    setShowAddSection]    = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showResumeManager, setShowResumeManager] = useState(false);
  const [mobileOpen,        setMobileOpen]        = useState(false);
  const [activeStep,        setActiveStep]        = useState(0);

  const [showWizard, setShowWizard] = useState(false);

  const canvasRef = useRef(null);

  // ── Multi-resume management ───────────────────────────────────────────────
  const {
    resumes, activeId, activeResume,
    setActiveId, createResume, deleteResume, duplicateResume, renameResume,
  } = useResumes();

  const {
    resumeData, design, sections, template,
    setDesign, setSections, setTemplate, setResumeData,
    undo, redo, reset, canUndo, canRedo,
    reorderSections, toggleSection, appendSection, removeSection,
    update, updateList, addItem, removeItem, addSkill, removeSkill,
    loadResume,
  } = useResumeState(activeResume);

  // ── Action callbacks ──────────────────────────────────────────────────────
  const {
    pdfLoading,
    docxLoading,
    handleSwitchResume,
    handleCreateResume,
    handleDuplicateResume,
    handleTemplateChange,
    downloadPDF,
    downloadDOCX,
    handleImport,
  } = useResumeActions({
    resumes, setActiveId, createResume, duplicateResume, loadResume,
    update, setTemplate, setDesign, setSections, setShowTemplateModal,
    resumeData,
  });

  // ── AI ────────────────────────────────────────────────────────────────────
  const {
    aiPanel, setAiPanel,
    isLoading, aiContent, setAiContent,
    jobDesc, setJobDesc, jobOptimized, setJobOptimized,
    runAI,
  } = useAI({ resumeData, field });

  // ── Scoring ───────────────────────────────────────────────────────────────
  const score = useMemo(() => calcScore(resumeData), [resumeData]);
  const ats   = useMemo(() => calcATS(resumeData),   [resumeData]);
  const gap   = useMemo(() => calcKeywordGap(jobDesc, resumeData), [jobDesc, resumeData]);

  // ── Shared hidden print area ──────────────────────────────────────────────
  const renderTemplate = useCallback(() => (
    <TemplateRenderer
      selectedTemplate={template.toLowerCase()}
      data={resumeData}
      design={design}
      sections={sections}
    />
  ), [template, resumeData, design, sections]);

  const printArea = (
    <div id="resume-print-area" style={{ position: "absolute", left: -9999, top: 0, pointerEvents: "none" }}>
      {renderTemplate()}
    </div>
  );

  // ── Shared props passed to BuilderPage ────────────────────────────────────
  const builderProps = {
    resumeData, design, sections, template,
    setDesign, setResumeData,
    undo, redo, reset, canUndo, canRedo,
    reorderSections, toggleSection, appendSection, removeSection,
    update, updateList, addItem, removeItem, addSkill, removeSkill,
    resumes, activeId, activeResume,
    deleteResume, renameResume,
    showResumeManager, setShowResumeManager,
    handleSwitchResume, handleCreateResume, handleDuplicateResume,
    handleTemplateChange,
    showTemplateModal, setShowTemplateModal,
    showLayoutBuilder, setShowLayoutBuilder,
    showAddSection, setShowAddSection,
    blockSettingsId, setBlockSettingsId,
    activePanel, setActivePanel,
    designTab, setDesignTab,
    field, setField,
    activeStep, setActiveStep,
    mobileOpen, setMobileOpen,
    leftPanelWidth,
    aiPanel, setAiPanel,
    isLoading, aiContent, setAiContent,
    jobDesc, setJobDesc, jobOptimized, setJobOptimized,
    runAI,
    score, ats, gap,
    pdfLoading, downloadPDF,
    downloadDOCX, docxLoading,
    downloadDOCX,
    resumeData, template,
    canvasRef,
    printArea,
  };

  // ── Routes ────────────────────────────────────────────────────────────────
  return (
    <Routes>
      <Route path="/" element={
        <LandingPage
          onStart={() => navigate("/builder")}
          onBuildFresh={() => { navigate("/builder"); setShowWizard(true); }}
          onImport={handleImport}
        />
      } />

      <Route path="/preview" element={
        <FullScreenPreview
          renderTemplate={renderTemplate}
          onClose={() => navigate("/builder")}
        />
      } />

      <Route path="/r/:hash" element={<SharedResumePage />} />

      <Route path="/builder" element={
        <>
          {showWizard && (
            <div style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(0,0,0,.55)", backdropFilter: "blur(4px)" }}>
              <WizardFlow
                resumeData={resumeData}
                update={update} updateList={updateList}
                addItem={addItem} addSkill={addSkill} removeSkill={removeSkill}
                field={field} setField={setField}
                template={template}
                onTemplateChange={handleTemplateChange}
                renderTemplate={renderTemplate}
                onDone={() => setShowWizard(false)}
                onDownload={downloadPDF}
              />
            </div>
          )}
          <BuilderPage {...builderProps} />
        </>
      } />
    </Routes>
  );
}
