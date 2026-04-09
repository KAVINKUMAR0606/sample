import { useState, useCallback } from "react";
import { callClaude }            from "../api/claude";
import { buildFieldImprovePrompt, MAX_TOKENS, AI_SYSTEMS } from "../constants/aiPrompts";

/**
 * Returns { improving, improve } where:
 *   improving — boolean loading state keyed by fieldKey
 *   improve(fieldKey, label, value, onChange) — fires the AI call and writes result back
 */
export function useFieldImprove() {
  const [improving, setImproving] = useState({});

  const improve = useCallback(async (fieldKey, label, value, onChange) => {
    if (!value?.trim()) return;
    setImproving(s => ({ ...s, [fieldKey]: true }));
    try {
      const result = await callClaude(
        buildFieldImprovePrompt({ label, value }),
        AI_SYSTEMS.improve,
        { maxTokens: MAX_TOKENS.fieldImprove }
      );
      if (result?.trim()) onChange(result.trim());
    } catch (err) {
      console.error("[useFieldImprove]", err);
    } finally {
      setImproving(s => ({ ...s, [fieldKey]: false }));
    }
  }, []);

  return { improving, improve };
}
