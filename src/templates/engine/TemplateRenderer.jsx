import { Component } from "react";
import { templates } from "./templateRegistry";

// ─── Error Boundary ───────────────────────────────────────────────────────────

class TemplateCrashBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { crashed: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { crashed: true, error };
  }

  componentDidCatch(error, info) {
    console.error("[TemplateRenderer] Template crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.crashed) return this.props.children;

    return (
      <div style={{
        width: "100%", minHeight: 300,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 12, padding: 40, textAlign: "center",
        fontFamily: "DM Sans, system-ui, sans-serif",
        color: "#374151",
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: "rgba(239,68,68,.1)", color: "#ef4444",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22,
        }}>
          ⚠
        </div>
        <div style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>
          Preview failed to render
        </div>
        <div style={{ fontSize: 13, color: "#9ca3af", maxWidth: 260, lineHeight: 1.6 }}>
          Your data is safe. Try switching to a different template or refreshing the page.
        </div>
        <button
          onClick={() => this.setState({ crashed: false, error: null })}
          style={{
            marginTop: 8, padding: "8px 20px", borderRadius: 8, border: "none",
            background: "#111", color: "#fff", fontSize: 13, fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      </div>
    );
  }
}

// ─── Renderer ─────────────────────────────────────────────────────────────────

const FALLBACK_TEMPLATE = "modern";

export default function TemplateRenderer({ selectedTemplate = FALLBACK_TEMPLATE, ...props }) {
  // Normalise to lowercase so "Modern" and "modern" both work
  const key = selectedTemplate.toLowerCase();

  let Template = templates[key];

  if (!Template) {
    console.warn(
      `[TemplateRenderer] Template "${key}" not found in registry. ` +
      `Falling back to "${FALLBACK_TEMPLATE}".`
    );
    Template = templates[FALLBACK_TEMPLATE];
  }

  // Final safety net — registry itself may be empty during development
  if (!Template) {
    return (
      <div style={{ padding: 40, textAlign: "center", color: "#ef4444", fontFamily: "sans-serif" }}>
        No templates registered. Check <code>templateRegistry.js</code>.
      </div>
    );
  }

  return (
    <TemplateCrashBoundary key={key}>
      <Template {...props} />
    </TemplateCrashBoundary>
  );
}