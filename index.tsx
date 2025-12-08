import React, { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, HashRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './store';

interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false, error: null };
  public props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.props = props;
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
          <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-xl font-bold text-red-600 mb-4">Something went wrong.</h1>
            <p className="text-gray-600 mb-4">Please try refreshing the page.</p>
            <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto max-h-48 text-gray-800">
              {this.state.error?.message}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root') as HTMLElement);

// Smart Router Selection:
// 1. MemoryRouter: Used in the preview sandbox because accessing 'window.location' is blocked by security policies.
// 2. HashRouter: Used in production (Netlify/Vercel) so users can share links and use browser history.
const isPreviewEnv = window.location.hostname.includes('googleusercontent') || 
                     window.location.hostname.includes('scf') ||
                     window.location.hostname.includes('container');

const Router = isPreviewEnv ? MemoryRouter : HashRouter;

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <StoreProvider>
        <Router>
          <App />
        </Router>
      </StoreProvider>
    </ErrorBoundary>
  </React.StrictMode>
);