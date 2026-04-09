import { useState } from "react";
import { SecTitle, inputStyle } from "../../ui/FormControls";

export default function LanguagesTab({ data, setData }) {
  const [input, setInput] = useState("");

  const add = () => {
    const v = input.trim();
    if (!v || data.includes(v)) return;
    setData([...data, v]);
    setInput("");
  };

  return (
    <div>
      <SecTitle>Languages</SecTitle>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
          placeholder="e.g. English, Hindi, Tamil"
          style={{ ...inputStyle, flex: 1 }}
          onFocus={e => Object.assign(e.target.style, { borderColor: "#4f46e5", boxShadow: "0 0 0 3px rgba(79,70,229,.1)" })}
          onBlur={e => Object.assign(e.target.style, { borderColor: "#e2e8f0", boxShadow: "none" })}
        />
        <button
          onClick={add}
          style={{ padding: "0 16px", height: 38, background: "#4f46e5", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0 }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          Add
        </button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {data.map((l, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", background: "#ede9fe", color: "#4f46e5", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
            {l}
            <button onClick={() => setData(data.filter((_, j) => j !== i))} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#7c3aed", padding: 0, fontSize: 14, lineHeight: 1 }}>×</button>
          </span>
        ))}
      </div>
    </div>
  );
}
