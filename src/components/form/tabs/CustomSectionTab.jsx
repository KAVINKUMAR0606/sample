import { FInput, FTextarea, SecTitle } from "../../ui/FormControls";

export default function CustomSectionTab({ sectionId, sectionLabel, customSections, setCustomSections }) {
  const stored  = customSections[sectionId] || {};
  const title   = typeof stored === "string" ? sectionLabel : (stored.title || sectionLabel);
  const content = typeof stored === "string" ? stored : (stored.content || "");

  const update = (field, val) => {
    setCustomSections({ ...customSections, [sectionId]: { ...(typeof stored === "object" ? stored : {}), [field]: val } });
  };

  return (
    <div>
      <SecTitle>{sectionLabel}</SecTitle>
      <FInput
        label="Section Title"
        value={title}
        onChange={v => update("title", v)}
        placeholder="e.g. Hackathons, Volunteer Work, Awards"
      />
      <FTextarea
        label="Content"
        value={content}
        onChange={v => update("content", v)}
        placeholder="Add your content here..."
        rows={6}
      />
    </div>
  );
}
