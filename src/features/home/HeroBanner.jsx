import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageContainer from '../../components/layout/PageContainer';
import MoviePoster from '../../components/movie/MoviePoster';
import TrailerModal from '../../components/movie/TrailerModal';
import Button from '../../components/ui/Button';
import Icon from '../../components/ui/Icon';
import IconButton from '../../components/ui/IconButton';
import { movieService } from '../../services/movieService';
import { formatRuntime, releaseYear } from '../../utils/format';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Loads full details (runtime, genre names, official trailer) for the featured movie; cached per id. */
function useFeaturedDetails(movie) {
  const cache = useRef(new Map());
  const [state, setState] = useState({ id: null, data: null });

  useEffect(() => {
    const id = String(movie.id);
    if (cache.current.has(id)) {
      setState({ id, data: cache.current.get(id) });
      return undefined;
    }
    let active = true;
    movieService
      .getMovieDetails(id)
      .then((data) => { cache.current.set(id, data); if (active) setState({ id, data }); })
      .catch(() => active && setState({ id, data: null }));
    return () => { active = false; };
  }, [movie]);

  const ready = state.id === String(movie.id);
  return { data: ready ? state.data : null, loading: !ready };
}

function Overview({ text }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-5 max-w-xl text-sm leading-relaxed text-ink/80 sm:text-base">
      <p className={open ? '' : 'line-clamp-3'}>{text}</p>
      {text.length > 180 && (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-1 rounded font-semibold text-primary hover:underline">
          {open ? 'See less' : 'See more'}
        </button>
      )}
    </div>
  );
}

/** Featured movie hero with a full-bleed thumbnail rail. Missing metadata is simply omitted. */
export default function HeroBanner({ movies, index, onSelect }) {
  const movie = movies[index];
  const { data, loading } = useFeaturedDetails(movie);
  const shown = data ? { ...movie, ...data } : movie;
  const [trailerOpen, setTrailerOpen] = useState(false);
  const railRef = useRef(null);
  const thumbRefs = useRef([]);
  const mounted = useRef(false);

  // Keep the active thumbnail centered in its own rail (never scrolls the page).
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const rail = railRef.current;
    const thumb = thumbRefs.current[index];
    if (rail && thumb) {
      rail.scrollTo({ left: thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, [index]);

  const go = (step) => onSelect((index + step + movies.length) % movies.length);
  const trailerUrl = data?.trailerUrl ?? null;
  const year = releaseYear(shown.releaseDate);
  const runtime = formatRuntime(shown.runtime);
  const genres = shown.genres?.length ? shown.genres.join(', ') : null;
  const backdrop = shown.backdropPath ?? shown.posterPath;
  const meta = [year, runtime, genres].filter(Boolean);

  return (
    <section aria-label="Featured movie" className="relative -mt-16 overflow-hidden bg-surface lg:-mt-20">
      {backdrop && <img key={movie.id} src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/10" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-bg/40" />

      <div className="relative flex min-h-[600px] flex-col justify-end pb-6 pt-28 lg:min-h-[720px] lg:pt-32">
        <PageContainer className="mb-8">
          <h1 className="max-w-2xl font-display text-6xl uppercase leading-[0.9] tracking-display sm:text-7xl lg:text-8xl">{shown.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink/85">
            {shown.rating != null && (
              <span className="inline-flex items-center gap-1.5 rounded bg-primary px-2 py-0.5 text-xs font-bold text-on-primary">
                <Icon name="star" className="h-3.5 w-3.5 fill-current" />
                {shown.rating.toFixed(1)}
              </span>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 [&>*+*]:border-l [&>*+*]:border-line [&>*+*]:pl-3">
              {meta.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>

          {shown.overview && <Overview key={movie.id} text={shown.overview} />}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="secondary" size="lg" disabled={!trailerUrl} aria-busy={loading} onClick={() => setTrailerOpen(true)}>
              Watch trailer
            </Button>
            <Button as={Link} size="lg" to={`/movie/${movie.id}`}>
              <Icon name="play" className="h-4 w-4 fill-current" />
              Watch now
            </Button>
            {!loading && !trailerUrl && <span className="text-sm text-muted">Trailer unavailable</span>}
          </div>

          <div className="mt-6 flex gap-2">
            <IconButton label="Previous featured movie" onClick={() => go(-1)} className="h-9 w-9 rounded-md border border-line bg-bg/40 backdrop-blur"><Icon name="chevronLeft" className="h-4 w-4" /></IconButton>
            <IconButton label="Next featured movie" onClick={() => go(1)} className="h-9 w-9 rounded-md border border-line bg-bg/40 backdrop-blur"><Icon name="chevronRight" className="h-4 w-4" /></IconButton>
          </div>
        </PageContainer>

        <nav aria-label="Featured movies">
          <div ref={railRef} className="no-scrollbar overflow-x-auto">
            <ul className="flex w-max gap-3 px-4 pb-2 sm:px-6 lg:px-[max(2.5rem,calc((100vw_-_1440px)/2_+_2.5rem))]">
              {movies.map((m, i) => (
                <li key={m.id} className="shrink-0">
                  <button
                    type="button"
                    ref={(el) => { thumbRefs.current[i] = el; }}
                    onClick={() => onSelect(i)}
                    aria-label={`Feature ${m.title}`}
                    aria-current={i === index ? 'true' : undefined}
                    className={`block w-20 rounded-lg transition-all duration-300 sm:w-24 ${
                      i === index ? '-translate-y-1 scale-105 shadow-lift ring-1 ring-primary' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <MoviePoster src={m.posterPath} title={m.title} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} title={shown.title} url={trailerUrl} />
    </section>
  );
}
