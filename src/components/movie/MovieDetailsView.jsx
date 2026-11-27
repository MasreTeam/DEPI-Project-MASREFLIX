import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageContainer from '../layout/PageContainer';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import MoviePoster from './MoviePoster';
import TrailerModal from './TrailerModal';
import { useTierList } from '../../context/TierListContext';
import { useWatchlist } from '../../context/WatchlistContext';
import { formatRuntime, releaseYear } from '../../utils/format';

/** Full details for one movie. Missing fields are omitted; `onBack` is supplied by the page. */
export default function MovieDetailsView({ movie, onBack }) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const { hasMovie: inTierList, addCandidate } = useTierList();
  const [trailerOpen, setTrailerOpen] = useState(false);
  const saved = isInWatchlist(movie.id);
  const year = releaseYear(movie.releaseDate);
  const runtime = formatRuntime(movie.runtime);

  return (
    <section className="relative -mt-16 overflow-hidden">
      {movie.backdropPath && <img src={movie.backdropPath} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/30" />

      <PageContainer className="relative pb-16 pt-24 sm:pt-28">
        <Button variant="secondary" onClick={onBack} className="mb-8 px-3 py-2">
          <Icon name="chevronLeft" className="h-4 w-4" />
          Back
        </Button>

        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
          <div className="w-44 shrink-0 sm:w-56 md:w-64">
            <MoviePoster src={movie.posterPath} title={movie.title} className="shadow-lift" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Movie details</p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-[0.95] tracking-display sm:text-6xl">{movie.title}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-y-2 text-sm text-ink/85 [&>*+*]:ml-3 [&>*+*]:border-l [&>*+*]:border-line [&>*+*]:pl-3">
              {movie.rating != null && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Icon name="star" className="h-4 w-4 fill-current text-primary" />
                  {movie.rating.toFixed(1)}
                </span>
              )}
              {year && <span>{year}</span>}
              {runtime && <span>{runtime}</span>}
            </div>

            {movie.genres?.length > 0 && (
              <ul aria-label="Genres" className="mt-4 flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <li key={g} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink/85">{g}</li>
                ))}
              </ul>
            )}

            <h2 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Overview</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink/85">{movie.overview ?? 'No overview is available for this movie.'}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant={saved ? 'secondary' : 'primary'} onClick={() => toggleWatchlist(movie)}>
                <Icon name="heart" className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                {saved ? 'Remove from watchlist' : 'Add to watchlist'}
              </Button>
              {inTierList(movie.id) ? (
                <Button as={Link} to="/tier-list" variant="secondary">In your Tier List</Button>
              ) : (
                <Button variant="secondary" onClick={() => addCandidate(movie)}>Add to Tier List</Button>
              )}
              <Button variant="secondary" disabled={!movie.trailerUrl} onClick={() => setTrailerOpen(true)}>Watch trailer</Button>
              {!movie.trailerUrl && <span className="text-sm text-muted">Trailer unavailable</span>}
            </div>
          </div>
        </div>
      </PageContainer>

      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} title={movie.title} url={movie.trailerUrl} />
    </section>
  );
}
