import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary captured:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: "white", textAlign: "center" }}>
          <h2>Ocurrió un error en la aplicación</h2>
          <pre style={{ color: "#ffd1d1" }}>{String(this.state.error)}</pre>
          <p>Revisa la consola para más detalles.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
