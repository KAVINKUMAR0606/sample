import { FTextarea, SecTitle } from "../../ui/FormControls";

export default function AchievementsTab({ value, onChange }) {
  return (
    <div>
      <SecTitle>Achievements</SecTitle>
      <FTextarea
        label="Awards, honors & recognitions"
        value={value}
        onChange={onChange}
        placeholder={"• National Hackathon Winner 2023\n• Dean's List — 3 consecutive semesters\n• Best Project Award — Dept. of CSE"}
        rows={6}
      />
      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: -8 }}>Use bullet points (•) for each achievement</div>
    </div>
  );
}
