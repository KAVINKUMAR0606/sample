export const ANTHROPIC_API_URL  = "https://api.anthropic.com/v1/messages";
export const ANTHROPIC_VERSION  = "2023-06-01";
export const DEFAULT_MODEL      = import.meta.env.VITE_CLAUDE_MODEL       || "claude-sonnet-4-5";
export const DEFAULT_MAX_TOKENS = import.meta.env.VITE_CLAUDE_MAX_TOKENS  ? Number(import.meta.env.VITE_CLAUDE_MAX_TOKENS) : 1200;
export const REQUEST_TIMEOUT_MS = import.meta.env.VITE_CLAUDE_TIMEOUT_MS  ? Number(import.meta.env.VITE_CLAUDE_TIMEOUT_MS) : 30_000;
export const MAX_RETRIES        = 2;
export const RETRY_BASE_DELAY   = 800;
export const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);
