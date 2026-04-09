import A4Canvas          from "../canvas/A4Canvas";
import ScaledCanvas      from "./ScaledCanvas";
import TemplateModal     from "./TemplateModal";
import BlockSettingsPanel from "../design/BlockSettingsPanel";
import LayoutBuilder     from "../design/LayoutBuilder";
import AddSectionModal   from "../design/AddSectionModal";
import TemplateRenderer  from "../../templates/engine/TemplateRenderer";
import ErrorBoundary     from "../ui/ErrorBoundary";

export default function PreviewPanel({
  canvasRef, template, design, setDesign,
  sections, resumeData,
  showTemplateModal, setShowTemplateModal, onTemplateChange,
  blockSettingsId, setBlockSettingsId,
  showLayoutBuilder, setShowLayoutBuilder,
  showAddSection, setShowAddSection, appendSection, removeSection,
}) {
  const scale = 0.78;
  const fontName = design.font.split(",")[0];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;600;700&display=swap');

        .pp-root {
          position: relative;
          display: flex;
          flex-direction: column;
          background: #08080a;
          height: 100%;
          overflow: hidden;
        }

        .pp-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 20px;
          border-bottom: 1px solid #1a1a1e;
          flex-shrink: 0;
          background: #0c0c0f;
        }
        .pp-bar-lbl {
          font-size: 11px;
          color: #3a3a40;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .08em;
        }
        .pp-bar-tag {
          font-size: 11px;
          background: #111114;
          color: #555;
          border: 1.5px solid #1e1e22;
          padding: 4px 12px;
          border-radius: 20px;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .pp-bar-tag-dot {
          width: 6px; height: 6px; border-radius: 50%;
          flex-shrink: 0;
        }

        .pp-body {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 32px 28px;
          overflow-y: auto;
          /* deep dot-grid background */
          background-color: #08080a;
          background-image:
            radial-gradient(circle at 50% 0%, rgba(0,200,150,.04) 0%, transparent 55%),
            radial-gradient(circle, #1c1c20 1px, transparent 1px);
          background-size: 100% 100%, 22px 22px;
          scrollbar-width: thin;
          scrollbar-color: #1e1e22 transparent;
        }
        .pp-body::-webkit-scrollbar { width: 3px; }
        .pp-body::-webkit-scrollbar-thumb { background: #1e1e22; border-radius: 3px; }

        .pp-canvas-wrap {
          border-radius: 6px;
          box-shadow:
            0 0 0 1px rgba(255,255,255,.04),
            0 4px 40px rgba(0,0,0,.7),
            0 20px 80px rgba(0,0,0,.5);
          transition: box-shadow .4s, transform .35s;
        }
        .pp-canvas-wrap:hover {
          box-shadow:
            0 0 0 1px rgba(255,255,255,.07),
            0 8px 60px rgba(0,0,0,.85),
            0 30px 100px rgba(0,0,0,.6);
          transform: translateY(-3px);
        }

        .pp-foot {
          padding: 11px 20px;
          border-top: 1px solid #1a1a1e;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #0c0c0f;
          flex-shrink: 0;
        }
        .pp-live {
          display: flex; align-items: center; gap: 7px;
          font-size: 11px; font-weight: 700; color: #3a3a40;
          font-family: 'DM Sans', system-ui, sans-serif;
          text-transform: uppercase; letter-spacing: .07em;
        }
        .pp-live-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 6px rgba(16,185,129,.75);
          animation: ppPulse 2s ease-in-out infinite;
        }
        @keyframes ppPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .5; transform: scale(.7); }
        }
        .pp-accent-badge {
          display: flex; align-items: center; gap: 6px;
          font-size: 11px; color: #3a3a40;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-weight: 600; text-transform: uppercase; letter-spacing: .07em;
        }
      `}</style>

      <div className="pp-root">

        {/* Top bar */}
        <div className="pp-bar">
          <span className="pp-bar-lbl">Live preview</span>
          <span className="pp-bar-tag">
            <span
              className="pp-bar-tag-dot"
              style={{ background: design.accent, boxShadow: `0 0 5px ${design.accent}99` }}
            />
            <span style={{ textTransform: "capitalize" }}>{template}</span>
            <span style={{ color: "#2e2e34" }}>·</span>
            <span>{fontName}</span>
          </span>
        </div>

        {/* Canvas */}
        <div className="pp-body">
          <div className="pp-canvas-wrap">
            <ScaledCanvas scale={scale}>
              <div onClick={e => e.stopPropagation()}>
                <A4Canvas canvasRef={canvasRef}>
                  <ErrorBoundary>
                    <TemplateRenderer
                      selectedTemplate={template.toLowerCase()}
                      data={resumeData}
                      design={design}
                      sections={sections}
                    />
                  </ErrorBoundary>
                </A4Canvas>
              </div>
            </ScaledCanvas>
          </div>
        </div>

        {/* Footer */}
        <div className="pp-foot">
          <div className="pp-live">
            <div className="pp-live-dot" />
            Live
          </div>
          <div className="pp-accent-badge">
            <span style={{
              display: "inline-block", width: 9, height: 9, borderRadius: "50%",
              background: design.accent,
              boxShadow: `0 0 6px ${design.accent}aa`,
            }} />
            Accent
          </div>
        </div>

        {/* Modals */}
        <div onClick={e => e.stopPropagation()}>
          {showTemplateModal && (
            <TemplateModal
              current={template}
              onChange={onTemplateChange}
              onClose={() => setShowTemplateModal(false)}
              resumeData={resumeData}
            />
          )}
          {blockSettingsId && (
            <BlockSettingsPanel
              blockId={blockSettingsId} design={design} setDesign={setDesign}
              onClose={() => setBlockSettingsId(null)}
            />
          )}
          {showLayoutBuilder && (
            <LayoutBuilder
              design={design} setDesign={setDesign} sections={sections}
              onClose={() => setShowLayoutBuilder(false)}
            />
          )}
          {showAddSection && (
            <AddSectionModal
              existingSections={sections}
              onAdd={sec => appendSection(sec)}
              onRemove={id => removeSection(id)}
              onClose={() => setShowAddSection(false)}
            />
          )}
        </div>
      </div>
    </>
  );
}