import { Component } from 'react';

// Without this, any crash while drawing a page leaves a blank screen. Now the person sees what went wrong and can retry.
export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('Page crashed:', error, info?.componentStack); }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const text = String(error?.message || error);
    return (
      <div className="crash" role="alert">
        <h2>This page could not be shown</h2>
        <p>Reload to try again. If it keeps happening, send this message to the person who runs the site.</p>
        <pre>{text.slice(0, 400)}{error?.stack ? '\n' + String(error.stack).split('\n').slice(1, 4).join('\n').slice(0, 500) : ''}</pre>
        <div className="crash-row">
          <button className="btn" onClick={() => window.location.reload()}>Reload</button>
          <a className="btn ghost" href="/app">Go to the app</a>
        </div>
      </div>
    );
  }
}
