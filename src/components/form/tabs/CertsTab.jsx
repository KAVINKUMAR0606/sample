import { FInput, SecTitle, ItemCard, AddBtn } from "../../ui/FormControls";

export default function CertsTab({ data, updateList, addItem, removeItem }) {
  return (
    <div>
      <SecTitle>Certifications</SecTitle>
      {data.map((cert, i) => (
        <ItemCard key={cert.id} index={i} showRemove={data.length > 1} onRemove={() => removeItem(i)}>
          <FInput label="Certification Name"              value={cert.name}       onChange={v => updateList(i, "name", v)}  placeholder="Google Data Analytics Professional Certificate" />
          <FInput label="Issuing Organization / Platform" value={cert.org}        onChange={v => updateList(i, "org", v)}   placeholder="Google / Coursera / NPTEL / Udemy" />
          <FInput label="Year"                            value={cert.year || ""} onChange={v => updateList(i, "year", v)}  placeholder="2024" />
        </ItemCard>
      ))}
      <AddBtn onClick={addItem} label="Add Certification" />
    </div>
  );
}
