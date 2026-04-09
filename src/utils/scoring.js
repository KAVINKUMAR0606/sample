import { SCORE_BREAKDOWN, MAX_SUGGESTIONS } from "../constants/scoring";

// ─── Safe accessors ───────────────────────────────────────────────────────────
// Both functions guard against missing top-level arrays/objects so they never
// throw a TypeError when called with partially-initialized resumeData.

// ─── calcScore ────────────────────────────────────────────────────────────────

/**
 * Calculates a holistic resume quality score (0–100) with a per-section
 * breakdown and actionable suggestions.
 *
 * @param {object} d  resumeData
 * @returns {{ score: number, breakdown: object, suggestions: string[] }}
 */
export function calcScore(d) {
  const breakdown = {
    personal:       0,
    objective:      0,
    education:      0,
    skills:         0,
    projects:       0,
    certifications: 0,
    experience:     0,
  };
  const suggestions = [];

  // ── Personal ──────────────────────────────────────────────────────────────
  const p = d?.personal || {};
  if (p.name)      breakdown.personal += 4;
  if (p.email)     breakdown.personal += 4;
  if (p.phone)     breakdown.personal += 3;
  if (p.linkedin)  breakdown.personal += 5;
  else suggestions.push("🔗 Add your LinkedIn profile URL — boosts credibility by 40%");
  if (p.portfolio) breakdown.personal += 4;
  else suggestions.push("💼 Add portfolio/GitHub URL to showcase real work");

  // ── Objective ─────────────────────────────────────────────────────────────
  const obj = (d?.objective || "").trim();
  if (obj.length > 120)     breakdown.objective = 10;
  else if (obj.length > 60) { breakdown.objective = 6;  suggestions.push("📝 Expand career objective to 120+ characters for more impact"); }
  else if (obj.length > 0)  { breakdown.objective = 3;  suggestions.push("📝 Career objective too brief — mention your field and key skills"); }
  else suggestions.push("📝 Add a professional career objective/summary — critical for freshers");

  // ── Education ─────────────────────────────────────────────────────────────
  const edu = (d?.education || [])[0] || {};
  if (edu.degree)  breakdown.education += 4;
  if (edu.college) breakdown.education += 4;
  if (edu.year)    breakdown.education += 3;
  if (edu.grade)   breakdown.education += 4;
  else suggestions.push("🎓 Add CGPA or percentage to education section");

  // ── Skills ────────────────────────────────────────────────────────────────
  const tech = (d?.skills?.technical || []).length;
  const soft = (d?.skills?.soft      || []).length;

  if      (tech >= 8) breakdown.skills += 13;
  else if (tech >= 5) breakdown.skills += 9;
  else if (tech >= 3) breakdown.skills += 5;
  else {
    breakdown.skills += tech;
    suggestions.push(`💻 Add more technical skills (${tech}/8 recommended)`);
  }

  if      (soft >= 4) breakdown.skills += 7;
  else if (soft >= 2) breakdown.skills += 4;
  else suggestions.push("🤝 Add 4+ soft skills (Communication, Leadership, etc.)");

  // ── Projects ──────────────────────────────────────────────────────────────
  const goodProj = (d?.projects || []).filter(
    proj => proj.title?.trim() && proj.description?.trim() && proj.tech?.trim()
  );
  if      (goodProj.length >= 3) breakdown.projects = 20;
  else if (goodProj.length === 2) { breakdown.projects = 14; suggestions.push("🚀 Add one more complete project with title, description & tech"); }
  else if (goodProj.length === 1) { breakdown.projects = 8;  suggestions.push("🚀 Add 2-3 projects — most critical section for freshers!"); }
  else suggestions.push("🚀 Projects section is empty — add at least 2 projects immediately");

  // ── Certifications ────────────────────────────────────────────────────────
  const certs = (d?.certifications || []).filter(c => c.name?.trim() && c.org?.trim());
  if      (certs.length >= 2) breakdown.certifications = 10;
  else if (certs.length === 1) { breakdown.certifications = 6; suggestions.push("🏆 Add 1-2 more certifications (Google, Coursera, NPTEL)"); }
  else suggestions.push("🏆 Add certifications to differentiate yourself from peers");

  // ── Experience ────────────────────────────────────────────────────────────
  // Fixed: renamed loop variable from `e` to `exp` to avoid shadowing
  // the outer `edu` (previously named `e`) — same-named variable, latent bug.
  const hasExp = (d?.experience || []).some(exp => exp.company?.trim() && exp.role?.trim());
  if (hasExp) breakdown.experience = 5;

  // ── Final score ───────────────────────────────────────────────────────────
  const raw   = Object.values(breakdown).reduce((a, b) => a + b, 0);
  const score = Math.min(raw, 100);

  return {
    score,
    breakdown,
    // Expose the full list length so callers know if suggestions were truncated
    suggestions:         suggestions.slice(0, MAX_SUGGESTIONS),
    totalSuggestions:    suggestions.length,
  };
}

// ─── calcKeywordGap ────────────────────────────────────────────────────────────────

// Common filler words to ignore when extracting keywords
const STOP_WORDS = new Set([
  "a","an","the","and","or","but","in","on","at","to","for","of","with","by",
  "from","is","are","was","were","be","been","have","has","had","do","does",
  "will","would","can","could","should","may","might","we","you","our","your",
  "their","this","that","these","those","as","it","its","not","also","such",
  "any","all","both","each","more","most","other","into","than","then","so",
  "if","about","up","out","who","what","which","how","when","where","work",
  "working","role","position","candidate","looking","seeking","must","able",
  "good","strong","well","new","use","using","used","plus","including","etc",
]);

