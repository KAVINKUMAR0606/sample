import { SectionRenderer } from "./SectionRenderer";
import TemplateHeader      from "./TemplateHeader";
import { resolveColumns, resolveBg } from "../utils/templateUtils";

export default function ProfessionalTemplate({ data, design, sections }) {
  const A             = design?.accent        || "#1d4ed8";
  const font          = design?.font          || "'Open Sans', sans-serif";
  const align         = design?.alignment     || "left";
  const fontSize      = design?.fontSize      || 11;
  const lineHeight    = design?.lineHeight    || 1.5;
  const letterSpacing = design?.letterSpacing || 0;
  const bgColor       = design?.bgColor       || "#ffffff";
  const bgStyle       = design?.bgStyle       || "plain";
  const dividerStyle  = design?.dividerStyle  || "line";
  const blockStyles   = design?.blockStyles   || {};
  const blockSettings = design?.blockSettings || {};
  const layout        = design?.layout        || "sidebar";
  const colAssign     = design?.colAssign;
  const showSignature = design?.showSignature;
  const signatureText = design?.signatureText || "";

  const allIds = sections
    ? sections.map(s => s.id)
    : ["objective", "education", "skills", "projects", "certifications", "experience"];
  const visibleIds = sections
    ? sections.filter(s => s.visible).map(s => s.id)
    : allIds;

  const { left: leftIds, right: rightIds, full: fullIds, colTemplate } =
    resolveColumns(allIds, layout, colAssign, "professional");

  const rendererProps = {
    data, design, sections, visibleIds, allIds,
    accent: A, dividerStyle, blockStyles, blockSettings,
    fontSize, letterSpacing, lineHeight, templateId: "professional",
  };

  // Sidebar sections get white-on-accent treatment
  const sidebarRendererProps = {
    ...rendererProps,
    accent: "rgba(255,255,255,0.92)",
    dividerStyle: "none",
  };

  const isSidebar = layout === "sidebar" || layout === "two-col";

  return (
    <div style={{ fontFamily: font, fontSize, lineHeight, letterSpacing, color: "#1a1a2e", ...resolveBg(bgStyle, bgColor, A) }}>

      {/* ── Header: solid color band ── */}
      <div style={{ background: A, padding: "20px 24px 18px", position: "relative", overflow: "hidden" }}>
        {/* Subtle geometric accent */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0,
          width: 6, background: "rgba(255,255,255,0.15)",
        }} />
        <div style={{
          position: "absolute", right: 6, top: 0, bottom: 0,
          width: 3, background: "rgba(255,255,255,0.08)",
        }} />

        <TemplateHeader
          personal={data.personal}
          design={design}
          fontSize={fontSize}
          letterSpacing={letterSpacing}
          align={align}
          headerStyle={{}}
          nameStyle={{ fontSize: 23, fontWeight: 700, color: "white", letterSpacing: "0.2px" }}
          titleStyle={{ fontSize: fontSize, color: "rgba(255,255,255,0.72)", fontWeight: 400, marginTop: 3 }}
          contactStyle={{ fontSize: fontSize - 1 }}
          contactColor="rgba(255,255,255,0.85)"
        />
      </div>

      {/* ── Accent strip ── */}
      <div style={{ height: 4, background: `linear-gradient(90deg, ${A}ee, ${A}60, transparent)` }} />

      {/* ── Body ── */}
      {isSidebar && layout !== "single" ? (
        <div style={{ display: "grid", gridTemplateColumns: colTemplate }}>

          {/* Left sidebar — dark accent background */}
          <div style={{ background: A, padding: "18px 16px", minHeight: 400 }}>
            {fullIds.length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <SectionRenderer ids={fullIds} {...sidebarRendererProps} />
              </div>
            )}
            <SectionRenderer ids={leftIds} {...sidebarRendererProps} />
          </div>

          {/* Right main content */}
          <div style={{ padding: "18px 22px" }}>
            <SectionRenderer ids={rightIds} {...rendererProps} />

            {showSignature && (
              <div style={{ marginTop: 20, paddingTop: 12, borderTop: `1px solid ${A}20`, textAlign: align }}>
                <div style={{ fontSize: fontSize - 1, color: "#9ca3af", fontStyle: "italic" }}>Signature</div>
                <div style={{ fontSize: fontSize + 4, fontFamily: "'Playfair Display', serif", color: A, marginTop: 4 }}>
                  {signatureText || data.personal.name}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{ padding: "18px 24px" }}>
          {fullIds.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <SectionRenderer ids={fullIds} {...rendererProps} />
            </div>
          )}
          <SectionRenderer ids={[...leftIds, ...rightIds]} {...rendererProps} />

          {showSignature && (
            <div style={{ marginTop: 20, paddingTop: 12, borderTop: `1px solid ${A}20`, textAlign: align }}>
              <div style={{ fontSize: fontSize - 1, color: "#9ca3af", fontStyle: "italic" }}>Signature</div>
              <div style={{ fontSize: fontSize + 4, fontFamily: "'Playfair Display', serif", color: A, marginTop: 4 }}>
                {signatureText || data.personal.name}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
