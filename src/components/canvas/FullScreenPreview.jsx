import { useState, useRef, useEffect, useCallback } from "react";
import { A4_WIDTH_PX, A4_HEIGHT_PX } from "../../constants/dimensions";

const A4_W = A4_WIDTH_PX;
const A4_H = A4_HEIGHT_PX;

export default function FullScreenPreview({ renderTemplate, onClose }) {
  const [zoom, setZoom] = useState(0.9);
  const [pages, setPages] = useState(1);
  const measureRef = useRef(null);

  const measure = useCallback(() => {
    const h = measureRef.current?.scrollHeight || 0;
    setPages(Math.max(1, Math.ceil(h / A4_H)));
  }, []);

  useEffect(() => {
    if (!measureRef.current) return;

    const timer = setTimeout(measure, 120);
    const ro = new ResizeObserver(measure);

    ro.observe(measureRef.current);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    const keyHandler = (e) => {
      if (e.key === "Escape") onClose();

      if ((e.ctrlKey || e.metaKey) && (e.key === "=" || e.key === "+")) {
        e.preventDefault();
        setZoom((z) => Math.min(2, +(z + 0.1).toFixed(2)));
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "-") {
        e.preventDefault();
        setZoom((z) => Math.max(0.3, +(z - 0.1).toFixed(2)));
      }
    };

    window.addEventListener("keydown", keyHandler);
    return () => window.removeEventListener("keydown", keyHandler);
  }, [onClose]);

  const scaledW = Math.round(A4_W * zoom);
  const scaledH = Math.round(A4_H * zoom);

  const pageIndexes = Array.from({ length: pages });

  return (
    <div className="fixed inset-0 z-[1000] flex flex-col bg-slate-900 font-sans">

      {/* Top Bar */}
      <div className="h-14 flex items-center px-5 gap-4 bg-slate-800 border-b border-white/10 shadow-md">

        <div className="text-white font-semibold text-sm">
          Resume Preview
        </div>

        <div className="text-xs text-white/50">
          {pages} page{pages > 1 ? "s" : ""}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2 mx-auto">

          <button
            onClick={() => setZoom(z => Math.max(0.3, +(z - 0.1).toFixed(2)))}
            className="preview-btn"
          >
            −
          </button>

          <input
            type="range"
            min={30}
            max={200}
            step={5}
            value={Math.round(zoom * 100)}
            onChange={(e) => setZoom(e.target.value / 100)}
            className="w-40 accent-indigo-500 cursor-pointer"
          />

          <button
            onClick={() => setZoom(z => Math.min(2, +(z + 0.1).toFixed(2)))}
            className="preview-btn"
          >
            +
          </button>

          <span className="text-white text-sm font-medium px-2">
            {Math.round(zoom * 100)}%
          </span>
        </div>

        <button
          onClick={onClose}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm transition"
        >
          Back
        </button>
      </div>

      {/* Canvas */}
      <div className="flex-1 overflow-auto flex flex-col items-center py-10 gap-8">

        {/* Hidden measurement render */}
        <div
          ref={measureRef}
          className="absolute invisible pointer-events-none"
          style={{ left: -9999, width: A4_W }}
        >
          {renderTemplate(true)}
        </div>

        {pageIndexes.map((_, pageIdx) => (
          <div key={pageIdx} className="relative">

            <div className="text-xs text-white/40 mb-1">
              Page {pageIdx + 1} / {pages}
            </div>

            <div
              style={{ width: scaledW, height: scaledH }}
              className="bg-white overflow-hidden shadow-2xl rounded"
            >
              <div
                style={{
                  width: A4_W,
                  height: A4_H * pages,
                  transform: `scale(${zoom})`,
                  transformOrigin: "top left",
                  position: "relative",
                  top: -pageIdx * A4_H * zoom,
                }}
              >
                {renderTemplate(true)}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}