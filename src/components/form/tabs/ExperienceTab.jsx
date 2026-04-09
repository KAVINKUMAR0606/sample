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

export default function ExperienceTab({ data, updateList, addItem, removeItem }) {
  const { improving, improve }                          = useFieldImprove();
  const { suggestions, loadingSuggestions, fetchSuggestions, clearSuggestions } = useSectionSuggestions();

  return (
    <div>
      <SecTitle>
        Experience{" "}
        <span style={{ fontWeight: 400, color: "#94a3b8", fontSize: 10, textTransform: "none", letterSpacing: 0 }}>
          (optional for freshers)
        </span>
      </SecTitle>
      {data.map((exp, i) => (
        <ItemCard key={exp.id} index={i} showRemove={data.length > 1} onRemove={() => removeItem(i)}>
          <div style={{ display: "flex", gap: 10 }}>
            <FInput half label="Company Name"    value={exp.company}  onChange={v => updateList(i, "company", v)}  placeholder="TechCorp India Pvt. Ltd." />
            <FInput half label="Role / Position" value={exp.role}
              onChange={v => {
                updateList(i, "role", v);
                fetchSuggestions({ type: "experience", role: v, company: exp.company });
              }}
              placeholder="Software Development Intern"
            />
          </div>
          <FInput label="Duration" value={exp.duration} onChange={v => updateList(i, "duration", v)} placeholder="June 2024 – August 2024 (3 months)" />
          <SuggestionChips
            suggestions={suggestions}
            loading={loadingSuggestions}
            onApply={s => {
              const current = exp.description || "";
              updateList(i, "description", current ? `${current}\n${s}` : s);
              clearSuggestions();
            }}
          />
          <FTextarea
            label="Key Responsibilities & Achievements"
            value={exp.description}
            onChange={v => updateList(i, "description", v)}
            placeholder="Developed and maintained REST APIs using Node.js and Express.js..."
            rows={3}
            onImprove={() => improve(`exp-${i}`, "Experience Description", exp.description, v => updateList(i, "description", v))}
            improving={improving[`exp-${i}`]}
          />
        </ItemCard>
      ))}
      <AddBtn onClick={addItem} label="Add Experience" />
    </div>
  );
}
