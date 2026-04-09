import { useParams, useNavigate } from "react-router-dom";
import { decodeResumeFromHash }   from "../utils/shareResume";
import TemplateRenderer           from "../templates/engine/TemplateRenderer";
import A4Canvas                   from "../components/canvas/A4Canvas";
import ScaledCanvas               from "../components/builder/ScaledCanvas";
import ErrorBoundary              from "../components/ui/ErrorBoundary";
import { DEFAULT_DESIGN }         from "../constants/design";
import { getTemplatePreset }      from "../templates/templateConfig";

export default function SharedResumePage() {
  const { hash }   = useParams();
  const navigate   = useNavigate();
  const decoded    = decodeResumeFromHash(hash || "");

  if (!decoded) {
    return (
      <div style={{ height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#08080a", color: "#555", fontFamily: "DM Sans, system-ui, sans-serif", gap: 12 }}>
        <div style={{ fontSize: 32 }}>🔗</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#888" }}>Invalid or expired link</div>
        <button onClick={() => navigate("/")} style={{ marginTop: 8, padding: "8px 20px", background: "#1a1a1e", border: "1px solid #2a2a2e", borderRadius: 8, color: "#aaa", cursor: "pointer", fontSize: 13 }}>
          Go Home
        </button>
      </div>
    );
  }

  const { resumeData, template } = decoded;
  const preset  = getTemplatePreset(template || "Modern");
  const design  = { ...DEFAULT_DESIGN, ...preset.design };
  const sections = preset.sections;

  return (
    <div style={{ minHeight: "100vh", background: "#08080a", display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 16px 48px", fontFamily: "DM Sans, system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#fff", fontFamily: "Syne, sans-serif", letterSpacing: "-.03em" }}>
          Smart<span style={{ color: "#00c896" }}>Resume</span>
        </span>
        <span style={{ fontSize: 11, color: "#444", background: "#111114", border: "1px solid #1f1f23", borderRadius: 20, padding: "3px 10px", fontWeight: 600 }}>
          Shared Resume
        </span>
      </div>

      <div style={{ borderRadius: 8, overflow: "hidden", boxShadow: "0 20px 80px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.05)" }}>
        <ScaledCanvas scale={0.85}>
          <A4Canvas>
            <ErrorBoundary>
              <TemplateRenderer
                selectedTemplate={(template || "modern").toLowerCase()}
                data={resumeData}
                design={design}
                sections={sections}
              />
            </ErrorBoundary>
          </A4Canvas>
        </ScaledCanvas>
      </div>

      <button
        onClick={() => navigate("/")}
        style={{ marginTop: 24, padding: "10px 24px", background: "#00c896", border: "none", borderRadius: 9, color: "#000", fontWeight: 800, fontSize: 13, cursor: "pointer" }}
      >
        Build Your Own Resume →
      </button>
    </div>
  );
}
