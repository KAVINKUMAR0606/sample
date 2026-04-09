import { useRef, useEffect, useState, useCallback } from "react";
import { A4_WIDTH_PX, A4_HEIGHT_PX } from "../../constants/dimensions";

const A4_WIDTH  = A4_WIDTH_PX;
const A4_HEIGHT = A4_HEIGHT_PX;

export default function A4Canvas({ children, forExport = false, canvasRef }) {
  const internalRef = useRef(null);
  const wrapperRef = canvasRef ?? internalRef;
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const height = wrapperRef.current?.scrollHeight || 0;
    const pageCount = Math.max(1, Math.ceil(height / A4_HEIGHT));
    setPages(pageCount);
  }, [wrapperRef]);

  useEffect(() => {
    if (!wrapperRef.current || forExport) return;

    measure();

    const observer = new ResizeObserver(() => measure());
    observer.observe(wrapperRef.current);

    return () => observer.disconnect();
  }, [measure, forExport, wrapperRef]);

  const pageIndexes = Array.from({ length: pages });

  if (forExport) {
    return (
      <div style={{ width: A4_WIDTH }} className="bg-white">
        {children}
      </div>
    );
  }

  return (
    <div className="relative flex justify-center transition-all duration-300">

      {/* Main canvas — height is content-driven, no forced A4 minimum */}
      <div
        ref={wrapperRef}
        style={{ width: A4_WIDTH, minHeight: A4_HEIGHT }}
        className="relative z-10 bg-white shadow-lg border border-slate-200 transition-shadow duration-300"
      >
        {children}
      </div>

      {/* Page break lines */}
      {pages > 1 &&
        pageIndexes.slice(1).map((_, i) => (
          <div
            key={`break-${i}`}
            style={{
              position: "absolute",
              top: (i + 1) * A4_HEIGHT - 1,
              width: A4_WIDTH,
            }}
            className="h-[2px] bg-gradient-to-r from-transparent via-slate-400 to-transparent pointer-events-none z-20"
          />
        ))}

      {/* Page numbers */}
      {pageIndexes.map((_, i) => (
        <div
          key={`badge-${i}`}
          style={{
            position: "absolute",
            top: i * A4_HEIGHT + A4_HEIGHT - 24,
            right: 10,
          }}
          className="text-[10px] font-medium text-slate-500 bg-white/90 px-2 py-[2px] rounded border border-slate-200 pointer-events-none z-30"
        >
          Page {i + 1} / {pages}
        </div>
      ))}

      {/* Page shadows */}
      {pageIndexes.map((_, i) => (
        <div
          key={`shadow-${i}`}
          style={{
            position: "absolute",
            top: i * A4_HEIGHT,
            width: A4_WIDTH,
            height: A4_HEIGHT,
          }}
          className="rounded pointer-events-none shadow-[0_6px_24px_rgba(0,0,0,0.08)]"
        />
      ))}
    </div>
  );
}