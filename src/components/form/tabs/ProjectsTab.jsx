import { FInput, FTextarea, SecTitle, ItemCard, AddBtn } from "../../ui/FormControls";
import { useFieldImprove }        from "../../../hooks/useFieldImprove";
import { useSectionSuggestions }  from "../../../hooks/useSectionSuggestions";

function SuggestionChips({ suggestions, loading, onApply }) {
  if (!loading && !suggestions.length) return null;
  return (
    <div style={{ marginTop: -8, marginBottom: 12 }}>
      {loading ? (
        <div style={{ fontSize: 11, color: "#94a3b8", display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ display: "inline-block", width: 10, height: 10, border: "1.5px solid #c7d2fe", borderTopColor: "#4f46e5", borderRadius: "50%", animation: "spin .6s linear infinite" }} />
          Generating suggestions…
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      ) : (
        <div>
          <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 5 }}>
            ✦ Suggested bullets — click to append
          </div>
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => onApply(s)}
              style={{
                fontSize: 12, color: "#4f46e5", background: "#f5f3ff", border: "1px solid #c7d2fe",
                borderRadius: 7, padding: "5px 10px", marginBottom: 4, cursor: "pointer",
                lineHeight: 1.5, transition: "background .12s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#ede9fe"}
              onMouseLeave={e => e.currentTarget.style.background = "#f5f3ff"}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsTab({ data, updateList, addItem, removeItem }) {
  const { improving, improve }                          = useFieldImprove();
  const { suggestions, loadingSuggestions, fetchSuggestions, clearSuggestions } = useSectionSuggestions();

  return (
    <div>
      <SecTitle>Projects</SecTitle>
      {data.map((proj, i) => (
        <ItemCard key={proj.id} index={i} showRemove={data.length > 1} onRemove={() => removeItem(i)}>
          <FInput label="Project Title" value={proj.title}
            onChange={v => {
              updateList(i, "title", v);
              fetchSuggestions({ type: "project", title: v, tech: proj.tech });
            }}
            placeholder="Student Attendance Management System"
          />
          <FInput label="Technologies Used" value={proj.tech}
            onChange={v => {
              updateList(i, "tech", v);
              fetchSuggestions({ type: "project", title: proj.title, tech: v });
            }}
            placeholder="Python, Flask, MySQL, HTML/CSS"
          />
          <SuggestionChips
            suggestions={suggestions}
            loading={loadingSuggestions}
            onApply={s => {
              const current = proj.description || "";
              updateList(i, "description", current ? `${current}\n${s}` : s);
              clearSuggestions();
            }}
          />
          <FTextarea
            label="Description (use action verbs + impact)"
            value={proj.description}
            onChange={v => updateList(i, "description", v)}
            placeholder="Developed a web-based attendance tracking system..."
            rows={3}
            onImprove={() => improve(`proj-${i}`, "Project Description", proj.description, v => updateList(i, "description", v))}
            improving={improving[`proj-${i}`]}
          />
        </ItemCard>
      ))}
      <AddBtn onClick={addItem} label="Add Project" />
    </div>
  );
}
