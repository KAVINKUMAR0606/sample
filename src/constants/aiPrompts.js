export const MAX_TOKENS = {
  improve:      1200,
  interview:    1600,
  projects:     1400,
  job:          1600,
  fieldImprove: 400,
  coverLetter:  900,
};

export const AI_SYSTEMS = {
  default:   "You are a professional resume coach for freshers and students. Be practical, specific, and encouraging. Format your response clearly with bold section headers.",
  improve:   "You are a senior resume writer. Use action verbs, quantified achievements, and industry keywords.",
  interview: "You are an experienced technical interviewer preparing freshers for job interviews.",
  projects:  "You are a senior software engineer and project mentor helping freshers build impressive portfolios.",
  job:       "You are an ATS optimization expert helping candidates tailor their resumes.",
  coverLetter: "You are an expert cover letter writer. Write in a warm, professional tone. Be concise — one page max.",
};

export function buildImprovePrompt({ name, objective, skills, projects, experience }) {
  return `Review this fresher resume:
Name: ${name}
Objective: "${objective}"
Skills: ${skills}
Projects:
${projects}
Experience: ${experience}

Provide:
1. **Improved Career Objective**
2. **Improved Project Descriptions**
3. **3 Resume Tips**
4. **10 Power Verbs**`;
}

export function buildInterviewPrompt({ skills, projectTitles, field }) {
  return `Generate 12 interview questions for a fresher.
Skills: ${skills}
Projects: ${projectTitles}
Field: ${field}

1. **Technical Questions (6)**
2. **Project Questions (3)**
3. **HR Questions (3)**
Include a 1-line answer hint for each.`;
}

export function buildProjectsPrompt({ field, skills, ideas }) {
  return `Suggest 5 impressive projects for a ${field} student.
Skills: ${skills}

For each provide: **Title**, **Tech Stack**, **Key Features**, **Why It Impresses Recruiters**, **Difficulty**, **Pro Tip**

Inspiration (adapt freely):
${ideas.map(i => `- ${i.title}: ${i.desc}`).join("\n")}`;
}

export function buildFieldImprovePrompt({ label, value }) {
  return `Rewrite this resume field to be more impactful, concise, and ATS-friendly. Return ONLY the improved text, no explanation.

Field: ${label}
Current text:
${value}`;
}

export function buildCoverLetterPrompt({ name, objective, skills, experience, projects, jobDesc }) {
  return `Write a professional cover letter for this candidate.

CANDIDATE:
Name: ${name}
Objective: ${objective}
Skills: ${skills}
Experience: ${experience || "Fresher / no prior experience"}
Projects: ${projects}
${jobDesc ? `\nJOB DESCRIPTION:\n${jobDesc}` : ""}

Write a 3-paragraph cover letter:
1. Opening — role interest and strongest qualification
2. Body — 2-3 specific achievements/projects with impact
3. Closing — call to action

Return ONLY the letter text, no subject line or metadata.`;
}

export function buildJobPrompt({ name, skills, field, jobDesc }) {
  return `Optimize this resume for the job description below.

JOB DESCRIPTION:
${jobDesc}

CANDIDATE:
Name: ${name}
Skills: ${skills}
Field: ${field}

Provide:
1. **Top 8 ATS Keywords** from the job description
2. **Skills to Highlight**
3. **Optimized Career Objective**
4. **Skill Gaps to Address**
5. **Project Description Rewrites**
6. **ATS Formatting Tips**`;
}
