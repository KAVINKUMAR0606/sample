import { memo } from "react";
import { RSection } from "./RSection";
import { getSectionWeight } from "../utils/templateUtils";

// ─── Bullet renderer ──────────────────────────────────────────────────────────

function BulletList({ text, fontSize, color = "#374151" }) {
  const lines = (text || "").split("\n").map(l => l.replace(/^[•\-]\s*/, "").trim()).filter(Boolean);
  if (!lines.length) return null;
  return (
    <ul style={{ margin: "5px 0 0", paddingLeft: 0, listStyle: "none" }}>
      {lines.map((line, i) => (
        <li key={i} style={{ display: "flex", gap: 8, fontSize, color, lineHeight: 1.6, marginBottom: 3 }}>
          <span style={{ flexShrink: 0, marginTop: 2, color: "inherit", opacity: 0.45, fontSize: fontSize - 1 }}>▸</span>
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── Date badge ───────────────────────────────────────────────────────────────

function DateBadge({ text, fontSize, accent }) {
  if (!text) return null;
  return (
    <span style={{
      fontSize: fontSize - 1.5,
      color: accent,
      background: `${accent}12`,
      padding: "2px 8px",
      borderRadius: 20,
      whiteSpace: "nowrap",
      fontWeight: 600,
      flexShrink: 0,
      letterSpacing: "0.02em",
      border: `1px solid ${accent}20`,
    }}>
      {text}
    </span>
  );
}

// ─── Empty placeholder ────────────────────────────────────────────────────────

function Empty({ label, fontSize }) {
  return (
    <div style={{ fontSize: fontSize - 1, color: "#d1d5db", fontStyle: "italic", padding: "4px 0" }}>
      {label}
    </div>
  );
}

// ─── Skill pill ───────────────────────────────────────────────────────────────

function SkillPill({ text, accent, fontSize }) {
  return (
    <span style={{
      fontSize: fontSize - 1.5,
      padding: "3px 10px",
      background: `${accent}10`,
      color: accent,
      borderRadius: 20,
      fontWeight: 600,
      border: `1px solid ${accent}22`,
      letterSpacing: "0.01em",
      lineHeight: 1.4,
      display: "inline-block",
    }}>
      {text}
    </span>
  );
}

// ─── Section renderers ────────────────────────────────────────────────────────

function ObjectiveSection({ data, sel, fontSize, lineHeight, accent }) {
  return (
    <RSection title="Career Objective" accent={accent} {...sel("objective")}>
      {data.objective
        ? <p style={{ fontSize, lineHeight, margin: 0, color: "#374151" }}>{data.objective}</p>
        : <Empty label="Add your career objective…" fontSize={fontSize} />
      }
    </RSection>
  );
}

function ExperienceSection({ data, sel, fontSize, lineHeight, accent, bs }) {
  const entries = (data.experience || []).filter(e => e.company || e.role);
  return (
    <RSection title="Experience" accent={accent} {...sel("experience")}>
      {!entries.length
        ? <Empty label="Add your work experience…" fontSize={fontSize} />
        : entries.map((e, i) => (
          <div key={i} style={{
            marginBottom: i < entries.length - 1 ? 14 : 0,
            paddingBottom: i < entries.length - 1 ? 14 : 0,
            borderBottom: i < entries.length - 1 ? `1px solid ${accent}10` : "none",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                {e.role && (
                  <div style={{ fontWeight: 700, fontSize: fontSize + 0.5, color: "#111827", lineHeight: 1.3 }}>
                    {e.role}
                  </div>
                )}
                {bs("experience").showCompany !== false && e.company && (
                  <div style={{ fontSize: fontSize - 0.5, color: accent, fontWeight: 600, marginTop: 2, display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: accent, display: "inline-block", flexShrink: 0 }} />
                    {e.company}
                  </div>
                )}
              </div>
              {bs("experience").showDate !== false && <DateBadge text={e.duration} fontSize={fontSize} accent={accent} />}
            </div>
            {bs("experience").showBullets !== false && e.description && (
              <BulletList text={e.description} fontSize={fontSize - 0.5} color="#4b5563" />
            )}
          </div>
        ))
      }
    </RSection>
  );
}

function ProjectsSection({ data, sel, fontSize, lineHeight, accent }) {
  const entries = (data.projects || []).filter(p => p.title);
  return (
    <RSection title="Projects" accent={accent} {...sel("projects")}>
      {!entries.length
        ? <Empty label="Add your projects…" fontSize={fontSize} />
        : entries.map((p, i) => (
          <div key={i} style={{
            marginBottom: i < entries.length - 1 ? 13 : 0,
            paddingBottom: i < entries.length - 1 ? 13 : 0,
            borderBottom: i < entries.length - 1 ? `1px solid ${accent}10` : "none",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <div style={{ fontWeight: 700, fontSize: fontSize + 0.5, color: "#111827" }}>{p.title}</div>
              {p.tech && (
                <span style={{
                  fontSize: fontSize - 2,
                  color: accent,
                  background: `${accent}10`,
                  padding: "1px 8px",
                  borderRadius: 20,
                  fontWeight: 600,
                  flexShrink: 0,
                  border: `1px solid ${accent}20`,
                }}>
                  {p.tech}
                </span>
              )}
            </div>
            {p.description && <BulletList text={p.description} fontSize={fontSize - 0.5} color="#4b5563" />}
          </div>
        ))
      }
    </RSection>
  );
}

function EducationSection({ data, sel, fontSize, accent, bs }) {
  const entries = (data.education || []).filter(e => e.degree || e.college);
  return (
    <RSection title="Education" accent={accent} {...sel("education")}>
      {!entries.length
        ? <Empty label="Add your education…" fontSize={fontSize} />
        : entries.map((e, i) => (
          <div key={i} style={{
            marginBottom: i < entries.length - 1 ? 12 : 0,
            paddingBottom: i < entries.length - 1 ? 12 : 0,
            borderBottom: i < entries.length - 1 ? `1px solid ${accent}10` : "none",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                {e.degree && (
                  <div style={{ fontWeight: 700, fontSize: fontSize + 0.5, color: "#111827", lineHeight: 1.3 }}>
                    {e.degree}
                  </div>
                )}
                {bs("education").showCollege !== false && e.college && (
                  <div style={{ fontSize: fontSize - 0.5, color: accent, fontWeight: 600, marginTop: 2, display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: accent, display: "inline-block", flexShrink: 0 }} />
                    {e.college}
                  </div>
                )}
                {e.university && e.university !== e.college && (
                  <div style={{ fontSize: fontSize - 1.5, color: "#6b7280", marginTop: 2 }}>{e.university}</div>
                )}
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                {bs("education").showYear !== false && e.year && (
                  <DateBadge text={e.year} fontSize={fontSize} accent={accent} />
                )}
                {bs("education").showGrade !== false && e.grade && (
                  <div style={{ fontSize: fontSize - 1.5, color: "#6b7280", marginTop: 4, fontWeight: 500 }}>{e.grade}</div>
                )}
              </div>
            </div>
          </div>
        ))
      }
    </RSection>
  );
}

function SkillsSection({ data, sel, fontSize, accent }) {
  const tech = data.skills?.technical || [];
  const soft = data.skills?.soft      || [];
  const hasData = tech.length > 0 || soft.length > 0;

  if (!hasData) return (
    <RSection title="Skills" accent={accent} {...sel("skills")}>
      <Empty label="Add your skills…" fontSize={fontSize} />
    </RSection>
  );

  return (
    <RSection title="Skills" accent={accent} {...sel("skills")}>
      {tech.length > 0 && (
        <div style={{ marginBottom: soft.length ? 10 : 0 }}>
          {soft.length > 0 && (
            <div style={{ fontSize: fontSize - 1.5, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 }}>
              Technical
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {tech.map((s, i) => <SkillPill key={i} text={s} accent={accent} fontSize={fontSize} />)}
          </div>
        </div>
      )}
      {soft.length > 0 && (
        <div>
          {tech.length > 0 && (
            <div style={{ fontSize: fontSize - 1.5, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 }}>
              Soft Skills
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "3px 10px" }}>
            {soft.map((s, i) => (
              <span key={i} style={{ fontSize: fontSize - 1, color: "#4b5563", display: "inline-flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: accent, opacity: 0.5, display: "inline-block" }} />
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </RSection>
  );
}

function CertificationsSection({ data, sel, fontSize, accent }) {
  const certs = (data.certifications || []).filter(c => c.name);
  return (
    <RSection title="Certifications" accent={accent} {...sel("certifications")}>
      {!certs.length
        ? <Empty label="Add your certifications…" fontSize={fontSize} />
        : certs.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9, marginBottom: i < certs.length - 1 ? 9 : 0 }}>
            <span style={{
              width: 18, height: 18, borderRadius: "50%",
              background: `${accent}15`, color: accent,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: fontSize - 2, fontWeight: 800, flexShrink: 0, marginTop: 1,
            }}>✦</span>
            <div>
              <div style={{ fontWeight: 600, fontSize, color: "#111827", lineHeight: 1.3 }}>{c.name}</div>
              {(c.org || c.issuer) && (
                <div style={{ fontSize: fontSize - 1.5, color: "#6b7280", marginTop: 2 }}>
                  {c.org || c.issuer}{c.year ? ` · ${c.year}` : ""}
                </div>
              )}
            </div>
          </div>
        ))
      }
    </RSection>
  );
}

function LanguagesSection({ data, sel, fontSize, accent }) {
  const langs = data.languages || [];
  return (
    <RSection title="Languages" accent={accent} {...sel("languages")}>
      {!langs.length
        ? <Empty label="Add languages…" fontSize={fontSize} />
        : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {langs.map((l, i) => (
              <span key={i} style={{
                fontSize: fontSize - 1.5,
                padding: "3px 10px",
                background: `${accent}10`,
                color: accent,
                borderRadius: 20,
                fontWeight: 600,
                border: `1px solid ${accent}20`,
              }}>{l}</span>
            ))}
          </div>
        )
      }
    </RSection>
  );
}

function AchievementsSection({ data, sel, fontSize, accent }) {
  return (
    <RSection title="Achievements" accent={accent} {...sel("achievements")}>
      {data.achievements
        ? <BulletList text={data.achievements} fontSize={fontSize - 0.5} color="#374151" />
        : <Empty label="Add your achievements…" fontSize={fontSize} />
      }
    </RSection>
  );
}

function InterestsSection({ data, sel, fontSize, accent }) {
  return (
    <RSection title="Interests" accent={accent} {...sel("interests")}>
      {data.interests
        ? <div style={{ fontSize: fontSize - 0.5, color: "#4b5563", lineHeight: 1.7 }}>{data.interests}</div>
        : <Empty label="Add your interests…" fontSize={fontSize} />
      }
    </RSection>
  );
}

function PublicationsSection({ data, sel, fontSize, accent }) {
  const pubs = (data.publications || []).filter(p => p.title);
  return (
    <RSection title="Publications" accent={accent} {...sel("publications")}>
      {!pubs.length
        ? <Empty label="Add your publications…" fontSize={fontSize} />
        : pubs.map((p, i) => (
          <div key={i} style={{ marginBottom: i < pubs.length - 1 ? 9 : 0 }}>
            <div style={{ fontWeight: 600, fontSize, color: "#111827", lineHeight: 1.3 }}>{p.title}</div>
            {p.journal && (
              <div style={{ fontSize: fontSize - 1.5, color: "#6b7280", fontStyle: "italic", marginTop: 2 }}>
                {p.journal}{p.year ? ` · ${p.year}` : ""}
              </div>
            )}
          </div>
        ))
      }
    </RSection>
  );
}

function CustomSection({ id, data, sel, fontSize, accent }) {
  const section = (data.customSections || {})[id];
  if (!section) return null;
  const label   = typeof section === "string" ? "Custom Section" : (section.title || section.label || "Custom Section");
  const content = typeof section === "string" ? section : (section.content || "");
  return (
    <RSection title={label} accent={accent} {...sel(id)}>
      {content
        ? <div style={{ fontSize: fontSize - 0.5, color: "#374151", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{content}</div>
        : <Empty label="Add content…" fontSize={fontSize} />
      }
    </RSection>
  );
}

// ─── Master render function ───────────────────────────────────────────────────

export function renderSection(id, args) {
  const {
    data,
    visibleIds,
    accent,
    fontSize     = 11,
    lineHeight   = 1.5,
    dividerStyle = "line",
    blockStyles,
    blockSettings,
    templateId,
  } = args;

  if (!visibleIds.includes(id)) {
    const bs  = (key) => blockSettings?.[key] || {};
    const sel = (key) => ({ sectionId: key, blockStyle: blockStyles?.[key] || {}, dividerStyle });
    const ghostProps = { data, sel, fontSize, lineHeight, accent, bs };
    const weightMargin = templateId ? getSectionWeight(templateId, id) : undefined;
    const ghostStyle = { opacity: 0.2, pointerEvents: "none", userSelect: "none", ...(weightMargin !== undefined ? { marginBottom: weightMargin } : {}) };
    const node = (() => {
      switch (id) {
        case "objective":      return <ObjectiveSection      key={id} {...ghostProps} />;
        case "experience":     return <ExperienceSection     key={id} {...ghostProps} />;
        case "projects":       return <ProjectsSection       key={id} {...ghostProps} />;
        case "education":      return <EducationSection      key={id} {...ghostProps} />;
        case "skills":         return <SkillsSection         key={id} {...ghostProps} />;
        case "certifications": return <CertificationsSection key={id} {...ghostProps} />;
        case "languages":      return <LanguagesSection      key={id} {...ghostProps} />;
        case "achievements":   return <AchievementsSection   key={id} {...ghostProps} />;
        case "interests":      return <InterestsSection      key={id} {...ghostProps} />;
        case "publications":   return <PublicationsSection   key={id} {...ghostProps} />;
        default: return null;
      }
    })();
    return node ? <div key={id} style={ghostStyle}>{node}</div> : null;
  }

  const bs  = (key) => blockSettings?.[key] || {};
  const sel = (key) => ({ sectionId: key, blockStyle: blockStyles?.[key] || {}, dividerStyle });
  const commonProps = { data, sel, fontSize, lineHeight, accent, bs };
  const weightMargin = templateId ? getSectionWeight(templateId, id) : undefined;
  const wrap = (node) => weightMargin !== undefined
    ? <div key={id} style={{ marginBottom: weightMargin }}>{node}</div>
    : node;

  switch (id) {
    case "objective":       return wrap(<ObjectiveSection      key={id} {...commonProps} />);
    case "experience":      return wrap(<ExperienceSection     key={id} {...commonProps} />);
    case "projects":        return wrap(<ProjectsSection       key={id} {...commonProps} />);
    case "education":       return wrap(<EducationSection      key={id} {...commonProps} />);
    case "skills":          return wrap(<SkillsSection         key={id} {...commonProps} />);
    case "certifications":  return wrap(<CertificationsSection key={id} {...commonProps} />);
    case "languages":       return wrap(<LanguagesSection      key={id} {...commonProps} />);
    case "achievements":    return wrap(<AchievementsSection   key={id} {...commonProps} />);
    case "interests":       return wrap(<InterestsSection      key={id} {...commonProps} />);
    case "publications":    return wrap(<PublicationsSection   key={id} {...commonProps} />);
    default:
      if (id === "custom" || id.startsWith("custom_")) {
        return wrap(<CustomSection key={id} id={id} {...commonProps} />);
      }
      console.warn(`[SectionRenderer] Unknown section id: "${id}"`);
      return null;
  }
}

// ─── SectionRenderer wrapper ──────────────────────────────────────────────────

export const SectionRenderer = memo(function SectionRenderer(props) {
  return <>{props.ids.map(id => renderSection(id, props))}</>;
});
