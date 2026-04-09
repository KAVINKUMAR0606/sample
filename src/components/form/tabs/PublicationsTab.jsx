import { FInput, SecTitle, ItemCard, AddBtn } from "../../ui/FormControls";

export default function PublicationsTab({ data, updateList, addItem, removeItem }) {
  return (
    <div>
      <SecTitle>Publications</SecTitle>
      {data.map((pub, i) => (
        <ItemCard key={pub.id || i} index={i} showRemove={data.length > 1} onRemove={() => removeItem(i)}>
          <FInput label="Title"               value={pub.title}   onChange={v => updateList(i, "title",   v)} placeholder="Deep Learning for NLP — IEEE 2024" />
          <FInput label="Journal / Conference" value={pub.journal} onChange={v => updateList(i, "journal", v)} placeholder="IEEE Transactions / ICML / NeurIPS" />
          <FInput label="Year"                value={pub.year}    onChange={v => updateList(i, "year",    v)} placeholder="2024" />
        </ItemCard>
      ))}
      <AddBtn onClick={addItem} label="Add Publication" />
    </div>
  );
}
