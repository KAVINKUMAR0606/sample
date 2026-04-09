import { useState, useRef, useCallback } from "react";

export default function DraggableSectionList({ items, onReorder, renderItem, accent = "#4f46e5" }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const [dropPos, setDropPos] = useState(null); // "above" | "below"
  const dragNodeRef = useRef(null);

  const handleDragStart = useCallback((e, i) => {
    setDragIndex(i);
    dragNodeRef.current = e.currentTarget;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(i));
    requestAnimationFrame(() => {
      if (dragNodeRef.current) dragNodeRef.current.style.opacity = "0.4";
    });
  }, []);

  const handleDragEnd = useCallback(() => {
    if (dragNodeRef.current) dragNodeRef.current.style.opacity = "1";
    dragNodeRef.current = null;
    setDragIndex(null);
    setOverIndex(null);
    setDropPos(null);
  }, []);

  const handleDragOver = useCallback((e, i) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = e.clientY < rect.top + rect.height / 2 ? "above" : "below";
    setOverIndex(i);
    setDropPos(pos);
  }, []);

  const handleDrop = useCallback((e, i) => {
    e.preventDefault();
    const from = dragIndex;
    if (from === null || from === i) { handleDragEnd(); return; }

    let to = i;
    if (dropPos === "below" && i < from) to = i + 1;
    else if (dropPos === "above" && i > from) to = i - 1;

    if (to !== from) onReorder(from, to);
    handleDragEnd();
  }, [dragIndex, dropPos, onReorder, handleDragEnd]);

  return (
    <div>
      {items.map((item, i) => {
        const isDragging = dragIndex === i;
        const isOver = overIndex === i && dragIndex !== i;
        const showAbove = isOver && dropPos === "above";
        const showBelow = isOver && dropPos === "below";

        const dragHandleProps = {
          draggable: true,
          onDragStart: (e) => handleDragStart(e, i),
          onDragEnd: handleDragEnd,
          onDragOver: (e) => handleDragOver(e, i),
          onDrop: (e) => handleDrop(e, i),
          onDragLeave: (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setOverIndex(null);
              setDropPos(null);
            }
          },
          className: `transition-[transform,opacity] duration-[120ms] ease-in-out relative ${isDragging ? "scale-[1.01]" : "scale-100"}`,
        };

        return (
          <div key={item.id} className="relative">
            {showAbove && (
              <div
                className="absolute top-[-2px] left-0 right-0 h-[3px] rounded-[2px] z-10"
                style={{ background: accent, boxShadow: `0 0 8px ${accent}60` }}
              />
            )}
            {renderItem(item, i, dragHandleProps)}
            {showBelow && (
              <div
                className="absolute bottom-[-2px] left-0 right-0 h-[3px] rounded-[2px] z-10"
                style={{ background: accent, boxShadow: `0 0 8px ${accent}60` }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
