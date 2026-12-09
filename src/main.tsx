import {Component, ErrorInfo, ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  error: Error | null;
}

class ErrorBoundary extends Component<{children: ReactNode}, ErrorBoundaryState> {
  state: ErrorBoundaryState = {error: null};

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {error};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App render error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            maxWidth: 560,
            margin: '48px auto',
            padding: 24,
            background: 'var(--surface, #FBF8F1)',
            color: 'var(--ink, #232323)',
            border: '2px solid var(--edge, #232323)',
            borderRadius: 14,
            boxShadow: '4px 4px 0 var(--shadow, #232323)',
          }}
        >
          <h2 style={{margin: '0 0 8px', fontSize: 18, fontWeight: 700}}>
            Something went wrong while rendering
          </h2>
          <p style={{margin: 0, fontSize: 14, opacity: 0.85}}>
            {this.state.error.message}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
