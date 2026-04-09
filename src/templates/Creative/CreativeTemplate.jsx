import Sidebar     from "./Sidebar";
import MainContent  from "./MainContent";
import { resolveColumns } from "../../utils/templateUtils";

export default function CreativeTemplate({ data, design, sections }) {
  const A             = design?.accent          || "#7c3aed";
  const font          = design?.font            || "Poppins, sans-serif";
  const align         = design?.alignment       || "left";
  const fontSize      = design?.fontSize        || 11;
  const lineHeight    = design?.lineHeight      || 1.6;
  const letterSpacing = design?.letterSpacing   || 0;
  const bgColor       = design?.bgColor         || "#ffffff";
  const bgStyle       = design?.bgStyle         || "plain";
  const dividerStyle  = design?.dividerStyle    || "none";
  const blockStyles   = design?.blockStyles     || {};
  const blockSettings = design?.blockSettings   || {};
  const colAssign     = design?.colAssign;
  const showSignature = design?.showSignature;
  const signatureText = design?.signatureText   || "";

  const allIds = sections
    ? sections.map(s => s.id)
    : ["objective", "education", "skills", "projects", "certifications", "experience"];
  const visibleIds = sections
    ? sections.filter(s => s.visible).map(s => s.id)
    : allIds;

  const { left: sidebarIds, right: mainIds, full: fullIds } =
    resolveColumns(allIds, "sidebar", colAssign, "creative");

  // Background
  const bgMap = {
    plain:    bgColor,
    grid:     bgColor,
    dots:     bgColor,
    gradient: `linear-gradient(135deg, ${bgColor} 0%, ${A}06 100%)`,
    warm:     "linear-gradient(135deg, #fffbf0 0%, #fff5e6 100%)",
  };
  const bgCSS = bgMap[bgStyle] || bgColor;
  const bgExtra = bgStyle === "grid"
    ? { backgroundImage: `linear-gradient(${A}10 1px, transparent 1px), linear-gradient(90deg, ${A}10 1px, transparent 1px)`, backgroundSize: "20px 20px" }
    : bgStyle === "dots"
      ? { backgroundImage: `radial-gradient(${A}20 1px, transparent 1px)`, backgroundSize: "16px 16px" }
      : {};

  const sharedProps = {
    data, design, sections, visibleIds, allIds,
    blockStyles, blockSettings, fontSize, letterSpacing, lineHeight,
    accent: A, templateId: "creative",
  };

  return (
    <div style={{ fontFamily: font, fontSize, lineHeight, letterSpacing, color: "#1e1e2e", background: bgCSS, ...bgExtra, display: "flex", minHeight: 400 }}>
      <Sidebar
        {...sharedProps}
        sidebarIds={sidebarIds}
        dividerStyle={dividerStyle}
      />
      <MainContent
        {...sharedProps}
        mainIds={mainIds}
        fullIds={fullIds}
        align={align}
        dividerStyle={dividerStyle}
        showSignature={showSignature}
        signatureText={signatureText}
      />
    </div>
  );
}
