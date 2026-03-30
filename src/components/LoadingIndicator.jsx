import './LoadingIndicator.css'

function LoadingIndicator() {
  return (
    <div className="loading-row">
      <span className="spinner" aria-hidden="true" />
      <span>Thinking...</span>
    </div>
  )
}

export default LoadingIndicator