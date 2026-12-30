import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Junglans Application Caught Error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-ink px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl sm:text-5xl leading-[1.06]">Something went wrong</h1>
            <p className="mt-5 text-lg text-body leading-relaxed">This page couldn’t load. Try again, or go back to the homepage.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">Try again</button>
              <button type="button" onClick={this.handleReload} className="btn btn-secondary">Go to the homepage</button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
