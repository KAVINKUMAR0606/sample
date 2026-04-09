import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          height: "100%", gap: 12, background: "#08080a", color: "#555", fontFamily: "DM Sans, system-ui, sans-serif",
        }}>
          <div style={{ fontSize: 28 }}>⚠️</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#888" }}>Preview failed to render</div>
          <div style={{ fontSize: 12, color: "#444", maxWidth: 260, textAlign: "center" }}>
            {this.state.error?.message || "An unexpected error occurred in the template."}
          </div>
          <button
            onClick={() => this.setState({ error: null })}
            style={{ marginTop: 8, padding: "7px 18px", background: "#1a1a1e", border: "1px solid #2a2a2e", borderRadius: 8, color: "#aaa", cursor: "pointer", fontSize: 12 }}
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
