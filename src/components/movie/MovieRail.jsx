import SectionHeading from '../layout/SectionHeading';
import { EmptyState, ErrorState } from '../ui/Feedback';
import HorizontalMovieCarousel from './HorizontalMovieCarousel';
import MovieCard from './MovieCard';
import PosterSkeleton from './PosterSkeleton';

const CARD_WIDTH = 'w-36 sm:w-44 lg:w-48';

/** Titled carousel with its own loading skeletons, empty state and error/retry. */
export default function MovieRail({ title, status, movies = [], onRetry, emptyMessage = 'No movies to show right now.', bleed = false }) {
  let body;
  if (status === 'error') {
    body = <ErrorState message={`${title} could not be loaded. Check your connection and try again.`} onRetry={onRetry} />;
  } else if (status === 'loading') {
    body = (
      <HorizontalMovieCarousel label={title} bleed={bleed}>
        {Array.from({ length: 8 }, (_, i) => <PosterSkeleton key={i} className={CARD_WIDTH} />)}
      </HorizontalMovieCarousel>
    );
  } else if (movies.length === 0) {
    body = <EmptyState title="Nothing here yet" message={emptyMessage} />;
  } else {
    body = (
      <HorizontalMovieCarousel label={title} bleed={bleed}>
        {movies.map((m) => <MovieCard key={m.id} movie={m} className={CARD_WIDTH} />)}
      </HorizontalMovieCarousel>
    );
  }
  return (
    <section>
      <SectionHeading title={title} />
      {body}
    </section>
  );
}
