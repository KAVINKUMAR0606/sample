import html2canvas from "html2canvas";
import jsPDF       from "jspdf";
import { A4_WIDTH_PX, A4_WIDTH_MM, A4_HEIGHT_MM } from "../constants/dimensions";

const A4_W_MM = A4_WIDTH_MM;
const A4_H_MM = A4_HEIGHT_MM;
const A4_W_PX = A4_WIDTH_PX;

// ─── Font readiness ───────────────────────────────────────────────────────────

/**
 * Wait for all web fonts to finish loading.
 * Falls back gracefully if the FontFace API is unavailable (e.g. older browsers).
 */
async function waitForFonts() {
  try {
    if (document.fonts?.ready) await document.fonts.ready;
    // Extra tick so the browser has time to apply loaded fonts to DOM nodes
    await new Promise(r => requestAnimationFrame(r));
    await new Promise(r => requestAnimationFrame(r));
  } catch {
    // Non-critical — continue with whatever fonts are available
  }
}

// ─── Style helpers ────────────────────────────────────────────────────────────

/**
 * Snapshot the inline style properties we're about to mutate, apply overrides,
 * and return a restore function that puts them back exactly.
 *
 * This is safer than hard-coding `display: "none"` in the finally block,
 * which permanently hides elements that were already visible.
 */
function applyStyles(el, overrides) {
  const snapshot = {};
  for (const prop of Object.keys(overrides)) {
    snapshot[prop] = el.style[prop]; // "" if not set — restores correctly
  }
  Object.assign(el.style, overrides);
  return () => Object.assign(el.style, snapshot);
}

// ─── Canvas slicer ────────────────────────────────────────────────────────────

/**
 * Slice a tall canvas into A4-height pages and add them to a jsPDF instance.
 *
 * @param {HTMLCanvasElement} canvas   Full-height source canvas
 * @param {jsPDF}             pdf      Target PDF document (first page already created)
 * @param {number}            imgW     Page width in mm (= A4_W_MM)
 * @param {number}            pageH    Page height in mm (= A4_H_MM)
 */
function sliceCanvasIntoPages(canvas, pdf, imgW, pageH) {
  const pxPerMm  = canvas.width / imgW;          // canvas px per mm
  const sliceH   = Math.round(pageH * pxPerMm);  // canvas px per A4 page height
  let   yPx      = 0;

  while (yPx < canvas.height) {
    const chunkH     = Math.min(sliceH, canvas.height - yPx);
    const pageCanvas = document.createElement("canvas");
    pageCanvas.width  = canvas.width;
    pageCanvas.height = chunkH;

    pageCanvas
      .getContext("2d")
      .drawImage(canvas, 0, yPx, canvas.width, chunkH, 0, 0, canvas.width, chunkH);

    // Height in mm for this chunk (last page may be shorter)
    const chunkMmH = chunkH / pxPerMm;

    if (yPx > 0) pdf.addPage();
    // PNG: lossless — no JPEG compression artifacts on text
    pdf.addImage(pageCanvas.toDataURL("image/png"), "PNG", 0, 0, imgW, chunkMmH);

    yPx += sliceH;
  }
}

// ─── Main export function ─────────────────────────────────────────────────────

/**
 * Renders the resume element to a multi-page A4 PDF and triggers a download.
 *
 * @param {string} elementId   id of the hidden resume DOM element
 * @param {string} [filename]  Output filename (default: "resume.pdf")
 */
export async function exportToPDF(elementId, filename = "resume.pdf") {
  const el = document.getElementById(elementId);
  if (!el) {
    console.error(`[pdfExport] Element #${elementId} not found.`);
    return;
  }

  // Reveal the element at exact A4 width off-screen.
  // applyStyles() snapshots the original values so restore() puts them back exactly.
  const restore = applyStyles(el, {
    display:    "block",
    position:   "absolute",
    top:        "-9999px",
    left:       "0",
    width:      `${A4_W_PX}px`,
    background: "white",
    zIndex:     "-1",
  });

  try {
    // Wait for fonts AND one layout pass before capturing
    await waitForFonts();

    // Use the device's actual pixel ratio for crisp output on HiDPI/retina screens.
    // Clamped to [2, 3] — above 3 the canvas becomes too large and jsPDF may OOM.
    const dpr    = Math.min(Math.max(Math.round(window.devicePixelRatio || 2), 2), 3);

    const canvas = await html2canvas(el, {
      scale:           dpr,
      useCORS:         true,
      allowTaint:      true,
      backgroundColor: "#ffffff",
      logging:         false,
      width:           A4_W_PX,
      windowWidth:     A4_W_PX,
      // Ensure html2canvas waits for images inside the resume
      onclone: (clonedDoc) => {
        // Force font rendering in the clone by triggering a layout read
        void clonedDoc.body.offsetHeight;
      },
    });

    const pdf   = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const imgW  = A4_W_MM;
    const imgH  = (canvas.height / canvas.width) * imgW; // total height in mm

    if (imgH <= A4_H_MM) {
      // Single page — add directly
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, imgW, imgH);
    } else {
      // Multi-page — slice canvas into A4-height chunks
      sliceCanvasIntoPages(canvas, pdf, imgW, A4_H_MM);
    }

    pdf.save(filename);

  } catch (err) {
    console.error("[pdfExport] Export failed:", err);
    // Re-throw so the caller (App.jsx) can show a user-facing error toast
    throw err;
  } finally {
    // Always restore the element's original styles — even if export threw
    restore();
  }
}