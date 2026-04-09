// Creative template sidebar — bold colored panel
import { SectionRenderer } from "../SectionRenderer";

export default function Sidebar({
  data, design, visibleIds, allIds, sidebarIds,
  blockStyles, blockSettings, fontSize, letterSpacing, accent, sections, lineHeight, dividerStyle,
}) {
  const { personal: p } = data;
  const photo     = design?.photo;
  const showPhoto = design?.showPhoto;

  const orderedIds = sidebarIds?.length ? sidebarIds : ["skills", "education", "certifications", "languages"];

  const rendererProps = {
    data, design, sections, visibleIds, allIds,
    accent: "rgba(255,255,255,0.92)",
    dividerStyle: "none",
    blockStyles, blockSettings, fontSize: fontSize - 0.5, letterSpacing,
    lineHeight: lineHeight || 1.5,
  };

  const contacts = [
    p.email     && { icon: "✉", text: p.email },
    p.phone     && { icon: "✆", text: p.phone },
    p.linkedin  && { icon: "in", text: p.linkedin },
    p.address   && { icon: "◎", text: p.address },
  ].filter(Boolean);

  return (
    <div style={{
      width: "32%",
      background: `linear-gradient(175deg, ${accent} 0%, ${accent}dd 100%)`,
      padding: "28px 16px 24px",
      flexShrink: 0,
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative circles */}
      <div style={{
        position: "absolute", top: -40, right: -40,
        width: 120, height: 120, borderRadius: "50%",
        background: "rgba(255,255,255,0.07)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: 20, left: -30,
        width: 80, height: 80, borderRadius: "50%",
        background: "rgba(255,255,255,0.05)", pointerEvents: "none",
      }} />

      {/* Photo */}
      {showPhoto && photo ? (
        <img src={photo} alt="profile" style={{
          width: 76, height: 76, borderRadius: "50%", objectFit: "cover",
          border: "3px solid rgba(255,255,255,0.5)",
          display: "block", margin: "0 auto 14px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        }} />
      ) : (
        <div style={{
          width: 60, height: 60, borderRadius: "50%",
          background: "rgba(255,255,255,0.18)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 26, margin: "0 auto 14px",
          border: "2px solid rgba(255,255,255,0.3)",
        }}>👤</div>
      )}

      {/* Name */}
      <div style={{
        textAlign: "center",
        fontSize: fontSize + 2,
        fontWeight: 800,
        color: "white",
        letterSpacing: "0.3px",
        marginBottom: 4,
        lineHeight: 1.2,
        ...(!p.name ? { opacity: 0.4, fontStyle: "italic" } : {}),
      }}>
        {p.name || "Your Name"}
      </div>

      {/* Title */}
      {p.title && (
        <div style={{
          textAlign: "center", fontSize: fontSize - 1,
          color: "rgba(255,255,255,0.72)", fontWeight: 500,
          marginBottom: 12, letterSpacing: "0.5px",
        }}>
          {p.title}
        </div>
      )}

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(255,255,255,0.2)", margin: "10px 0 14px" }} />

      {/* Contact */}
      <div style={{ fontSize: fontSize - 1.5, color: "rgba(255,255,255,0.82)", marginBottom: 16, lineHeight: 2 }}>
        {contacts.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ fontSize: fontSize - 2, opacity: 0.7, width: 12, textAlign: "center" }}>{c.icon}</span>
            <span style={{ wordBreak: "break-all" }}>{c.text}</span>
          </div>
        ))}
      </div>

      {/* Sidebar sections */}
      <SectionRenderer ids={orderedIds} {...rendererProps} />
    </div>
  );
}
