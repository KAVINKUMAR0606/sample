// ─── Contact icon map ─────────────────────────────────────────────────────────
function ContactIcon({ type, size = 9, color = "currentColor" }) {
  const s = { width: size, height: size, display: "inline-block", flexShrink: 0 };
  if (type === "email") return (
    <svg style={s} viewBox="0 0 16 16" fill="none">
      <rect x="1" y="3" width="14" height="10" rx="2" stroke={color} strokeWidth="1.4"/>
      <path d="M1 5l7 5 7-5" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  );
  if (type === "phone") return (
    <svg style={s} viewBox="0 0 16 16" fill="none">
      <path d="M3 2h3l1.5 3.5-1.8 1.1a9 9 0 0 0 3.7 3.7l1.1-1.8L14 10v3a1 1 0 0 1-1 1A12 12 0 0 1 2 3a1 1 0 0 1 1-1z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  );
  if (type === "linkedin") return (
    <svg style={s} viewBox="0 0 16 16" fill={color}>
      <rect x="1" y="1" width="14" height="14" rx="2.5" fill={color}/>
      <rect x="3" y="6" width="2" height="7" fill="white"/>
      <circle cx="4" cy="4" r="1.2" fill="white"/>
      <path d="M7 6h2v1s.5-1 2-1c1.8 0 2 1.2 2 2.5V13h-2V9c0-.8-.2-1.5-1-1.5S9 8 9 9v4H7V6z" fill="white"/>
    </svg>
  );
  if (type === "portfolio") return (
    <svg style={s} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.4"/>
      <path d="M1.5 8h13M8 1.5a10 10 0 0 1 0 13M8 1.5a10 10 0 0 0 0 13" stroke={color} strokeWidth="1.4"/>
    </svg>
  );
  if (type === "location") return (
    <svg style={s} viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5A4.5 4.5 0 0 1 12.5 6c0 3-4.5 8.5-4.5 8.5S3.5 9 3.5 6A4.5 4.5 0 0 1 8 1.5z" stroke={color} strokeWidth="1.4"/>
      <circle cx="8" cy="6" r="1.5" stroke={color} strokeWidth="1.4"/>
    </svg>
  );
  return null;
}

// ─── Contact item ─────────────────────────────────────────────────────────────
function ContactItem({ type, text, color, fontSize }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color, fontSize }}>
      <ContactIcon type={type} size={fontSize - 1} color={color} />
      <span style={{ lineHeight: 1.3 }}>{text}</span>
    </span>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function TemplateHeader({
  personal: p,
  design,
  fontSize      = 11,
  letterSpacing = 0,
  align         = "left",
  headerStyle   = {},
  nameStyle     = {},
  contactStyle  = {},
  contactColor  = "inherit",
  titleStyle    = {},
}) {
  const photo     = design?.photo;
  const showPhoto = design?.showPhoto;
  const justify   = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";

  const contacts = [
    p.email     && { type: "email",     text: p.email },
    p.phone     && { type: "phone",     text: p.phone },
    p.linkedin  && { type: "linkedin",  text: p.linkedin },
    p.portfolio && { type: "portfolio", text: p.portfolio },
    p.address   && { type: "location",  text: p.address },
  ].filter(Boolean);

  return (
    <div style={headerStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: justify }}>

        {/* Photo */}
        {showPhoto && photo && (
          <img
            src={photo}
            alt="profile"
            style={{
              width: 68, height: 68,
              borderRadius: "50%",
              objectFit: "cover",
              flexShrink: 0,
              border: `2.5px solid ${contactColor === "white" || contactColor?.includes("255") ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.1)"}`,
            }}
          />
        )}

        <div style={{ flex: 1, textAlign: align }}>
          {/* Name */}
          <div style={{
            letterSpacing,
            lineHeight: 1.15,
            ...nameStyle,
            ...(!p.name ? { opacity: 0.3, fontStyle: "italic" } : {}),
          }}>
            {p.name || "Your Name"}
          </div>

          {/* Job title / tagline */}
          {p.title && (
            <div style={{ marginTop: 3, ...titleStyle }}>
              {p.title}
            </div>
          )}

          {/* Contact row */}
          {contacts.length > 0 ? (
            <div style={{
              marginTop: 7,
              display: "flex",
              flexWrap: "wrap",
              gap: "5px 16px",
              justifyContent: justify,
              alignItems: "center",
              ...contactStyle,
            }}>
              {contacts.map((c, i) => (
                <ContactItem
                  key={i}
                  type={c.type}
                  text={c.text}
                  color={contactColor}
                  fontSize={(contactStyle.fontSize || fontSize) - 0.5}
                />
              ))}
            </div>
          ) : (
            <div style={{
              marginTop: 7,
              display: "flex",
              flexWrap: "wrap",
              gap: "5px 16px",
              justifyContent: justify,
              opacity: 0.3,
              ...contactStyle,
            }}>
              <ContactItem type="email"    text="email@example.com" color={contactColor} fontSize={(contactStyle.fontSize || fontSize) - 0.5} />
              <ContactItem type="phone"    text="+1 234 567 8900"   color={contactColor} fontSize={(contactStyle.fontSize || fontSize) - 0.5} />
              <ContactItem type="linkedin" text="linkedin/you"      color={contactColor} fontSize={(contactStyle.fontSize || fontSize) - 0.5} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
