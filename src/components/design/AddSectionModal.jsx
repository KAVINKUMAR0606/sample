import { useState, useMemo, useRef, useEffect } from "react";
import { SECTION_LIBRARY } from "../../constants/design";

/* ─── Section preview renderers — real resume-style content ─────────────────── */
const SECTION_PREVIEWS = {
  objective: () => (
    <div style={{ fontSize: 11, color: "#444", lineHeight: 1.6 }}>
      When I was 21, I climbed Mount Everest. Not metaphorically, I literally climbed the highest mountain on Earth. Now, I put that perseverance to work as a senior account manager for Scrabio. I don't have to climb any mountains... but I do have to move them.
    </div>
  ),

  experience: () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 12, color: "#1a1a1a" }}>Deputy Finance Director</div>
      <div style={{ fontSize: 11, color: "#2563eb", fontWeight: 500, marginBottom: 2 }}>City of New York</div>
      <div style={{ fontSize: 10.5, color: "#666", marginBottom: 5, display: "flex", alignItems: "center", gap: 8 }}>
        <span>📅 2013 – 2014</span>
        <span>📍 New York, NY</span>
      </div>
      <ul style={{ margin: 0, paddingLeft: 14, fontSize: 10.5, color: "#444", lineHeight: 1.6 }}>
        <li>Oversaw financial analysis of 70 buildings under the mayor's economic plan.</li>
        <li>Anchored 6-person team with origination of $3 billion in municipal bonds.</li>
        <li>Co-created advisory committee that cut federal review time by 75%.</li>
      </ul>
    </div>
  ),

  education: () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 12, color: "#1a1a1a" }}>Master of Business Administration</div>
      <div style={{ fontSize: 11, color: "#2563eb", fontWeight: 500 }}>Columbia University</div>
      <div style={{ fontSize: 10.5, color: "#666", marginBottom: 10, display: "flex", alignItems: "center", gap: 4 }}>
        <span>📅</span> 2017
      </div>
      <div style={{ fontWeight: 700, fontSize: 12, color: "#1a1a1a" }}>B.S. Computer Science</div>
      <div style={{ fontSize: 11, color: "#2563eb", fontWeight: 500 }}>Worcester Polytechnic Institute</div>
      <div style={{ fontSize: 10.5, color: "#666", display: "flex", alignItems: "center", gap: 4 }}>
        <span>📅</span> 10/2010 – 06/2014
      </div>
    </div>
  ),

  skills: () => (
    <div>
      <div style={{ fontSize: 11, color: "#2563eb", fontWeight: 600, marginBottom: 6 }}>Frontend</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 8 }}>
        {["ReactJS", "MongoDB", "Redis", "Angular 2", "TypeScript", "Gulp", "Webpack", "Node.js"].map(s => (
          <span key={s} style={{ fontSize: 10.5, padding: "2px 9px", border: "1px solid #d1d5db", borderRadius: 4, color: "#374151", background: "#f9fafb" }}>{s}</span>
        ))}
      </div>
    </div>
  ),

  projects: () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 12, color: "#1a1a1a" }}>Tesla Model S for Kids</div>
      <div style={{ fontSize: 10.5, color: "#666", marginBottom: 4, display: "flex", alignItems: "center", gap: 4 }}>
        <span>📅</span> 11/2015 – 04/2016
      </div>
      <ul style={{ margin: 0, paddingLeft: 14, fontSize: 10.5, color: "#444", lineHeight: 1.6 }}>
        <li>Collaboration between Radio Flyer and Tesla to design & create a kid-friendly Model S car</li>
        <li>Shot the demo video and photography for the website</li>
      </ul>
    </div>
  ),

  certifications: () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 12, color: "#1a1a1a" }}>AWS Solutions Architect</div>
      <div style={{ fontSize: 11, color: "#2563eb", fontWeight: 500 }}>Amazon Web Services</div>
      <div style={{ fontSize: 10.5, color: "#666", marginTop: 2 }}>📅 2024</div>
      <div style={{ fontWeight: 700, fontSize: 12, color: "#1a1a1a", marginTop: 8 }}>Google Cloud Professional</div>
      <div style={{ fontSize: 11, color: "#2563eb", fontWeight: 500 }}>Google</div>
      <div style={{ fontSize: 10.5, color: "#666", marginTop: 2 }}>📅 2023</div>
    </div>
  ),

  languages: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px" }}>
      {[
        { lang: "English", level: "Proficient", dots: 4 },
        { lang: "Spanish", level: "Advanced",   dots: 3 },
        { lang: "French",  level: "Basic",       dots: 2 },
        { lang: "German",  level: "Beginner",    dots: 1 },
      ].map(({ lang, level, dots }) => (
        <div key={lang}>
          <div style={{ fontWeight: 700, fontSize: 11, color: "#1a1a1a" }}>{lang}</div>
          <div style={{ fontSize: 10, color: "#666", marginBottom: 3 }}>{level}</div>
          <div style={{ display: "flex", gap: 3 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: i <= dots ? "#2563eb" : "#d1d5db" }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),

  achievements: () => (
    <div>
      {[
        { icon: "🔵", title: "Inspired & Challenged", desc: "more than 1 million children to love science, nature, and engineering through #ScienceForAll" },
        { icon: "🔷", title: "Developed Strong Brand", desc: "recognition for the organization through social media and PR campaigns" },
      ].map((a, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: i === 0 ? 8 : 0 }}>
          <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>{a.icon}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 11, color: "#1a1a1a" }}>{a.title}</div>
            <div style={{ fontSize: 10.5, color: "#555", lineHeight: 1.5 }}>{a.desc}</div>
          </div>
        </div>
      ))}
    </div>
  ),

  interests: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {["Photography", "Open Source", "Travel", "Chess", "Music", "Hiking"].map(i => (
        <span key={i} style={{ fontSize: 10.5, padding: "3px 10px", background: "#eff6ff", color: "#2563eb", borderRadius: 20, border: "1px solid #bfdbfe" }}>{i}</span>
      ))}
    </div>
  ),

  publications: () => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 11, color: "#1a1a1a" }}>Deep Learning for NLP</div>
      <div style={{ fontSize: 10.5, color: "#666", fontStyle: "italic" }}>IEEE Conference · 2024</div>
      <div style={{ fontWeight: 700, fontSize: 11, color: "#1a1a1a", marginTop: 7 }}>Scalable Microservices Architecture</div>
      <div style={{ fontSize: 10.5, color: "#666", fontStyle: "italic" }}>ACM Journal · 2023</div>
    </div>
  ),

  custom: () => (
    <div>
      {[
        { icon: "🔵", title: "Inspired & Challenged", date: "10/2014 – 06/2015", desc: "more than 1 million children to love science, nature, and engineering through #ScienceForAll" },
        { icon: "🔵", title: "Inspired & Challenged", date: "10/2014 – 06/2015", desc: "more than 1 million children to love science, nature, and engineering through #ScienceForAll" },
      ].map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: i === 0 ? 8 : 0 }}>
          <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div style={{ fontWeight: 700, fontSize: 11, color: "#1a1a1a" }}>{item.title}</div>
              <div style={{ fontSize: 9.5, color: "#888" }}>{item.date}</div>
            </div>
            <div style={{ fontSize: 10.5, color: "#555", lineHeight: 1.5 }}>{item.desc}</div>
          </div>
        </div>
      ))}
    </div>
  ),
};

