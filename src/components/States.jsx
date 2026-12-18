// Loading, error and empty states used on every page.

export function Loading() {
  return (
    <div className="state">
      <div className="spinner" />
      <p>Loading…</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state">
      <h3>Something went wrong</h3>
      <p>{message}. Is the API running? (npm run api)</p>
      {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}
