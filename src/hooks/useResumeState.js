import { useState, useCallback, useRef, useEffect } from "react";
import { INITIAL_RESUME }                           from "../constants";
import { DEFAULT_DESIGN, DEFAULT_BLOCK_SETTINGS }   from "../constants/design";
import { getTemplatePreset }                        from "../templates/templateConfig";
import { saveResumes, loadResumes, loadActiveResumeId, UndoStack }  from "../utils/storage";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function normalizeResume(r) {
  // Derive section + design fallbacks from the saved template, not a global constant
  const templateId = r?.template || "Modern";
  const preset     = getTemplatePreset(templateId);

  return {
    resumeData: { ...INITIAL_RESUME, ...(r?.data || {}) },
    design: {
      ...DEFAULT_DESIGN,
      ...preset.design,
      ...(r?.design || {}),
      blockSettings: { ...DEFAULT_BLOCK_SETTINGS, ...(r?.design?.blockSettings || {}) },
    },
    sections: r?.sections || preset.sections,
    template: templateId,
  };
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useResumeState(initialResume) {
  const initial = normalizeResume(initialResume);

  const [resumeData, setResumeDataRaw] = useState(initial.resumeData);
  const [design,     setDesignRaw]     = useState(initial.design);
  const [sections,   setSectionsRaw]   = useState(initial.sections);
  const [template,   setTemplateRaw]   = useState(initial.template);
  const [canUndo,    setCanUndo]       = useState(false);
  const [canRedo,    setCanRedo]       = useState(false);

  // ── Stable refs (never stale in callbacks) ──────────────────────────────
  const undoRef        = useRef(new UndoStack(initial));
  const saveTimerRef   = useRef(null);
  const textTimerRef   = useRef(null);
  const pendingRef     = useRef(null);   // pending debounced state snapshot

  // ── Cleanup timers on unmount ────────────────────────────────────────────
  useEffect(() => {
    return () => {
      clearTimeout(saveTimerRef.current);
      clearTimeout(textTimerRef.current);
    };
  }, []);

  // ── Sync undo/redo button state ──────────────────────────────────────────
  const syncUndo = useCallback(() => {
    setCanUndo(undoRef.current.canUndo());
    setCanRedo(undoRef.current.canRedo());
  }, []);

  // ── Persist (debounced, 800 ms) ──────────────────────────────────────────
  // Reads are cached in refs to avoid re-reading localStorage on every save.
  const resumesRef  = useRef(null);  // cache of the full resume list
  const activeIdRef = useRef(null);  // cache of the active resume id

  // Warm caches once on mount
  useEffect(() => {
    resumesRef.current  = loadResumes();
    activeIdRef.current = loadActiveResumeId();
  }, []);

  const persistToStore = useCallback((state) => {
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      const resumes  = resumesRef.current;
      const activeId = activeIdRef.current;
      if (!resumes || !activeId) return;

      const updated = resumes.map(r =>
        String(r.id) === String(activeId)
          ? { ...r, data: state.resumeData, design: state.design, sections: state.sections, template: state.template }
          : r
      );
      // Update the in-memory cache too so the next save is always fresh
      resumesRef.current = updated;
      saveResumes(updated);
    }, 800);
  }, []);

  // ── Push a snapshot to undo history ─────────────────────────────────────
  const pushHistory = useCallback((snapshot) => {
    undoRef.current.push(snapshot);
    syncUndo();
    persistToStore(snapshot);
  }, [syncUndo, persistToStore]);

  // ── Flush any pending debounced text edit into history ──────────────────
  const flushTextUpdate = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending) return;
    pendingRef.current = null;
    clearTimeout(textTimerRef.current);
    undoRef.current.push(pending);
    syncUndo();
    persistToStore(pending);
  }, [syncUndo, persistToStore]);

  // ── Swap all state when switching resumes ────────────────────────────────
  const loadResume = useCallback((resume) => {
    flushTextUpdate();
    const next = normalizeResume(resume);
    setResumeDataRaw(next.resumeData);
    setDesignRaw(next.design);
    setSectionsRaw(next.sections);
    setTemplateRaw(next.template);
    undoRef.current = new UndoStack(next);
    // Update id cache so subsequent persists target the new resume
    activeIdRef.current = String(resume?.id ?? "");
    syncUndo();
  }, [flushTextUpdate, syncUndo]);

  // ────────────────────────────────────────────────────────────────────────
  // Setters — two variants:
  //   • Immediate  — used for structural changes (add/remove/reorder/design)
  //   • Debounced  — used for text typing (merges fast keystrokes into 1 step)
  // ────────────────────────────────────────────────────────────────────────

  /**
   * Apply an updater to resumeData and push an immediate undo snapshot.
   * Safe to call from event handlers; flushes any pending text edit first.
   */
  const setResumeData = useCallback((updater) => {
    flushTextUpdate();
    setResumeDataRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      // Build snapshot from the undo stack's current pointer — avoids stale closure
      pushHistory({ ...undoRef.current.current(), resumeData: next });
      return next;
    });
  }, [pushHistory, flushTextUpdate]);

  /**
   * Apply an updater to resumeData and schedule a debounced undo push.
   * Multiple calls within 600 ms collapse into a single undo step.
   */
  const setResumeDataDebounced = useCallback((updater) => {
    setResumeDataRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      // Always build the pending snapshot off the last committed undo entry
      pendingRef.current = { ...undoRef.current.current(), resumeData: next };

      clearTimeout(textTimerRef.current);
      textTimerRef.current = setTimeout(() => {
        const pending = pendingRef.current;
        if (!pending) return;
        pendingRef.current = null;
        undoRef.current.push(pending);
        syncUndo();
        persistToStore(pending);
      }, 600);

      return next;
    });
  }, [syncUndo, persistToStore]);

  const setDesign = useCallback((updater) => {
    flushTextUpdate();
    setDesignRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      pushHistory({ ...undoRef.current.current(), design: next });
      return next;
    });
  }, [pushHistory, flushTextUpdate]);

  const setSections = useCallback((updater) => {
    flushTextUpdate();
    setSectionsRaw(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      pushHistory({ ...undoRef.current.current(), sections: next });
      return next;
    });
  }, [pushHistory, flushTextUpdate]);

  const setTemplate = useCallback((val) => {
    flushTextUpdate();
    setTemplateRaw(val);
    pushHistory({ ...undoRef.current.current(), template: val });
  }, [pushHistory, flushTextUpdate]);

  // ── Undo / Redo / Reset ──────────────────────────────────────────────────

  const undo = useCallback(() => {
    flushTextUpdate();
    const s = undoRef.current.undo();
    setResumeDataRaw(s.resumeData);
    setDesignRaw(s.design);
    setSectionsRaw(s.sections);
    setTemplateRaw(s.template);
    syncUndo();
  }, [flushTextUpdate, syncUndo]);

  const redo = useCallback(() => {
    flushTextUpdate();
    const s = undoRef.current.redo();
    setResumeDataRaw(s.resumeData);
    setDesignRaw(s.design);
    setSectionsRaw(s.sections);
    setTemplateRaw(s.template);
    syncUndo();
  }, [flushTextUpdate, syncUndo]);

  const reset = useCallback(() => {
    flushTextUpdate();
    // Reset to the active template's own defaults, not a global constant
    const preset = getTemplatePreset(template);
    const fresh = {
      resumeData: INITIAL_RESUME,
      design:     { ...DEFAULT_DESIGN, ...preset.design, blockSettings: DEFAULT_BLOCK_SETTINGS, blockStyles: {} },
      sections:   preset.sections,
      template,
    };
    setResumeDataRaw(fresh.resumeData);
    setDesignRaw(fresh.design);
    setSectionsRaw(fresh.sections);
    setTemplateRaw(fresh.template);
    undoRef.current = new UndoStack(fresh);
    syncUndo();
    persistToStore(fresh);
  }, [syncUndo, flushTextUpdate, persistToStore, template]);

  // ── Section helpers ──────────────────────────────────────────────────────

  const reorderSections = useCallback((fromIndex, toIndex) => {
    setSections(prev => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, [setSections]);

  const toggleSection = useCallback((id) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, visible: !s.visible } : s));
  }, [setSections]);

  const removeSection = useCallback((id) => {
    setSections(prev => prev.filter(s => s.id !== id));
  }, [setSections]);

  const appendSection = useCallback((sec) => {
    setSections(prev => {
      if (prev.find(s => s.id === sec.id)) {
        return prev.map(s => s.id === sec.id ? { ...s, visible: true } : s);
      }
      return [...prev, { id: sec.id, label: sec.label, icon: sec.icon, visible: true }];
    });
  }, [setSections]);

  // ── Resume data helpers ──────────────────────────────────────────────────

  /** Debounced — for text field changes */
  const update = useCallback((section, key, value) => {
    if (value === undefined) {
      // update("objective", newValue) — top-level field replacement
      setResumeDataDebounced(prev => ({ ...prev, [section]: key }));
    } else {
      setResumeDataDebounced(prev => ({ ...prev, [section]: { ...prev[section], [key]: value } }));
    }
  }, [setResumeDataDebounced]);

  /** Debounced — for list item field changes */
  const updateList = useCallback((section, index, key, value) => {
    setResumeDataDebounced(prev => {
      const list = [...prev[section]];
      list[index] = { ...list[index], [key]: value };
      return { ...prev, [section]: list };
    });
  }, [setResumeDataDebounced]);

  /** Immediate — structural list operations */
  const addItem = useCallback((section, itemTpl) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { id: Date.now(), ...itemTpl }],
    }));
  }, [setResumeData]);

  const removeItem = useCallback((section, index) => {
    setResumeData(prev => {
      const list = [...prev[section]];
      if (list.length > 1) list.splice(index, 1);
      return { ...prev, [section]: list };
    });
  }, [setResumeData]);

  const addSkill = useCallback((type, skill) => {
    if (!skill?.trim()) return;
    setResumeData(prev => {
      if (prev.skills[type].includes(skill)) return prev;
      return { ...prev, skills: { ...prev.skills, [type]: [...prev.skills[type], skill] } };
    });
  }, [setResumeData]);

  const removeSkill = useCallback((type, skill) => {
    setResumeData(prev => ({
      ...prev,
      skills: { ...prev.skills, [type]: prev.skills[type].filter(s => s !== skill) },
    }));
  }, [setResumeData]);

  // ── Public API ───────────────────────────────────────────────────────────

  return {
    // State
    resumeData, setResumeData,
    design,     setDesign,
    sections,   setSections,
    template,   setTemplate,

    // History
    undo, redo, reset, canUndo, canRedo,

    // Section management
    reorderSections, toggleSection, appendSection, removeSection,

    // Data helpers
    update, updateList, addItem, removeItem, addSkill, removeSkill,

    // Resume switching
    loadResume,
  };
}