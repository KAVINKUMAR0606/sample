/**
 * Encode resumeData + template into a URL-safe base64 string.
 * The resulting URL is /r/<hash> — no server needed.
 */
export function encodeResumeToHash(resumeData, template) {
  const payload = JSON.stringify({ resumeData, template });
  // btoa needs a binary string — encode UTF-8 first
  const bytes   = new TextEncoder().encode(payload);
  let   binary  = "";
  bytes.forEach(b => { binary += String.fromCharCode(b); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeResumeFromHash(hash) {
  try {
    const b64    = hash.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(b64);
    const bytes  = Uint8Array.from(binary, c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

export function buildShareURL(resumeData, template) {
  const hash = encodeResumeToHash(resumeData, template);
  return `${window.location.origin}/r/${hash}`;
}
