// All API config (model, timeouts, retries) lives in src/config/claude.config.js
// VITE_ env vars are compiled into the browser bundle — visible to anyone.
// For production, proxy calls through your own backend so the key never leaks.

import {
  ANTHROPIC_API_URL,
  ANTHROPIC_VERSION,
  DEFAULT_MODEL,
  DEFAULT_MAX_TOKENS,
  REQUEST_TIMEOUT_MS,
  MAX_RETRIES,
  RETRY_BASE_DELAY,
  RETRYABLE_STATUSES,
} from "../config/claude.config";
import { AI_SYSTEMS } from "../constants/aiPrompts";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Combines a caller-supplied AbortSignal with a timeout signal. */
function buildSignal(callerSignal, timeoutMs) {
  const timeoutController = new AbortController();
  const timer = setTimeout(() => timeoutController.abort(), timeoutMs);

  // Clean up the timer if the caller aborts first
  callerSignal?.addEventListener("abort", () => {
    clearTimeout(timer);
    timeoutController.abort();
  });

  return { signal: timeoutController.signal, clearTimer: () => clearTimeout(timer) };
}

/** True if the error is a network-level abort (user cancel or timeout). */
function isAbort(err) {
  return err.name === "AbortError" || err.name === "TimeoutError";
}

/** Human-readable error message — strips raw API jargon from the UI. */
function friendlyError(status, apiMessage) {
  if (status === 401) return "Invalid API key. Check your VITE_ANTHROPIC_API_KEY.";
  if (status === 429) return "Rate limit reached. Please wait a moment and try again.";
  if (status === 529) return "Claude is overloaded right now. Please try again shortly.";
  if (status >= 500)  return "Claude API is temporarily unavailable. Please try again.";
  return apiMessage || `API error (${status})`;
}

// ─── Main call ────────────────────────────────────────────────────────────────

/**
 * Call the Claude API and return the text response.
 *
 * @param {string} prompt           User message content
 * @param {string} [system]         System prompt
 * @param {object} [options]
 * @param {number} [options.maxTokens]   Override token limit (default 1200)
 * @param {AbortSignal} [options.signal] External abort signal (e.g. from useAI)
 * @returns {Promise<string>}        The text response from Claude
 * @throws  Will throw on non-retryable errors or after exhausting retries
 */
export async function callClaude(prompt, system, options = {}) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY || "";

  if (!apiKey) {
    throw new Error("API key not configured. Add VITE_ANTHROPIC_API_KEY to your .env file.");
  }

  const maxTokens = options.maxTokens ?? DEFAULT_MAX_TOKENS;
  const body = JSON.stringify({
    model:      DEFAULT_MODEL,
    max_tokens: maxTokens,
    system:     system || AI_SYSTEMS.default,
    messages:   [{ role: "user", content: prompt }],
  });

  let attempt = 0;

  while (attempt <= MAX_RETRIES) {
    const { signal, clearTimer } = buildSignal(options.signal, REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(ANTHROPIC_API_URL, {
        method: "POST",
        headers: {
          "Content-Type":                            "application/json",
          "x-api-key":                               apiKey,
          "anthropic-version":                       ANTHROPIC_VERSION,
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body,
        signal,
      });

      clearTimer();

      if (res.ok) {
        const data = await res.json();
        const text = data.content?.[0]?.text;
        if (!text) throw new Error("Empty response from Claude.");
        return text;
      }

      // Non-2xx response
      const errBody = await res.json().catch(() => ({}));
      const message = friendlyError(res.status, errBody?.error?.message);

      // Retry on transient errors with exponential backoff
      if (RETRYABLE_STATUSES.has(res.status) && attempt < MAX_RETRIES) {
        const delay = RETRY_BASE_DELAY * 2 ** attempt;
        console.warn(`[claude] ${res.status} — retrying in ${delay}ms (attempt ${attempt + 1}/${MAX_RETRIES})`);
        await new Promise(r => setTimeout(r, delay));
        attempt++;
        continue;
      }

      throw new Error(message);

    } catch (err) {
      clearTimer();

      // Propagate aborts immediately — no retry
      if (isAbort(err)) throw err;

      // Network error on last attempt — surface it
      if (attempt >= MAX_RETRIES) throw err;

      // Network error with retries remaining
      const delay = RETRY_BASE_DELAY * 2 ** attempt;
      console.warn(`[claude] Network error — retrying in ${delay}ms:`, err.message);
      await new Promise(r => setTimeout(r, delay));
      attempt++;
    }
  }

  // Should never reach here, but satisfies TypeScript/linters
  throw new Error("Max retries exceeded.");
}