function extractKeywords(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9#+.\s-]/g, " ")
    .split(/\s+/)
    .map(w => w.replace(/^[-]+|[-]+$/g, ""))
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
}

function resumeText(d) {
  const parts = [
    d?.objective || "",
    (d?.skills?.technical || []).join(" "),
    (d?.skills?.soft || []).join(" "),
    (d?.experience || []).map(e => `${e.role} ${e.company} ${e.description}`).join(" "),
    (d?.projects || []).map(p => `${p.title} ${p.tech} ${p.description}`).join(" "),
    (d?.certifications || []).map(c => `${c.name} ${c.org}`).join(" "),
  ];
  return parts.join(" ");
}

/**
 * Compares job description keywords against resume content.
 * Returns { matched, missing, matchPct } where missing keywords
 * are sorted by frequency in the job description (most important first).
 */
export function calcKeywordGap(jobDesc, resumeData) {
  if (!jobDesc?.trim()) return { matched: [], missing: [], matchPct: 0 };

  const jdWords  = extractKeywords(jobDesc);
  const resume   = resumeText(resumeData).toLowerCase();

  // Count frequency of each unique keyword in JD
  const freq = {};
  jdWords.forEach(w => { freq[w] = (freq[w] || 0) + 1; });

  const unique   = Object.keys(freq);
  const matched  = unique.filter(w => resume.includes(w));
  const missing  = unique
    .filter(w => !resume.includes(w))
    .sort((a, b) => freq[b] - freq[a])
    .slice(0, 20); // cap at 20 most important

  const matchPct = unique.length ? Math.round((matched.length / unique.length) * 100) : 0;
  return { matched, missing, matchPct };
}

// ─── calcATS ──────────────────────────────────────────────────────────────────

/**
 * Calculates an ATS compatibility score (0–100) with pass/fail details.
 *
 * Fix vs original: all score mutations (including penalties) now happen before
 * the final Math.min/max clamp, so stacked penalties can't produce inconsistent
 * results depending on evaluation order.
 *
 * @param {object} d  resumeData
 * @returns {{ score: number, issues: string[], passed: string[] }}
 */
export function calcATS(d) {
  let   rawScore = 0;
  const issues   = [];
  const passed   = [];

  // ── Personal ──────────────────────────────────────────────────────────────
  const p = d?.personal || {};
  if (p.email)    { rawScore += 8; passed.push("Email address present"); }
  else issues.push("Missing email address");

  if (p.phone)    { rawScore += 7; passed.push("Phone number present"); }
  else issues.push("Missing phone number");

  if (p.name)     { rawScore += 5; passed.push("Full name at top of resume"); }

  if (p.linkedin) { rawScore += 5; passed.push("LinkedIn URL included"); }
  else issues.push("Add LinkedIn URL — many ATS systems scan for it");

  // ── Skills ────────────────────────────────────────────────────────────────
  const tech = (d?.skills?.technical || []).length;
  if      (tech >= 8) { rawScore += 20; passed.push("Strong keyword-rich skills section"); }
  else if (tech >= 5) { rawScore += 13; passed.push("Adequate skills section"); issues.push("Add more technical keywords (aim for 8+)"); }
  else if (tech >= 3) { rawScore += 7;  issues.push("Skills section needs more ATS-scannable keywords"); }
  else issues.push("Add technical skills — ATS scanners weight this section heavily");

  // ── Objective / Summary ───────────────────────────────────────────────────
  const obj = (d?.objective || "").trim();
  if (obj.length > 80) { rawScore += 12; passed.push("Professional summary with relevant keywords"); }
  else issues.push("Add detailed summary with industry-relevant keywords for ATS");

  // ── Education ─────────────────────────────────────────────────────────────
  const edu = (d?.education || [])[0] || {};
  if (edu.degree && edu.college) { rawScore += 10; passed.push("Education section complete"); }
  else issues.push("Complete education section — ATS checks degree qualification");

  // ── Projects ──────────────────────────────────────────────────────────────
  const projects     = d?.projects || [];
  const descProjects = projects.filter(proj => (proj.description || "").length > 60);
  if      (descProjects.length >= 2) { rawScore += 15; passed.push("Projects have detailed descriptions"); }
  else if (descProjects.length === 1) { rawScore += 8;  issues.push("Add more project descriptions with measurable impact"); }
  else issues.push("ATS scans project descriptions for skill keywords — add details");

  const techProjects = projects.filter(proj => (proj.tech || "").length > 0);
  if (techProjects.length >= 2) { rawScore += 8; passed.push("Technology keywords in projects section"); }

  // ── Certifications ────────────────────────────────────────────────────────
  const certs = d?.certifications || [];
  if (certs.some(c => c.name?.trim())) { rawScore += 10; passed.push("Certifications section present"); }
  else issues.push("Add certifications for additional keyword matches");

  // ── Penalties (applied before clamp so they interact correctly) ───────────
  const hasTooLong = projects.some(proj => (proj.description || "").length > 350);
  if (hasTooLong) {
    rawScore -= 5;
    issues.push("Shorten long descriptions — ATS prefers concise bullet-point style");
  }

  // ── Final score — clamp after ALL mutations ───────────────────────────────
  const score = Math.min(Math.max(rawScore, 5), 100);

  return { score, issues, passed };
}