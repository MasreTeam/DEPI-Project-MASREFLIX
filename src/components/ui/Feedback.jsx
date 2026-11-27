import Button from './Button';

export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-md bg-raised ${className}`} />;
}

export function LoadingState({ label = 'Loading…' }) {
  return <p role="status" className="py-12 text-center text-sm text-muted">{label}</p>;
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-surface/40 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      {message && <p className="mx-auto mt-2 max-w-md text-sm text-muted">{message}</p>}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Could not load this content', message, onRetry }) {
  return (
    <div role="alert" className="rounded-xl border border-danger/40 bg-danger/5 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-danger">{title}</h2>
      {message && <p className="mx-auto mt-2 max-w-md text-sm text-muted">{message}</p>}
      {onRetry && <div className="mt-6 flex justify-center"><Button variant="secondary" onClick={onRetry}>Try again</Button></div>}
    </div>
  );
}
