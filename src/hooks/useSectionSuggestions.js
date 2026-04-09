import { useState, useRef, useCallback } from "react";
import { callClaude } from "../api/claude";
import { AI_SYSTEMS } from "../constants/aiPrompts";

const DEBOUNCE_MS = 900;

/**
 * Returns { suggestions, loadingSuggestions, fetchSuggestions, clearSuggestions }
 * Call fetchSuggestions(context) when role/title changes — debounced.
 * context: { type: "experience"|"project", role, company, title, tech }
 */
export function useSectionSuggestions() {
  const [suggestions,        setSuggestions]        = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const timerRef  = useRef(null);
  const abortRef  = useRef(null);

  const clearSuggestions = useCallback(() => {
    clearTimeout(timerRef.current);
    abortRef.current?.abort();
    setSuggestions([]);
  }, []);

  const fetchSuggestions = useCallback(({ type, role, company, title, tech }) => {
    clearTimeout(timerRef.current);
    const trigger = type === "experience" ? role : title;
    if (!trigger || trigger.trim().length < 4) { setSuggestions([]); return; }

    timerRef.current = setTimeout(async () => {
      abortRef.current?.abort();
      abortRef.current = new AbortController();
      setLoadingSuggestions(true);
      try {
        const prompt = type === "experience"
          ? `Write 3 concise resume bullet points for a "${role}" role${company ? ` at ${company}` : ""}. Use action verbs and quantify impact. Return ONLY the 3 bullets, one per line, starting with •`
          : `Write 3 concise resume bullet points for a project titled "${title}"${tech ? ` built with ${tech}` : ""}. Use action verbs and quantify impact. Return ONLY the 3 bullets, one per line, starting with •`;

        const result = await callClaude(prompt, AI_SYSTEMS.improve, {
          maxTokens: 250,
          signal: abortRef.current.signal,
        });
        const bullets = result
          .split("\n")
          .map(l => l.trim())
          .filter(l => l.startsWith("•") || l.match(/^[-*\d]/))
          .map(l => l.replace(/^[-*\d.]+\s*/, "• ").replace(/^•\s*•\s*/, "• "))
          .slice(0, 3);
        setSuggestions(bullets);
      } catch (err) {
        if (err.name !== "AbortError") setSuggestions([]);
      } finally {
        setLoadingSuggestions(false);
      }
    }, DEBOUNCE_MS);
  }, []);

  return { suggestions, loadingSuggestions, fetchSuggestions, clearSuggestions };
}
