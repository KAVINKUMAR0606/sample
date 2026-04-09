import { FTextarea, SecTitle } from "../../ui/FormControls";

export default function InterestsTab({ value, onChange }) {
  return (
    <div>
      <SecTitle>Interests</SecTitle>
      <FTextarea
        label="Hobbies & personal interests"
        value={value}
        onChange={onChange}
        placeholder="Open Source Contribution • Photography • Travel • Chess • Reading"
        rows={4}
      />
      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: -8 }}>Separate with • or commas</div>
    </div>
  );
}
