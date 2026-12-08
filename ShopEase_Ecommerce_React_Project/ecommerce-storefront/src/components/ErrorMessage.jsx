export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error-box" role="alert">
      <h2>Something went wrong</h2>
      <p>{message}</p>
      {onRetry && <button className="button primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}
