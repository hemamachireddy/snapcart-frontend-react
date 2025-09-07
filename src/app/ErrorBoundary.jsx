import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(p) { super(p); this.state = { hasError: false, err: null }; }
  static getDerivedStateFromError(err) { return { hasError: true, err }; }
  componentDidCatch(err, info) { console.error("UI crashed:", err, info); }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 text-center max-w-xl mx-auto">
          <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
          <pre className="text-left bg-gray-100 p-3 rounded overflow-auto text-xs">
            {String(this.state.err)}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}
