import MoviePoster from '../movie/MoviePoster';
import { Skeleton } from '../ui/Feedback';
import useAsyncData from '../../hooks/useAsyncData';
import { movieService } from '../../services/movieService';

const COLS = { 3: 'grid-cols-3', 4: 'grid-cols-4' };

/** Decorative poster grid for the Support and Sign-up layouts. Hidden from assistive tech. */
export default function PosterCollage({ count = 8, columns = 4, className = '' }) {
  const { status, data } = useAsyncData(movieService.getPopularMovies);
  if (status === 'error') return null;
  const movies = (data?.results ?? []).filter((m) => m.posterPath).slice(0, count);
  return (
    <div aria-hidden="true" className={`grid gap-2 rounded-xl border border-line bg-surface p-2 ${COLS[columns] ?? COLS[4]} ${className}`}>
      {status === 'loading'
        ? Array.from({ length: count }, (_, i) => <Skeleton key={i} className="aspect-[2/3]" />)
        : movies.map((m) => <MoviePoster key={m.id} src={m.posterPath} title={m.title} />)}
    </div>
  );
}
