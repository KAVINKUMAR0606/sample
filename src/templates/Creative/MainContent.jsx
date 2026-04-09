// Creative template — main content area
import { SectionRenderer } from "../SectionRenderer";

export default function MainContent({
  data, design, sections, visibleIds, allIds, mainIds, fullIds,
  blockStyles, blockSettings, fontSize, letterSpacing, lineHeight,
  accent, align, dividerStyle, showSignature, signatureText,
}) {
  const { personal: p } = data;
  const justify = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";

  const rendererProps = {
    data, design, sections, visibleIds, allIds, accent, dividerStyle,
    blockStyles, blockSettings, fontSize, letterSpacing, lineHeight,
  };

  return (
    <div style={{ flex: 1, padding: "24px 20px 20px", minWidth: 0 }}>

      {/* Name + title header in main area */}
      <div style={{
        borderBottom: `3px solid ${accent}`,
        paddingBottom: 12,
        marginBottom: 18,
        textAlign: align,
      }}>
        <div style={{
          fontSize: 22, fontWeight: 900, color: "#1e1e2e",
          letterSpacing: "-0.3px", lineHeight: 1.2,
          ...(!p.name ? { opacity: 0.3, fontStyle: "italic" } : {}),
        }}>
          {p.name || "Your Name"}
        </div>
        {p.title && (
          <div style={{ fontSize: fontSize, color: accent, fontWeight: 600, marginTop: 4, letterSpacing: "0.5px" }}>
            {p.title}
          </div>
        )}
        {p.portfolio && (
          <div style={{ fontSize: fontSize - 1, color: "#6b7280", marginTop: 3, display: "flex", alignItems: "center", gap: 5, justifyContent: justify }}>
            <span style={{ opacity: 0.6 }}>⬡</span> {p.portfolio}
          </div>
        )}
      </div>

      <SectionRenderer ids={mainIds} {...rendererProps} />

      {fullIds.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <SectionRenderer ids={fullIds} {...rendererProps} />
        </div>
      )}

      {showSignature && (
        <div style={{ marginTop: 18, paddingTop: 12, borderTop: `1px solid ${accent}25`, textAlign: align }}>
          <div style={{ fontSize: fontSize - 1, color: "#9ca3af", fontStyle: "italic" }}>Signature</div>
          <div style={{ fontSize: fontSize + 3, fontFamily: "'Playfair Display', serif", color: "#1e1e2e", marginTop: 4 }}>
            {signatureText || p.name}
          </div>
        </div>
      )}
    </div>
  );
}
