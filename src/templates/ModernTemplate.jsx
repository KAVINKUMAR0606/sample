import { SectionRenderer } from "./SectionRenderer";
import TemplateHeader      from "./TemplateHeader";
import { resolveColumns, resolveBg } from "../utils/templateUtils";

export default function ModernTemplate({ data, design, sections }) {
  const A               = design?.accent          || "#4f46e5";
  const accentSecondary = design?.accentSecondary || "#7c3aed";
  const font            = design?.font            || "Inter, system-ui, sans-serif";
  const align           = design?.alignment       || "left";
  const fontSize        = design?.fontSize        || 11;
  const lineHeight      = design?.lineHeight      || 1.5;
  const letterSpacing   = design?.letterSpacing   || 0;
  const bgColor         = design?.bgColor         || "#ffffff";
  const bgStyle         = design?.bgStyle         || "plain";
  const dividerStyle    = design?.dividerStyle    || "line";
  const blockStyles     = design?.blockStyles     || {};
  const blockSettings   = design?.blockSettings   || {};
  const layout          = design?.layout          || "sidebar";
  const colAssign       = design?.colAssign;
  const showSignature   = design?.showSignature;
  const signatureText   = design?.signatureText   || "";

  const allIds = sections
    ? sections.map(s => s.id)
    : ["objective", "education", "skills", "projects", "certifications", "experience"];
  const visibleIds = sections
    ? sections.filter(s => s.visible).map(s => s.id)
    : allIds;

  const { left: leftIds, right: rightIds, full: fullIds, colTemplate } =
    resolveColumns(allIds, layout, colAssign, "modern");

  const rendererProps = {
    data, design, sections, visibleIds, allIds,
    accent: A, dividerStyle, blockStyles, blockSettings,
    fontSize, letterSpacing, lineHeight, templateId: "modern",
  };

  return (
    <div style={{ fontFamily: font, fontSize, lineHeight, letterSpacing, color: "#1e1e2e", ...resolveBg(bgStyle, bgColor, A) }}>

      {/* ── Header: gradient band ── */}
      <div style={{
        background: `linear-gradient(135deg, ${A} 0%, ${accentSecondary} 100%)`,
        padding: "22px 26px 20px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative circle */}
        <div style={{
          position: "absolute", right: -30, top: -30,
          width: 140, height: 140, borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", right: 40, bottom: -50,
          width: 100, height: 100, borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
          pointerEvents: "none",
        }} />

        <TemplateHeader
          personal={data.personal}
          design={design}
          fontSize={fontSize}
          letterSpacing={letterSpacing}
          align={align}
          headerStyle={{}}
          nameStyle={{ fontSize: 24, fontWeight: 800, color: "white", letterSpacing: "-0.3px" }}
          titleStyle={{ fontSize: fontSize, color: "rgba(255,255,255,0.75)", fontWeight: 500, marginTop: 2 }}
          contactStyle={{ fontSize: fontSize - 1 }}
          contactColor="rgba(255,255,255,0.88)"
        />
      </div>

      {/* ── Thin accent strip ── */}
      <div style={{ height: 3, background: `linear-gradient(90deg, ${A}, ${accentSecondary}, ${A}40)` }} />

      {/* ── Body ── */}
      <div style={{ padding: "18px 26px" }}>
        {layout === "single" ? (
          <SectionRenderer ids={allIds} {...rendererProps} />
        ) : (
          <>
            {fullIds.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <SectionRenderer ids={fullIds} {...rendererProps} />
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: colTemplate, gap: 22 }}>
              {/* Left sidebar — slightly tinted */}
              <div style={{
                background: `${A}05`,
                borderRadius: 8,
                padding: "14px 14px 14px 0",
                borderRight: `2px solid ${A}12`,
              }}>
                <SectionRenderer ids={leftIds} {...rendererProps} />
              </div>
              {/* Right main */}
              <div>
                <SectionRenderer ids={rightIds} {...rendererProps} />
              </div>
            </div>
          </>
        )}

        {showSignature && (
          <div style={{ marginTop: 22, paddingTop: 14, borderTop: `1px solid ${A}18`, textAlign: align }}>
            <div style={{ fontSize: fontSize - 1, color: "#9ca3af", fontStyle: "italic" }}>Signature</div>
            <div style={{ fontSize: fontSize + 5, fontFamily: "'Playfair Display', serif", color: A, marginTop: 4 }}>
              {signatureText || data.personal.name}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
