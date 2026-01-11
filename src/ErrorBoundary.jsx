import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // Log to console; replace with reporting service if desired
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h2>Something went wrong.</h2>
          <p>Try reloading the page or contact support if the problem persists.</p>
          <details style={{ whiteSpace: 'pre-wrap', marginTop: 12 }}>
            {this.state.error && this.state.error.toString()}
          </details>
          <div style={{ marginTop: 16 }}>
            <button onClick={() => window.location.reload()} style={{ padding: '8px 12px' }}>Reload</button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
