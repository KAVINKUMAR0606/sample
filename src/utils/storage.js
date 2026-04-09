// ─── Storage keys & schema version ───────────────────────────────────────────
const RESUMES_KEY  = "smartresume_resumes_v1";
const ACTIVE_KEY   = "smartresume_active_v1";
const LEGACY_KEY   = "smartresume_v2";
export const SCHEMA_VERSION = 1; // bump this when shape of resume/design changes

// ─── Internal helpers ─────────────────────────────────────────────────────────

/** Safely stringify + write. Returns true on success, false on quota/error. */
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === "QuotaExceededError") {
      console.warn("[SmartResume] localStorage quota exceeded — data not saved.");
      // Dispatch a custom event so the UI can show a toast
      window.dispatchEvent(new CustomEvent("sr:storage-full"));
    } else {
      console.error("[SmartResume] localStorage write error:", e);
    }
    return false;
  }
}

/** Safely read + parse. Returns null on any error. */
function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error("[SmartResume] localStorage read error:", e);
    return null;
  }
}

// ─── Schema migration ─────────────────────────────────────────────────────────

/**
 * Migrate a single resume object from an older schema version to current.
 * Add new cases here whenever SCHEMA_VERSION is bumped.
 */
function migrateResume(resume, fromVersion) {
  let r = { ...resume };
  // v0 → v1: nothing changed yet — placeholder for future migrations
  // if (fromVersion < 1) { r = { ...r, newField: defaultValue }; }
  return r;
}

function migrateResumeList(resumes, fromVersion) {
  if (fromVersion >= SCHEMA_VERSION) return resumes;
  return resumes.map(r => migrateResume(r, fromVersion));
}

// ─── Multi-resume storage ─────────────────────────────────────────────────────

/**
 * Save the full resume list. Wraps with schema version metadata.
 * Returns true on success.
 */
export function saveResumes(resumes) {
  return writeStorage(RESUMES_KEY, {
    schemaVersion: SCHEMA_VERSION,
    savedAt:       Date.now(),
    resumes,
  });
}

/**
 * Load the resume list, running migrations if the schema version is stale.
 * Returns the resume array, or null if nothing is stored.
 */
export function loadResumes() {
  const payload = readStorage(RESUMES_KEY);
  if (!payload) return null;

  // Legacy format: raw array without wrapper (pre-versioning)
  if (Array.isArray(payload)) {
    return migrateResumeList(payload, 0);
  }

  const { schemaVersion = 0, resumes } = payload;
  if (!Array.isArray(resumes)) return null;
  return migrateResumeList(resumes, schemaVersion);
}

// ─── Score history ───────────────────────────────────────────────────────────
const SCORE_HISTORY_KEY = "smartresume_score_history_v1";
const MAX_HISTORY = 30;

export function appendScoreHistory(resumeId, score) {
  try {
    const raw = localStorage.getItem(SCORE_HISTORY_KEY);
    const all = raw ? JSON.parse(raw) : {};
    const entries = all[resumeId] || [];
    const last = entries[entries.length - 1];
    if (last && last.score === score) return; // skip duplicate
    entries.push({ score, ts: Date.now() });
    if (entries.length > MAX_HISTORY) entries.splice(0, entries.length - MAX_HISTORY);
    all[resumeId] = entries;
    localStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(all));
  } catch {}
}

export function loadScoreHistory(resumeId) {
  try {
    const raw = localStorage.getItem(SCORE_HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw)[resumeId] || [];
  } catch { return []; }
}

export function saveActiveResumeId(id) {
  try { localStorage.setItem(ACTIVE_KEY, String(id)); } catch {}
}

export function loadActiveResumeId() {
  try { return localStorage.getItem(ACTIVE_KEY); } catch { return null; }
}

// ─── Legacy migration ─────────────────────────────────────────────────────────

/**
 * One-time migration from the old single-resume key.
 * Reads, deletes the legacy key, and returns the parsed data (or null).
 */
export function migrateLegacyStorage() {
  const raw = readStorage(LEGACY_KEY);
  if (!raw) return null;
  try { localStorage.removeItem(LEGACY_KEY); } catch {}
  return raw;
}

// ─── Undo stack ───────────────────────────────────────────────────────────────

/**
 * Fixed-size undo/redo stack using an index pointer over a capped array.
 *
 * Bug fixed vs original: when the stack exceeds `limit` and we shift() an
 * entry off the front, the index must stay at 0 (not be incremented), because
 * the entry we're pointing to is now one slot earlier in the array.
 */
export class UndoStack {
  /** @param {object} initial  Initial state snapshot */
  /** @param {number} limit    Maximum history entries (default 20) */
  constructor(initial, limit = 20) {
    this._stack = [initial];
    this._index = 0;
    this._limit = limit;
  }

  /** Push a new state. Truncates any redo future. */
  push(state) {
    // Drop any redo entries above current index
    this._stack = this._stack.slice(0, this._index + 1);
    this._stack.push(state);

    if (this._stack.length > this._limit) {
      // Remove oldest entry — index stays the same because everything shifted left,
      // so the entry we point to is now at (index - 1 + 1) = index after the push.
      // Net effect: index does NOT increment when we trim.
      this._stack.shift();
      // _index already points to the correct (newest) entry because
      // push added at [index+1] then shift moved it to [index].
    } else {
      this._index++;
    }
  }

  /** Step back one entry. Returns current state (clamped at bottom). */
  undo() {
    if (this._index > 0) this._index--;
    return this._stack[this._index];
  }

  /** Step forward one entry. Returns current state (clamped at top). */
  redo() {
    if (this._index < this._stack.length - 1) this._index++;
    return this._stack[this._index];
  }

  canUndo() { return this._index > 0; }
  canRedo() { return this._index < this._stack.length - 1; }

  /** The state at the current pointer position. */
  current() { return this._stack[this._index]; }

  /** How many entries are stored (useful for debugging). */
  get size() { return this._stack.length; }
}