// Fallback for any section without a custom preview
function DefaultPreview({ sec }) {
  return (
    <div style={{ fontSize: 10.5, color: "#555", lineHeight: 1.6, whiteSpace: "pre-line" }}>
      {sec.preview}
    </div>
  );
}

/* ─── Section card ───────────────────────────────────────────────────────────── */
function SectionCard({ sec, isAdded, onToggle, animDelay }) {
  const [hovered, setHovered] = useState(false);
  const PreviewContent = SECTION_PREVIEWS[sec.id];
  const accentColor = isAdded ? "#059669" : sec.premium ? "#f59e0b" : "#2563eb";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        cursor: sec.premium ? "default" : "pointer",
        opacity: sec.premium ? 0.7 : 1,
        animation: `asmCardIn .25s ease both`,
        animationDelay: `${animDelay}ms`,
      }}
      onClick={() => !sec.premium && onToggle(sec)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Resume-style preview card ── */}
      <div style={{
        background: "#fff",
        border: `1.5px solid ${isAdded ? "#10b981" : hovered && !sec.premium ? "#93c5fd" : "#e5e7eb"}`,
        borderRadius: 8,
        padding: "14px 16px",
        minHeight: 140,
        position: "relative",
        overflow: "hidden",
        transition: "border-color .18s, box-shadow .18s",
        boxShadow: hovered && !sec.premium
          ? "0 4px 16px rgba(37,99,235,0.12)"
          : isAdded
            ? "0 2px 8px rgba(16,185,129,0.15)"
            : "0 1px 4px rgba(0,0,0,0.06)",
        flex: 1,
      }}>
        {/* Section heading — matches real resume style */}
        <div style={{
          fontWeight: 800,
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#1a1a1a",
          borderBottom: "1.5px solid #1a1a1a",
          paddingBottom: 5,
          marginBottom: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span>{sec.label.toUpperCase()}</span>
          {sec.premium && (
            <span style={{
              fontSize: 9, fontWeight: 700, padding: "2px 7px",
              background: "linear-gradient(120deg,#f59e0b,#fbbf24)",
              color: "#1a1200", borderRadius: 20, letterSpacing: "0.06em",
            }}>PRO</span>
          )}
        </div>

        {/* Preview content */}
        <div style={{ fontSize: 11 }}>
          {PreviewContent ? <PreviewContent /> : <DefaultPreview sec={sec} />}
        </div>

        {/* Added checkmark overlay */}
        {isAdded && (
          <div style={{
            position: "absolute", top: 8, right: 8,
            width: 20, height: 20, borderRadius: "50%",
            background: "#10b981", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 800,
          }}>✓</div>
        )}

        {/* Hover add hint */}
        {hovered && !isAdded && !sec.premium && (
          <div style={{
            position: "absolute", inset: 0,
            background: "rgba(37,99,235,0.04)",
            display: "flex", alignItems: "center", justifyContent: "center",
            borderRadius: 7,
          }}>
            <div style={{
              background: "#2563eb", color: "#fff",
              padding: "6px 16px", borderRadius: 20,
              fontSize: 11, fontWeight: 700,
              boxShadow: "0 4px 12px rgba(37,99,235,0.35)",
            }}>
              + Add section
            </div>
          </div>
        )}
      </div>

      {/* ── Label below card ── */}
      <div style={{
        textAlign: "center",
        marginTop: 10,
        fontSize: 14,
        fontWeight: 400,
        color: isAdded ? "#059669" : sec.premium ? "#f59e0b" : hovered ? "#2563eb" : "#6b7280",
        transition: "color .15s",
        letterSpacing: "0.01em",
      }}>
        {sec.label}
      </div>
    </div>
  );
}

