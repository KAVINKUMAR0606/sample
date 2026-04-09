import { useState }    from "react";
import { useNavigate }  from "react-router-dom";
import TopNav           from "../components/builder/TopNav";
import LeftPanel        from "../components/builder/LeftPanel";
import PreviewPanel     from "../components/builder/PreviewPanel";
import ResumeManager    from "../components/builder/ResumeManager";
import { buildShareURL } from "../utils/shareResume";

export default function BuilderPage({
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
  canvasRef,
  printArea,
}) {
  const navigate = useNavigate();
  const [shareCopied, setShareCopied] = useState(false);

  const handleShareLink = () => {
    const url = buildShareURL(resumeData, template);
    navigator.clipboard.writeText(url).then(() => {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    });
  };

  const gridCols = `${leftPanelWidth}px 1fr`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&family=Poppins:wght@400;600;700&family=Roboto:wght@400;700&family=Open+Sans:wght@400;600&family=Montserrat:wght@400;700&family=Lato:wght@400;700&family=Inter:wght@400;600;700&family=Raleway:wght@400;600;700&family=Nunito:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&family=Playfair+Display:wght@400;700&family=Merriweather:wght@400;700&display=swap');
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        * { box-sizing: border-box; }
      `}</style>

      {printArea}

      {showResumeManager && (
        <ResumeManager
          resumes={resumes}
          activeId={activeId}
          onSwitch={handleSwitchResume}
          onCreate={handleCreateResume}
          onDelete={deleteResume}
          onDuplicate={handleDuplicateResume}
          onRename={renameResume}
          onClose={() => setShowResumeManager(false)}
        />
      )}

      <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: "DM Sans, Inter, system-ui, sans-serif", overflow: "hidden" }}>

        <TopNav
          score={score}
          canUndo={canUndo} canRedo={canRedo} undo={undo} redo={redo} reset={reset}
          setShowTemplateModal={setShowTemplateModal}
          setShowLayoutBuilder={setShowLayoutBuilder}
          setShowAddSection={setShowAddSection}
          setPage={(p) => navigate(p === "landing" ? "/" : `/${p}`)}
          resumeCount={resumes.length}
          activeResumeName={activeResume?.name}
          onOpenResumeManager={() => setShowResumeManager(true)}
          pdfLoading={pdfLoading} downloadPDF={downloadPDF}
          downloadDOCX={downloadDOCX} docxLoading={docxLoading}
          onShareLink={handleShareLink} shareCopied={shareCopied}
          setFullScreenPreview={(v) => { if (v) navigate("/preview"); }}
        />

        <div
          style={{ flex: 1, display: "grid", gridTemplateColumns: gridCols, overflow: "hidden", transition: "grid-template-columns 0.25s ease" }}
          className="builder-grid"
        >
          <div
            className={`builder-left-panel${mobileOpen ? " open" : ""}`}
            style={{ overflow: "hidden", display: "flex", flexDirection: "column", borderRight: "1px solid #222" }}
          >
            <LeftPanel
              activePanel={activePanel} setActivePanel={setActivePanel}
              resumeData={resumeData}
              update={update} updateList={updateList}
              addItem={addItem} removeItem={removeItem}
              addSkill={addSkill} removeSkill={removeSkill}
              setResumeData={setResumeData}
              field={field} setField={setField}
              aiPanel={aiPanel} setAiPanel={setAiPanel}
              designTab={designTab} setDesignTab={setDesignTab}
              score={score} ats={ats} gap={gap}
              design={design} setDesign={setDesign}
              sections={sections} toggleSection={toggleSection}
              reorderSections={reorderSections} removeSection={removeSection}
              setShowAddSection={setShowAddSection}
              isLoading={isLoading} aiContent={aiContent}
              jobDesc={jobDesc} setJobDesc={setJobDesc}
              jobOptimized={jobOptimized} setJobOptimized={setJobOptimized}
              setAiContent={setAiContent}
              runAI={runAI}
              template={template}
              activeStep={activeStep} setActiveStep={setActiveStep}
              activeId={activeId}
            />
          </div>

          <PreviewPanel
            canvasRef={canvasRef}
            template={template} design={design} setDesign={setDesign}
            sections={sections} resumeData={resumeData}
            showTemplateModal={showTemplateModal} setShowTemplateModal={setShowTemplateModal}
            onTemplateChange={handleTemplateChange}
            blockSettingsId={blockSettingsId} setBlockSettingsId={setBlockSettingsId}
            showLayoutBuilder={showLayoutBuilder} setShowLayoutBuilder={setShowLayoutBuilder}
            showAddSection={showAddSection} setShowAddSection={setShowAddSection}
            appendSection={appendSection}
            removeSection={removeSection}
          />
        </div>

        <button
          className="builder-mobile-toggle"
          onClick={() => setMobileOpen(o => !o)}
          title={mobileOpen ? "Close panel" : "Open edit panel"}
        >
          {mobileOpen ? "✕" : "✎"}
        </button>
      </div>
    </>
  );
}
