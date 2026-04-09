import { FInput, SecTitle, ItemCard, AddBtn } from "../ui/FormControls";

export default function EducationTab({ data, updateList, addItem, removeItem }) {
  return (
    <div>
      <SecTitle>Education</SecTitle>
      {data.map((edu, i) => (
        <ItemCard key={edu.id} index={i} showRemove={data.length > 1} onRemove={() => removeItem(i)}>
          <FInput label="Degree / Course" value={edu.degree} onChange={v => updateList(i, "degree", v)} placeholder="B.Tech Computer Science & Engineering" />
          <FInput label="College / Institution" value={edu.college} onChange={v => updateList(i, "college", v)} placeholder="Sri Venkateswara College of Engineering" />
          <FInput label="University" value={edu.university} onChange={v => updateList(i, "university", v)} placeholder="Anna University" />
          <div className="flex gap-2.5">
            <FInput half label="Year of Graduation" value={edu.year} onChange={v => updateList(i, "year", v)} placeholder="2025" />
            <FInput half label="CGPA / Percentage" value={edu.grade} onChange={v => updateList(i, "grade", v)} placeholder="8.7 CGPA" />
          </div>
        </ItemCard>
      ))}
      <AddBtn onClick={addItem} label="Add Education" />
    </div>
  );
}
