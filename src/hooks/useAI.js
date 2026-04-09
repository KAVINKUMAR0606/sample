import { useState, useRef, useCallback, useEffect } from "react";
import { ALL_PROJECTS } from "../constants";
import { callClaude }   from "../api/claude";
import {
  MAX_TOKENS,
  AI_SYSTEMS,
  buildImprovePrompt,
  buildInterviewPrompt,
  buildProjectsPrompt,
  buildJobPrompt,
  buildCoverLetterPrompt,
} from "../constants/aiPrompts";

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAI({ resumeData, field }) {
  const [aiPanel,      setAiPanel]      = useState(null);
  const [isLoading,    setIsLoading]    = useState(false);
  const [aiContent,    setAiContent]    = useState("");
  const [jobDesc,      setJobDesc]      = useState("");
  const [jobOptimized, setJobOptimized] = useState(false);

  const abortRef    = useRef(null);
  const mountedRef  = useRef(true);  // tracks whether hook is still mounted

  // jobDescRef keeps runAI free of stale closure on jobDesc
  const jobDescRef  = useRef(jobDesc);
  useEffect(() => { jobDescRef.current = jobDesc; }, [jobDesc]);

  // Mark unmounted on cleanup — prevents setState after unmount
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  // ── runAI ─────────────────────────────────────────────────────────────────
  const runAI = useCallback(async (type) => {
    // Cancel any in-flight request before starting a new one
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    if (mountedRef.current) { setIsLoading(true); setAiContent(""); }

    try {
      const r = resumeData;
      const name     = r.personal?.name                  || "the candidate";
      const skills   = r.skills?.technical?.join(", ")   || "various technical skills";
      const objective = r.objective                      || "Not provided";
      const projects = (r.projects || [])
        .filter(p => p.title)
        .map(p => `${p.title} (${p.tech || "no tech"}): ${p.description || ""}`)
        .join("\n") || "no projects yet";
      const projectTitles = (r.projects || [])
        .filter(p => p.title)
        .map(p => p.title)
        .join(", ") || "none";
      const experience = (r.experience || [])
        .filter(e => e.company)
        .map(e => `${e.role} at ${e.company}`)
        .join(", ") || "None";

      let prompt = "";
      let system = AI_SYSTEMS.default;

      switch (type) {
        case "improve":
          prompt = buildImprovePrompt({ name, objective, skills, projects, experience });
          system = AI_SYSTEMS.improve;
          break;

        case "interview":
          prompt = buildInterviewPrompt({ skills, projectTitles, field });
          system = AI_SYSTEMS.interview;
          break;

        case "projects": {
          const ideas = ALL_PROJECTS[field] || ALL_PROJECTS["Computer Science / IT"] || [];
          prompt = buildProjectsPrompt({ field, skills, ideas });
          system = AI_SYSTEMS.projects;
          break;
        }

        case "job": {
          const currentJobDesc = jobDescRef.current.trim();
          if (!currentJobDesc) {
            if (mountedRef.current) setAiContent("Please enter a job description first.");
            return;
          }
          prompt = buildJobPrompt({ name, skills, field, jobDesc: currentJobDesc });
          system = AI_SYSTEMS.job;
          break;
        }

        case "coverLetter": {
          prompt = buildCoverLetterPrompt({
            name, objective, skills,
            experience,
            projects,
            jobDesc: jobDescRef.current.trim(),
          });
          system = AI_SYSTEMS.coverLetter;
          break;
        }

        default:
          console.warn(`[useAI] Unknown AI type: "${type}"`);
          return;
      }

      const result = await callClaude(prompt, system, {
        maxTokens: MAX_TOKENS[type] || 1200,
        signal:    abortRef.current.signal,
      });

      if (mountedRef.current) setAiContent(result);

    } catch (err) {
      if (err.name === "AbortError") return; // intentional cancel — silently ignore
      console.error("[useAI] AI request failed:", err);
      if (mountedRef.current) {
        setAiContent(`Something went wrong — please try again.\n\n_${err.message}_`);
      }
    } finally {
      abortRef.current = null;
      if (mountedRef.current) setIsLoading(false);
    }
  }, [resumeData, field]); // jobDesc intentionally omitted — read via ref

  // ── openAI ────────────────────────────────────────────────────────────────
  const openAI = useCallback((type, { setShowDesignPanel } = {}) => {
    // Toggle off if already open
    if (aiPanel === type) { setAiPanel(null); return; }

    setAiPanel(type);
    setShowDesignPanel?.(false);

    // Score and ATS panels are purely data-driven — no API call needed
    if (type === "score" || type === "ats") {
      setIsLoading(false);
      setAiContent("");
      return;
    }

    // Job panel waits for user to submit the job description form
    if (type === "job" && !jobOptimized) {
      setIsLoading(false);
      setAiContent("");
      return;
    }

    // Fire the API call — don't await here; loading state is managed inside runAI
    runAI(type);
  }, [aiPanel, jobOptimized, runAI]);

  return {
    aiPanel,      setAiPanel,
    isLoading,    aiContent,    setAiContent,
    jobDesc,      setJobDesc,
    jobOptimized, setJobOptimized,
    runAI,        openAI,
  };
}