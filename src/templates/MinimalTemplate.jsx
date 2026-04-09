import { SectionRenderer } from "./SectionRenderer";
import { resolveColumns, resolveBg } from "../utils/templateUtils";

// Minimal uses its own header for a truly centered, typographic look
function MinimalHeader({ personal: p, design, fontSize, letterSpacing, align, accent }) {
  const justify = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";
  const photo   = design?.photo;
  const showPhoto = design?.showPhoto;

  const contacts = [
    p.email     && { icon: "✉", text: p.email },
    p.phone     && { icon: "✆", text: p.phone },
    p.linkedin  && { icon: "in", text: p.linkedin },
    p.portfolio && { icon: "⬡", text: p.portfolio },
    p.address   && { icon: "◎", text: p.address },
  ].filter(Boolean);

  return (
    <div style={{ textAlign: align, paddingBottom: 18, marginBottom: 20, position: "relative" }}>
      {/* Double rule top */}
      <div style={{ height: 3, background: accent, borderRadius: 2, marginBottom: 18 }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: justify, gap: 16 }}>
        {showPhoto && photo && (
          <img src={photo} alt="profile" style={{
            width: 64, height: 64, borderRadius: "50%", objectFit: "cover",
            border: `2px solid ${accent}30`, flexShrink: 0,
          }} />
        )}
        <div>
          <div style={{
            fontSize: 26, fontWeight: 700, letterSpacing: "3px",
            textTransform: "uppercase", color: "#111",
            fontFamily: "Georgia, serif",
            ...(!p.name ? { opacity: 0.3, fontStyle: "italic" } : {}),
          }}>
            {p.name || "Your Name"}
          </div>
          {p.title && (
            <div style={{ fontSize: fontSize, color: accent, fontWeight: 500, marginTop: 3, letterSpacing: "1px", textTransform: "uppercase" }}>
              {p.title}
            </div>
          )}
        </div>
      </div>

      {/* Contact row */}
      {contacts.length > 0 ? (
        <div style={{
          marginTop: 10,
          display: "flex", flexWrap: "wrap", gap: "4px 18px",
          justifyContent: justify, alignItems: "center",
          fontSize: fontSize - 1, color: "#555",
        }}>
          {contacts.map((c, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ fontSize: fontSize - 2, opacity: 0.6 }}>{c.icon}</span>
              {c.text}
            </span>
          ))}
        </div>
      ) : (
        <div style={{ marginTop: 10, fontSize: fontSize - 1, color: "#bbb", fontStyle: "italic", textAlign: align }}>
          email · phone · linkedin
        </div>
      )}

      {/* Bottom rule */}
      <div style={{ height: 1, background: `${accent}30`, marginTop: 16 }} />
    </div>
  );
}

export default function MinimalTemplate({ data, design, sections }) {
  const A             = design?.accent        || "#059669";
  const font          = design?.font          || "Georgia, serif";
  const align         = design?.alignment     || "center";
  const fontSize      = design?.fontSize      || 11;
  const lineHeight    = design?.lineHeight    || 1.6;
  const letterSpacing = design?.letterSpacing || 0;
  const bgColor       = design?.bgColor       || "#ffffff";
  const bgStyle       = design?.bgStyle       || "plain";
  const dividerStyle  = design?.dividerStyle  || "line";
  const blockStyles   = design?.blockStyles   || {};
  const blockSettings = design?.blockSettings || {};
  const layout        = design?.layout        || "two-col";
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
    resolveColumns(allIds, layout, colAssign, "minimal");

  const rendererProps = {
    data, design, sections, visibleIds, allIds,
    accent: A, dividerStyle, blockStyles, blockSettings,
    fontSize, letterSpacing, lineHeight, templateId: "minimal",
  };

  return (
    <div style={{ fontFamily: font, fontSize, lineHeight, letterSpacing, color: "#111", ...resolveBg(bgStyle, bgColor, A), padding: "26px 30px" }}>

      <MinimalHeader
        personal={data.personal}
        design={design}
        fontSize={fontSize}
        letterSpacing={letterSpacing}
        align={align}
        accent={A}
      />

      {fullIds.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <SectionRenderer ids={fullIds} {...rendererProps} />
        </div>
      )}

      {layout === "single"
        ? <SectionRenderer ids={allIds} {...rendererProps} />
        : (
          <div style={{ display: "grid", gridTemplateColumns: colTemplate, gap: 24 }}>
            <div style={{ paddingRight: 20, borderRight: `1px solid ${A}18` }}>
              <SectionRenderer ids={leftIds} {...rendererProps} />
            </div>
            <div>
              <SectionRenderer ids={rightIds} {...rendererProps} />
            </div>
          </div>
        )
      }

      {showSignature && (
        <div style={{ marginTop: 22, paddingTop: 14, borderTop: `1px solid ${A}25`, textAlign: align }}>
          <div style={{ fontSize: fontSize - 1, color: "#9ca3af", fontStyle: "italic" }}>Signature</div>
          <div style={{ fontSize: fontSize + 5, fontFamily: "'Playfair Display', serif", color: "#111", marginTop: 4 }}>
            {signatureText || data.personal.name}
          </div>
        </div>
      )}
    </div>
  );
}
