import './ErrorBanner.css'

function ErrorBanner({ error, onClearError }) {
  return (
    <div className="error-banner" role="alert">
      <span>{error}</span>
      <button type="button" onClick={onClearError}>
        Dismiss
      </button>
    </div>
  )
}

export default ErrorBanner