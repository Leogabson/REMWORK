import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  reset = () => this.setState({ hasError: false, message: "" });

  render() {
    if (!this.state.hasError) return this.props.children;

    if (this.props.fallback) return this.props.fallback;

    return (
      <div
        className="min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: "var(--color-surface-900)" }}
      >
        <div className="card p-8 max-w-md w-full text-center">
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "rgba(239,68,68,0.1)" }}
          >
            <span style={{ color: "#f87171", fontSize: "1.5rem" }}>⚠</span>
          </div>

          <h2
            className="text-lg font-semibold mb-2"
            style={{ color: "var(--color-ink)" }}
          >
            Something went wrong
          </h2>

          {this.state.message && (
            <pre
              className="text-xs rounded-lg px-3 py-2 mb-4 text-left overflow-auto"
              style={{
                backgroundColor: "var(--color-surface-700)",
                color: "#f87171",
                fontFamily: "var(--font-mono)",
                maxHeight: "120px",
              }}
            >
              {this.state.message}
            </pre>
          )}

          <p
            className="text-sm mb-6"
            style={{ color: "var(--color-ink-muted)" }}
          >
            This part of the app encountered an error. Your other work is safe.
          </p>

          <div className="flex gap-2 justify-center">
            <button onClick={this.reset} className="btn-primary">
              Try again
            </button>
            <button
              onClick={() => window.location.reload()}
              className="btn-ghost"
            >
              Reload page
            </button>
          </div>
        </div>
      </div>
    );
  }
}