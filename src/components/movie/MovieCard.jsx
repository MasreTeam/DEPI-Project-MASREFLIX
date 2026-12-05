import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import MoviePoster from './MoviePoster';
import { useTierList } from '../../context/TierListContext';
import { useWatchlist } from '../../context/WatchlistContext';
import { releaseYear } from '../../utils/format';

/** The only poster card in the app. The card opens details; the save button never navigates. */
export default function MovieCard({ movie, className = '', showTierAction = false}) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const { hasMovie: inTierList, addCandidate } = useTierList();
  const saved = isInWatchlist(movie.id);
  const ranked = inTierList(movie.id);
  const year = releaseYear(movie.releaseDate);
  const genre = movie.tags?.[0] ?? movie.genres?.[0] ?? null;
  const meta = [year, genre].filter(Boolean).join(' • ');

  return (
    <article className={`group relative ${className}`}>
      <Link to={`/movie/${movie.id}`} className="block rounded-lg">
        <MoviePoster src={movie.posterPath} title={movie.title} className="transition-transform duration-300 group-hover:scale-[1.02]" />
        {/* {badge && (
          <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-on-primary">
            {badge}
          </span>
        )} */}
        <h3 title={movie.title} className="mt-3 truncate text-sm font-semibold">{movie.title}</h3>
        <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
          <p className="truncate">{meta}</p>
          {movie.rating != null && (
            <span className="inline-flex shrink-0 items-center gap-1">
              <Icon name="star" className="h-3 w-3 fill-current text-primary" />
              {movie.rating.toFixed(1)}
            </span>
          )}
        </div>
      </Link>
      <button
        type="button"
        onClick={() => toggleWatchlist(movie)}
        aria-label={saved ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
        className={`absolute right-2 top-2 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all hover:scale-105 ${
          saved ? 'bg-primary text-on-primary hover:bg-primary-hover' : 'bg-black/60 text-white hover:bg-black/80'
        }`}
      >
        <Icon name="heart" className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
      </button>
      {showTierAction && (
        <button
          type="button"
          disabled={ranked}
          onClick={() => addCandidate(movie)}
          aria-label={ranked ? `${movie.title} is in your Tier List` : `Add ${movie.title} to Tier List`}
          className={`absolute left-2 top-2 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors ${
            ranked ? 'bg-primary text-on-primary' : 'bg-black/60 text-white hover:bg-black/80'
          }`}
        >
          <Icon name={ranked ? 'check' : 'plus'} className="h-4 w-4" />
        </button>
      )}
    </article>
  );
}
