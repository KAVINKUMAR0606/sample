import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, Table, TableRow, TableCell,
  WidthType, ShadingType, convertInchesToTwip,
} from "docx";
import { saveAs } from "./saveAs";

// ── helpers ───────────────────────────────────────────────────────────────────

function bold(text, size = 22) {
  return new TextRun({ text: String(text || ""), bold: true, size });
}
function normal(text, size = 20) {
  return new TextRun({ text: String(text || ""), size });
}
function muted(text, size = 18) {
  return new TextRun({ text: String(text || ""), size, color: "555555" });
}

function rule() {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } },
    spacing: { after: 80 },
  });
}

function sectionHeading(label) {
  return new Paragraph({
    children: [bold(label.toUpperCase(), 20)],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "4F46E5" } },
  });
}

function bullet(text) {
  return new Paragraph({
    children: [normal(text, 20)],
    bullet: { level: 0 },
    spacing: { after: 40 },
  });
}

function gap(pts = 80) {
  return new Paragraph({ spacing: { after: pts } });
}

// ── builder ───────────────────────────────────────────────────────────────────

export async function exportToDOCX(resumeData, filename = "resume.docx") {
  const d  = resumeData;
  const p  = d.personal || {};
  const children = [];

  // ── Name & contact ──────────────────────────────────────────────────────
  children.push(
    new Paragraph({
      children: [new TextRun({ text: p.name || "Your Name", bold: true, size: 52, color: "111111" })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
    })
  );

  const contactParts = [p.email, p.phone, p.linkedin, p.portfolio, p.address].filter(Boolean);
  if (contactParts.length) {
    children.push(
      new Paragraph({
        children: [muted(contactParts.join("  ·  "), 18)],
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
      })
    );
  }

  children.push(rule());

  // ── Objective ───────────────────────────────────────────────────────────
  if (d.objective?.trim()) {
    children.push(sectionHeading("Career Objective"));
    children.push(new Paragraph({ children: [normal(d.objective, 20)], spacing: { after: 80 } }));
  }

  // ── Education ───────────────────────────────────────────────────────────
  const edu = (d.education || []).filter(e => e.degree || e.college);
  if (edu.length) {
    children.push(sectionHeading("Education"));
    edu.forEach(e => {
      children.push(new Paragraph({ children: [bold(`${e.degree || ""}${e.college ? " — " + e.college : ""}`, 22)], spacing: { after: 30 } }));
      if (e.university || e.year || e.grade) {
        children.push(new Paragraph({ children: [muted([e.university, e.year, e.grade ? `CGPA: ${e.grade}` : ""].filter(Boolean).join("  ·  "), 18)], spacing: { after: 80 } }));
      }
    });
  }

  // ── Skills ──────────────────────────────────────────────────────────────
  const tech = d.skills?.technical || [];
  const soft = d.skills?.soft || [];
  if (tech.length || soft.length) {
    children.push(sectionHeading("Skills"));
    if (tech.length) children.push(new Paragraph({ children: [bold("Technical: ", 20), normal(tech.join(", "), 20)], spacing: { after: 40 } }));
    if (soft.length) children.push(new Paragraph({ children: [bold("Soft Skills: ", 20), normal(soft.join(", "), 20)], spacing: { after: 80 } }));
  }

  // ── Experience ──────────────────────────────────────────────────────────
  const exp = (d.experience || []).filter(e => e.company || e.role);
  if (exp.length) {
    children.push(sectionHeading("Experience"));
    exp.forEach(e => {
      children.push(new Paragraph({ children: [bold(`${e.role || ""}${e.company ? " — " + e.company : ""}`, 22)], spacing: { after: 20 } }));
      if (e.duration) children.push(new Paragraph({ children: [muted(e.duration, 18)], spacing: { after: 30 } }));
      if (e.description) {
        e.description.split("\n").filter(Boolean).forEach(line => children.push(bullet(line.replace(/^[•\-*]\s*/, ""))));
      }
      children.push(gap(60));
    });
  }

  // ── Projects ────────────────────────────────────────────────────────────
  const proj = (d.projects || []).filter(p => p.title);
  if (proj.length) {
    children.push(sectionHeading("Projects"));
    proj.forEach(p => {
      children.push(new Paragraph({ children: [bold(p.title, 22)], spacing: { after: 20 } }));
      if (p.tech) children.push(new Paragraph({ children: [muted(`Tech: ${p.tech}`, 18)], spacing: { after: 30 } }));
      if (p.description) {
        p.description.split("\n").filter(Boolean).forEach(line => children.push(bullet(line.replace(/^[•\-*]\s*/, ""))));
      }
      children.push(gap(60));
    });
  }

  // ── Certifications ──────────────────────────────────────────────────────
  const certs = (d.certifications || []).filter(c => c.name);
  if (certs.length) {
    children.push(sectionHeading("Certifications"));
    certs.forEach(c => {
      children.push(new Paragraph({ children: [bold(c.name, 20), muted(c.org ? `  —  ${c.org}` : "", 18), muted(c.year ? `  (${c.year})` : "", 18)], spacing: { after: 50 } }));
    });
  }

  // ── Achievements ────────────────────────────────────────────────────────
  if (d.achievements?.trim()) {
    children.push(sectionHeading("Achievements"));
    d.achievements.split("\n").filter(Boolean).forEach(line => children.push(bullet(line.replace(/^[•\-*]\s*/, ""))));
  }

  // ── Interests ───────────────────────────────────────────────────────────
  if (d.interests?.trim()) {
    children.push(sectionHeading("Interests"));
    children.push(new Paragraph({ children: [normal(d.interests, 20)], spacing: { after: 80 } }));
  }

  // ── Pack & save ─────────────────────────────────────────────────────────
  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: {
            top:    convertInchesToTwip(0.75),
            bottom: convertInchesToTwip(0.75),
            left:   convertInchesToTwip(0.9),
            right:  convertInchesToTwip(0.9),
          },
        },
      },
      children,
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, filename);
}
