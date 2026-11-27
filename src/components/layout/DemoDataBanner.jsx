import useDataSource from '../../hooks/useDataSource';

/** Development-only notice that results come from the demo dataset, not TMDB. */
export default function DemoDataBanner() {
  const { demo, reason } = useDataSource();
  if (!import.meta.env.DEV || !demo) return null;
  return (
    <div role="status" className="border-b border-primary/20 bg-primary/10 px-4 py-2 text-center text-xs text-ink/80">
      Demo data: {reason}. Add VITE_TMDB_API_KEY to .env to use TMDB.
    </div>
  );
}
