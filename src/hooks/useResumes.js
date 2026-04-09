import { useState, useCallback, useMemo } from "react";
import { INITIAL_RESUME }                 from "../constants";
import { DEFAULT_DESIGN, DEFAULT_BLOCK_SETTINGS } from "../constants/design";
import { getTemplatePreset }             from "../templates/templateConfig";
import {
  saveResumes, loadResumes,
  saveActiveResumeId, loadActiveResumeId,
  migrateLegacyStorage,
} from "../utils/storage";

// ─── Factory ──────────────────────────────────────────────────────────────────

function makeResume(overrides = {}) {
  const now        = Date.now();
  const templateId = overrides.template || "Modern";
  const preset     = getTemplatePreset(templateId);
  return {
    id:        now,
    name:      "My Resume",
    template:  templateId,
    sections:  preset.sections.map(s => ({ ...s })),
    design:    { ...DEFAULT_DESIGN, ...preset.design },
    data:      { ...INITIAL_RESUME },
    createdAt: now,
    ...overrides,
  };
}

// ─── Lazy initializer — runs exactly once ────────────────────────────────────
// Previously `buildInitialResumes()` was called in the hook body (not inside
// useState), so it re-ran on every render and hit localStorage twice per cycle.
// Passing it as a function to useState() makes React call it only on mount.

function buildInitialState() {
  const saved    = loadResumes();
  const activeId = loadActiveResumeId();

  if (saved && saved.length > 0) {
    const active = saved.find(r => String(r.id) === String(activeId)) || saved[0];
    return { resumes: saved, activeId: active.id };
  }

  // One-time migration from legacy smartresume_v2 key
  const legacy = migrateLegacyStorage();
  if (legacy) {
    const migrated = makeResume({
      name: "My Resume",
      data: { ...INITIAL_RESUME, ...(legacy.resumeData || {}) },
      design: {
        ...DEFAULT_DESIGN,
        ...(legacy.design || {}),
        blockSettings: { ...DEFAULT_BLOCK_SETTINGS, ...(legacy.design?.blockSettings || {}) },
      },
      sections: legacy.sections || getTemplatePreset(legacy.template || "Modern").sections,
      template: legacy.template || "Modern",
    });
    saveResumes([migrated]);
    saveActiveResumeId(migrated.id);
    return { resumes: [migrated], activeId: migrated.id };
  }

  // Brand new user
  const first = makeResume({ name: "My Resume" });
  saveResumes([first]);
  saveActiveResumeId(first.id);
  return { resumes: [first], activeId: first.id };
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useResumes() {
  // Lazy initializer: () => buildInitialState() runs only on first render
  const [state, setStateRaw] = useState(() => buildInitialState());
  const { resumes, activeId } = state;

  // Single state object prevents tearing between resumes/activeId —
  // both are always updated atomically in one setState call.
  const setState = useCallback((updater) => {
    setStateRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      // Persist side-effects here, co-located with the state change
      saveResumes(next.resumes);
      if (next.activeId !== prev.activeId) saveActiveResumeId(next.activeId);
      return next;
    });
  }, []);

  // ── Derived value — stable as long as resumes/activeId don't change ───────
  const activeResume = useMemo(
    () => resumes.find(r => r.id === activeId) || resumes[0],
    [resumes, activeId]
  );

  // ── Setters ───────────────────────────────────────────────────────────────

  /** Switch the active resume id (does NOT call loadResume — App does that). */
  const setActiveId = useCallback((id) => {
    setState(prev => ({ ...prev, activeId: id }));
  }, [setState]);

  /**
   * Patch a top-level field on the active resume.
   * e.g. patchActive("name", "My New Resume")
   *      patchActive("design", prev => ({ ...prev, accent: "#ff0000" }))
   */
  const patchActive = useCallback((field, updater) => {
    setState(prev => ({
      ...prev,
      resumes: prev.resumes.map(r => {
        if (r.id !== prev.activeId) return r;
        const next = typeof updater === "function" ? updater(r[field]) : updater;
        return { ...r, [field]: next };
      }),
    }));
  }, [setState]);

  /** Create a new resume, add it to the list, and make it active. */
  const createResume = useCallback((overrides = {}) => {
    const r = makeResume(overrides);
    setState(prev => ({ resumes: [...prev.resumes, r], activeId: r.id }));
    return r;
  }, [setState]);

  /** Delete a resume. Prevents deleting the last one. */
  const deleteResume = useCallback((id) => {
    setState(prev => {
      if (prev.resumes.length <= 1) return prev; // guard: never empty
      const next       = prev.resumes.filter(r => r.id !== id);
      const newActiveId = prev.activeId === id ? next[0].id : prev.activeId;
      return { resumes: next, activeId: newActiveId };
    });
  }, [setState]);

  /** Duplicate a resume, add the copy, and make it active. */
  const duplicateResume = useCallback((id) => {
    setState(prev => {
      const src = prev.resumes.find(r => r.id === id);
      if (!src) return prev;
      const copy = {
        ...src,
        id:        Date.now(),
        name:      `${src.name} (Copy)`,
        createdAt: Date.now(),
      };
      return { resumes: [...prev.resumes, copy], activeId: copy.id };
    });
  }, [setState]);

  /** Rename a resume by id. */
  const renameResume = useCallback((id, name) => {
    setState(prev => ({
      ...prev,
      resumes: prev.resumes.map(r => r.id === id ? { ...r, name } : r),
    }));
  }, [setState]);

  return {
    resumes,
    activeId,
    activeResume,
    setActiveId,
    patchActive,
    createResume,
    deleteResume,
    duplicateResume,
    renameResume,
  };
}