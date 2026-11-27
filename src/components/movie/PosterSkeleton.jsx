import { Skeleton } from '../ui/Feedback';

/** Placeholder with the same footprint as MovieCard, so loading causes no layout shift. */
export default function PosterSkeleton({ className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <Skeleton className="aspect-[2/3] w-full" />
      <Skeleton className="mt-3 h-4 w-3/4" />
      <Skeleton className="mt-2 h-3 w-1/2" />
    </div>
  );
}
