import { useRef, useEffect, useState } from "react";

export default function ScaledCanvas({ scale, children }) {
  const W = 794;
  const innerRef = useRef(null);
  const [scaledH, setScaledH] = useState(0);

  useEffect(() => {
    if (!innerRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setScaledH(Math.round(entry.contentRect.height * scale));
    });
    ro.observe(innerRef.current);
    return () => ro.disconnect();
  }, [scale]);

  return (
    <div
      style={{
        width:      Math.round(W * scale),
        height:     scaledH || undefined,
        flexShrink: 0,
        position:   "relative",
        transition: "width .4s cubic-bezier(.22,1,.36,1), height .4s cubic-bezier(.22,1,.36,1)",
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <div
        ref={innerRef}
        style={{
          width:              W,
          transformOrigin:    "top left",
          transform:          `scale(${scale})`,
          transition:         "transform .4s cubic-bezier(.22,1,.36,1)",
          willChange:         "transform",
          backfaceVisibility: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}