/* ─── Main modal ─────────────────────────────────────────────────────────────── */
export default function AddSectionModal({ onAdd, onClose, existingSections, onRemove }) {
  const [search,          setSearch]          = useState("");
  const [customTitle,     setCustomTitle]     = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const gridRef       = useRef(null);
  const customInputRef = useRef(null);
  const searchRef     = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Auto-focus search on open
  useEffect(() => { setTimeout(() => searchRef.current?.focus(), 80); }, []);

  const isAdded = (id) => existingSections?.some(s => s.id === id);

  const filtered = useMemo(() => {
    if (!search.trim()) return SECTION_LIBRARY;
    const q = search.toLowerCase();
    return SECTION_LIBRARY.filter(s =>
      s.label.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
    );
  }, [search]);

  const handleToggle = (sec) => {
    if (sec.premium) return;
    if (sec.id === "custom") {
      setShowCustomInput(true);
      setCustomTitle("");
      setTimeout(() => customInputRef.current?.focus(), 50);
      return;
    }
    if (isAdded(sec.id)) onRemove?.(sec.id);
    else onAdd(sec);
  };

  const addCustomSection = () => {
    const title = customTitle.trim() || "Custom Section";
    onAdd({ id: `custom_${Date.now()}`, label: title, icon: "✏️" });
    setShowCustomInput(false);
    setCustomTitle("");
  };

  return (
    <>
      <style>{`
        @keyframes asmFadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes asmSlideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
        @keyframes asmCardIn  { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }

        .asm2-overlay { animation: asmFadeIn .2s ease both; }
        .asm2-modal   { animation: asmSlideUp .28s cubic-bezier(.22,1,.36,1) both; }

        .asm2-search {
          width: 100%; padding: 10px 14px 10px 40px;
          border: 1.5px solid #e5e7eb; border-radius: 8px;
          font-size: 13.5px; color: #111; outline: none;
          background: #fff; box-sizing: border-box;
          transition: border-color .18s, box-shadow .18s;
          font-family: inherit;
        }
        .asm2-search::placeholder { color: #9ca3af; }
        .asm2-search:focus {
          border-color: #93c5fd;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
        }

        .asm2-close {
          width: 36px; height: 36px; border-radius: 50%;
          border: none; background: transparent; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #6b7280; font-size: 20px; line-height: 1;
          transition: background .15s, color .15s;
        }
        .asm2-close:hover { background: #f3f4f6; color: #111; }

        .asm2-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px 18px;
        }

        .asm2-scrollbar { scrollbar-width: thin; scrollbar-color: #d1d5db transparent; }
        .asm2-scrollbar::-webkit-scrollbar { width: 5px; }
        .asm2-scrollbar::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 4px; }
      `}</style>

      {/* Overlay */}
      <div
        className="asm2-overlay"
        style={{
          position: "fixed", inset: 0, zIndex: 600,
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(4px)",
          display: "flex", alignItems: "flex-start", justifyContent: "center",
          padding: "40px 20px 20px",
          overflowY: "auto",
        }}
        onClick={onClose}
      >
        <div
          className="asm2-modal"
          onClick={e => e.stopPropagation()}
          style={{
            width: "100%", maxWidth: 900,
            background: "#f8f9fa",
            borderRadius: 12,
            boxShadow: "0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.06)",
            overflow: "hidden",
            fontFamily: "'Inter', 'DM Sans', system-ui, sans-serif",
            marginBottom: 40,
          }}
        >
          {/* ── Header ── */}
          <div style={{
            background: "#fff",
            padding: "28px 32px 20px",
            borderBottom: "1px solid #e5e7eb",
            position: "relative",
          }}>
            {/* Close button */}
            <button
              className="asm2-close"
              onClick={onClose}
              style={{ position: "absolute", top: 20, right: 24 }}
              aria-label="Close"
            >
              ×
            </button>

            {/* Title */}
            <h2 style={{
              margin: "0 0 6px",
              fontSize: 26, fontWeight: 700,
              color: "#111827", textAlign: "center",
              letterSpacing: "-0.02em",
            }}>
              Add a new section
            </h2>
            <p style={{
              margin: "0 0 20px",
              fontSize: 14, color: "#6b7280",
              textAlign: "center",
            }}>
              Click on a section to add it to your resume
            </p>

            {/* Search */}
            <div style={{ position: "relative", maxWidth: 420, margin: "0 auto" }}>
              <svg
                style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#9ca3af" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                ref={searchRef}
                className="asm2-search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search sections…"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={{
                    position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                    background: "#e5e7eb", border: "none", borderRadius: "50%",
                    width: 18, height: 18, cursor: "pointer", color: "#6b7280",
                    fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >×</button>
              )}
            </div>
          </div>

          {/* ── Custom section input ── */}
          {showCustomInput && (
            <div style={{
              margin: "16px 32px 0",
              padding: "14px 16px",
              background: "#eff6ff",
              border: "1.5px solid #bfdbfe",
              borderRadius: 8,
            }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1d4ed8", marginBottom: 8 }}>
                ✏️ Name your custom section
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  ref={customInputRef}
                  value={customTitle}
                  onChange={e => setCustomTitle(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter") addCustomSection();
                    if (e.key === "Escape") setShowCustomInput(false);
                  }}
                  placeholder="e.g. Volunteer Work, Awards, Hackathons..."
                  style={{
                    flex: 1, padding: "8px 12px",
                    border: "1.5px solid #93c5fd", borderRadius: 6,
                    fontSize: 13, color: "#111", outline: "none",
                    fontFamily: "inherit", background: "#fff",
                  }}
                />
                <button
                  onClick={addCustomSection}
                  style={{
                    padding: "8px 18px", borderRadius: 6, border: "none",
                    background: "#2563eb", color: "#fff",
                    cursor: "pointer", fontSize: 13, fontWeight: 600,
                    fontFamily: "inherit",
                  }}
                >Add</button>
                <button
                  onClick={() => setShowCustomInput(false)}
                  style={{
                    padding: "8px 12px", borderRadius: 6,
                    border: "1.5px solid #d1d5db", background: "#fff",
                    color: "#6b7280", cursor: "pointer", fontSize: 13,
                    fontFamily: "inherit",
                  }}
                >Cancel</button>
              </div>
            </div>
          )}

          {/* ── Grid ── */}
          <div
            ref={gridRef}
            className="asm2-scrollbar"
            style={{ padding: "24px 32px 32px", overflowY: "auto", maxHeight: "calc(88vh - 200px)" }}
          >
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "48px 0", color: "#9ca3af", fontSize: 14 }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>🔍</div>
                No sections match <em>"{search}"</em>
              </div>
            ) : (
              <div className="asm2-grid">
                {filtered.map((sec, i) => (
                  <SectionCard
                    key={sec.id}
                    sec={sec}
                    isAdded={isAdded(sec.id)}
                    onToggle={handleToggle}
                    animDelay={Math.min(i * 30, 200)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── Footer ── */}
          <div style={{
            padding: "14px 32px",
            borderTop: "1px solid #e5e7eb",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <div style={{ fontSize: 12.5, color: "#6b7280" }}>
              <span style={{ color: "#10b981", fontWeight: 600 }}>
                {existingSections?.filter(s => s.visible).length ?? 0}
              </span> sections active
            </div>
            <button
              onClick={onClose}
              style={{
                padding: "9px 28px",
                background: "#111827", color: "#fff",
                border: "none", borderRadius: 8,
                cursor: "pointer", fontSize: 13.5, fontWeight: 600,
                fontFamily: "inherit",
                transition: "background .15s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#374151"}
              onMouseLeave={e => e.currentTarget.style.background = "#111827"}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
