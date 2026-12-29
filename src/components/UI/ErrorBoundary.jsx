import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
            background: 'var(--color-bg-primary)',
            color: 'var(--color-ink-primary)',
            textAlign: 'center',
          }}
        >
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '0.75rem' }}>
              Display Fallback
            </h1>
            <p style={{ color: 'var(--color-ink-secondary)', maxWidth: '34rem' }}>
              {this.state.errorMessage}
            </p>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
