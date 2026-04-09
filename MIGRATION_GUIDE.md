# PerfectResume — Phase 1 Migration Guide

## Overview

This guide documents the **Phase 1** migration: adding **TypeScript types** and a **Zustand store** to the existing Vite + React app, without changing the framework or routing.

### What Was Created

| File | Purpose |
|------|---------|
| `src/lib/types/resume.types.ts` | Single source of truth for all TypeScript types |
| `src/lib/store/resumeSlice.ts` | Zustand slice for resume content (replaces `useResumeState.js`) |
| `src/lib/store/historySlice.ts` | Undo/redo slice (replaces `UndoStack` in `storage.js`) |
| `src/lib/store/uiSlice.ts` | UI state slice (panel toggles, zoom, selection) |
| `src/lib/store/aiSlice.ts` | AI streaming buffer and suggestion queue |
| `src/lib/store/syncSlice.ts` | Debounced auto-save persistence |
| `src/lib/store/index.ts` | Combined store with `devtools`, `persist`, `subscribeWithSelector` |
| `src/lib/services/scoring.service.ts` | Pure scoring functions (migrated from `utils/scoring.js`) |
| `tsconfig.json` | TypeScript configuration |
| `vite.config.js` | Updated with `@/` path alias |

### Dependencies Added

```json
{
  "zustand": "^5.0.3",
  "immer": "^10.1.1",
  "lodash-es": "^4.17.21",
  "typescript": "^5.7.2",
  "@types/react": "^18.3.12",
  "@types/react-dom": "^18.3.1",
  "@types/lodash-es": "^4.17.12"
}
```

---

## How to Use the New Store

### Basic Pattern — Select Only What You Need

```tsx
// ✅ CORRECT: select only what this component reads
function SaveIndicator() {
  const status      = useResumeStore((s) => s.status);
  const lastSavedAt = useResumeStore((s) => s.lastSavedAt);
}

// ❌ WRONG: selects entire store — re-renders on every state change
function BadComponent() {
  const store = useResumeStore();  // never do this
}
```

### Replacing `useResumeState` Hook

The existing `useResumeState` hook returns these values:

| Old Hook Return | New Store Selector |
|-----------------|-------------------|
| `resumeData` | `useResumeStore((s) => s.data)` |
| `setResumeData` | `useResumeStore((s) => s.setResumeData)` |
| `design` | `useResumeStore((s) => s.design)` |
| `setDesign` | `useResumeStore((s) => s.applyDesign)` |
| `sections` | `useResumeStore((s) => s.sections)` |
| `setSections` | `useResumeStore((s) => s.setSections)` |
| `template` | `useResumeStore((s) => s.template)` |
| `setTemplate` | `useResumeStore((s) => s.setTemplate)` |
| `undo` | `useResumeStore((s) => s.undo)` |
| `redo` | `useResumeStore((s) => s.redo)` |
| `reset` | `useResumeStore((s) => s.clearHistory)` |
| `canUndo` | `useResumeStore((s) => s.canUndo)` |
| `canRedo` | `useResumeStore((s) => s.canRedo)` |
| `reorderSections` | `useResumeStore((s) => s.reorderSections)` |
| `toggleSection` | `useResumeStore((s) => s.toggleSection)` |
| `appendSection` | `useResumeStore((s) => s.addSection)` |
| `removeSection` | `useResumeStore((s) => s.removeSection)` |
| `update` | `useResumeStore((s) => s.updateField)` |
| `updateList` | `useResumeStore((s) => s.updateField)` |
| `addItem` | `useResumeStore((s) => s.addEntry)` |
| `removeItem` | `useResumeStore((s) => s.removeEntry)` |
| `addSkill` | `useResumeStore((s) => s.addEntry)` with `{ category: 'technical', skill }` |
| `removeSkill` | `useResumeStore((s) => s.removeEntry)` |
| `loadResume` | `useResumeStore((s) => s.loadResume)` |

