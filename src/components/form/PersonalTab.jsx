import { FInput, FTextarea, SecTitle } from "../ui/FormControls";
import { useFieldImprove } from "../../hooks/useFieldImprove";

export default function PersonalTab({ data, update, objective, setObjective, objectiveOnly }) {
  const { improving, improve } = useFieldImprove();

  if (objectiveOnly) {
    return (
      <div>
        <SecTitle>Career Objective</SecTitle>
        <FTextarea
          label="Professional Summary *"
          value={objective}
          onChange={setObjective}
          placeholder="A motivated B.Tech Computer Science graduate seeking entry-level software development roles..."
          rows={6}
          onImprove={() => improve("objective", "Career Objective", objective, setObjective)}
          improving={improving["objective"]}
        />
        <div style={{
          fontSize: 11,
          marginTop: -8,
          marginBottom: 4,
          color: (objective?.length || 0) > 100 ? "#059669" : "#d97706",
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}>
          <span>{objective?.length || 0} chars</span>
          <span>{(objective?.length || 0) > 100 ? "✓ Great length!" : "— aim for 100+ characters"}</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SecTitle>Personal Information</SecTitle>

      <FInput
        label="Full Name *"
        value={data.name}
        onChange={v => update("name", v)}
        placeholder="Aarav Kumar"
      />

      <FInput
        label="Job Title / Role"
        value={data.title || ""}
        onChange={v => update("title", v)}
        placeholder="Software Engineer · B.Tech CSE 2025"
      />

      <div style={{ display: "flex", gap: 10 }}>
        <FInput half label="Phone *"  value={data.phone}  onChange={v => update("phone", v)}  placeholder="+91 9876543210" type="tel" />
        <FInput half label="Email *"  value={data.email}  onChange={v => update("email", v)}  placeholder="aarav@email.com" type="email" />
      </div>

      <FInput label="LinkedIn URL"           value={data.linkedin}  onChange={v => update("linkedin", v)}  placeholder="linkedin.com/in/aaravkumar" />
      <FInput label="Portfolio / GitHub URL" value={data.portfolio} onChange={v => update("portfolio", v)} placeholder="github.com/aaravkumar" />
      <FInput label="City / Address"         value={data.address}   onChange={v => update("address", v)}   placeholder="Chennai, Tamil Nadu" />

      <SecTitle>Career Objective</SecTitle>
      <FTextarea
        label="Professional Summary"
        value={objective || ""}
        onChange={setObjective}
        placeholder="A motivated B.Tech Computer Science graduate seeking entry-level software development roles..."
        rows={4}
        onImprove={() => improve("objective", "Career Objective", objective, setObjective)}
        improving={improving["objective"]}
      />
      <div style={{ fontSize: 11, marginTop: -8, marginBottom: 4, color: (objective?.length || 0) > 100 ? "#059669" : "#d97706" }}>
        {objective?.length || 0} chars{(objective?.length || 0) > 100 ? " ✓ Great length!" : " — aim for 100+"}
      </div>
    </div>
  );
}
