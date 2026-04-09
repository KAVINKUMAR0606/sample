import { SectionRenderer } from "./SectionRenderer";
import { resolveColumns }  from "../utils/templateUtils";

// Executive has its own bespoke header — no shared TemplateHeader
function ExecutiveHeader({ personal: p, design, fontSize, letterSpacing, accent }) {
  const photo     = design?.photo;
  const showPhoto = design?.showPhoto;

  const contacts = [
    p.email     && { label: p.email,     icon: "✉" },
    p.phone     && { label: p.phone,     icon: "✆" },
    p.linkedin  && { label: p.linkedin,  icon: "in" },
    p.portfolio && { label: p.portfolio, icon: "⬡" },
    p.address   && { label: p.address,   icon: "◎" },
  ].filter(Boolean);

  return (
    <div style={{
      borderTop: `5px solid ${accent}`,
      padding: "22px 28px 18px",
      borderBottom: `1px solid ${accent}18`,
      display: "flex",
      alignItems: "flex-start",
      gap: 20,
    }}>
      {showPhoto && photo && (
        <img src={photo} alt="profile" style={{
          width: 72, height: 72, borderRadius: 6, objectFit: "cover",
          border: `1px solid ${accent}20`, flexShrink: 0,
        }} />
      )}

      <div style={{ flex: 1 }}>
        <div style={{
          fontSize: 28, fontWeight: 900, color: accent,
          fontFamily: "'Playfair Display', serif",
          letterSpacing: "0.5px", lineHeight: 1.1,
          ...(!p.name ? { opacity: 0.3, fontStyle: "italic" } : {}),
        }}>
          {p.name || "Your Name"}
        </div>

        {p.title && (
          <div style={{
            fontSize: fontSize + 1, color: "#374151", fontWeight: 500,
            marginTop: 5, letterSpacing: "0.5px",
            fontFamily: "'Playfair Display', serif", fontStyle: "italic",
          }}>
            {p.title}
          </div>
        )}

        {contacts.length > 0 && (
          <div style={{
            marginTop: 10,
            display: "flex", flexWrap: "wrap", gap: "4px 20px",
            fontSize: fontSize - 1, color: "#555",
          }}>
            {contacts.map((c, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <span style={{ fontSize: fontSize - 2, color: accent, opacity: 0.7 }}>{c.icon}</span>
                {c.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExecutiveTemplate({ data, design, sections }) {
  const A             = design?.accent        || "#111827";
  const font          = design?.font          || "'Playfair Display', serif";
  const fontSize      = design?.fontSize      || 11;
  const lineHeight    = design?.lineHeight    || 1.6;
  const letterSpacing = design?.letterSpacing || 0.3;
  const bgColor       = design?.bgColor       || "#ffffff";
  const dividerStyle  = design?.dividerStyle  || "double";
  const blockStyles   = design?.blockStyles   || {};
  const blockSettings = design?.blockSettings || {};
  const layout        = design?.layout        || "balanced";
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
    resolveColumns(allIds, layout, colAssign, "executive");

  const rendererProps = {
    data, design, sections, visibleIds, allIds,
    accent: A, dividerStyle, blockStyles, blockSettings,
    fontSize, letterSpacing, lineHeight, templateId: "executive",
  };

  return (
    <div style={{ fontFamily: font, fontSize, lineHeight, letterSpacing, color: "#1e1e2e", background: bgColor }}>

      <ExecutiveHeader
        personal={data.personal}
        design={design}
        fontSize={fontSize}
        letterSpacing={letterSpacing}
        accent={A}
      />

      {/* ── Body ── */}
      <div style={{ padding: "20px 28px" }}>
        {fullIds.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <SectionRenderer ids={fullIds} {...rendererProps} />
          </div>
        )}

        {layout === "single"
          ? <SectionRenderer ids={allIds} {...rendererProps} />
          : (
            <div style={{ display: "grid", gridTemplateColumns: colTemplate, gap: 28 }}>
              <div style={{ paddingRight: 24, borderRight: `1px solid ${A}12` }}>
                <SectionRenderer ids={leftIds} {...rendererProps} />
              </div>
              <div>
                <SectionRenderer ids={rightIds} {...rendererProps} />
              </div>
            </div>
          )
        }

        {showSignature && (
          <div style={{ marginTop: 24, paddingTop: 14, borderTop: `1px solid ${A}18` }}>
            <div style={{ fontSize: fontSize - 1, color: "#9ca3af", fontStyle: "italic" }}>Signature</div>
            <div style={{ fontSize: fontSize + 7, fontFamily: "'Playfair Display', serif", color: A, marginTop: 4 }}>
              {signatureText || data.personal.name}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
