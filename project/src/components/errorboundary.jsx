import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.log("Error caught:", error);
  }

  render() {
    if (this.state.hasError) {
       return (
        <div className="error-box">
          <h3>Something went wrong!</h3>
          <p>This widget could not load.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;