### Replacing `useAI` Hook

| Old Hook Return | New Store Selector |
|-----------------|-------------------|
| `aiPanel` | `useResumeStore((s) => s.activeContext)` |
| `setAiPanel` | `useResumeStore((s) => s.startStream)` |
| `isLoading` | `useResumeStore((s) => s.isStreaming)` |
| `aiContent` | `useResumeStore((s) => s.streamText)` |
| `runAI` | `useResumeStore((s) => s.startStream)` |
| `suggestions` | `useResumeStore((s) => s.suggestions)` |
| `acceptSuggestion` | `useResumeStore((s) => s.acceptSuggestion)` |
| `rejectSuggestion` | `useResumeStore((s) => s.rejectSuggestion)` |

### Replacing `useResumes` Hook

The `useResumes` hook manages **multi-resume metadata** (list of resumes, active ID). This is **NOT** in the Zustand store yet because it requires Supabase queries. For Phase 1, keep using `useResumes.js` as-is. The Zustand store only holds the **active resume's content**.

---

## Auto-Save Behavior

The store is wired with `subscribeWithSelector` + `debounce` for auto-save:

1. Any change to `data`, `sections`, or `design` marks the store as dirty
2. A 2-second debounce timer starts
3. When the timer fires, `triggerSave()` persists to localStorage (Phase 1)
4. In Phase 2+, `triggerSave()` will call the Supabase API

**No component needs to call `triggerSave()` manually.**

---

## Undo/Redo Behavior

- `commit()` is called **BEFORE** destructive actions (add/remove/reorder)
- For text inputs, the commit is **debounced** — snapshot when the user pauses for 600ms
- `undo()` and `redo()` restore the full state (data + design + sections + template)

---

## Next Steps (Phase 2+)

1. **Convert components to TypeScript** — start with `TemplateRenderer.jsx`, then templates
2. **Replace `useResumeState` in `App.jsx`** — wire to Zustand store selectors
3. **Add Section Registry** — replace switch statement with `SECTION_REGISTRY` map
4. **Add Error Boundaries** — wrap each section in `ErrorBoundary`
5. **Migrate to Next.js** — file-based routing, API routes, server components

---

## Known Type Issues

The `DesignConfig` type in `resume.types.ts` doesn't perfectly match the existing `DEFAULT_DESIGN` from `constants/design.js`. The `resumeSlice.ts` uses `as DesignConfig` to bridge the gap temporarily. In Phase 2, align the constants file with the TypeScript types.

---

## File Structure After Phase 1

```
src/
├── App.jsx                          # Still uses old hooks (Phase 2: migrate)
├── hooks/
│   ├── useResumeState.js            # Keep for now (Phase 2: delete)
│   ├── useResumes.js                # Keep for now (Phase 2: replace with Supabase)
│   └── useAI.js                     # Keep for now (Phase 2: delete)
├── lib/
│   ├── types/
│   │   └── resume.types.ts          # ✅ NEW — single source of truth
│   ├── store/
│   │   ├── resumeSlice.ts           # ✅ NEW
│   │   ├── historySlice.ts          # ✅ NEW
│   │   ├── uiSlice.ts               # ✅ NEW
│   │   ├── aiSlice.ts               # ✅ NEW
│   │   ├── syncSlice.ts             # ✅ NEW
│   │   └── index.ts                 # ✅ NEW — combined store
│   └── services/
│       └── scoring.service.ts       # ✅ NEW — pure scoring functions
├── utils/
│   └── scoring.js                   # Keep for now (Phase 2: delete)
├── constants/
│   ├── index.js                     # Keep (Phase 2: convert to .ts)
│   └── design.js                    # Keep (Phase 2: convert to .ts)
├── templates/                       # Keep (Phase 2: convert to .tsx)
└── components/                      # Keep (Phase 2: convert to .tsx)
```
