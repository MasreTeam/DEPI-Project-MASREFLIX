import { useState } from 'react';
import PageContainer from '../../components/layout/PageContainer';
import MovieRail from '../../components/movie/MovieRail';
import { Skeleton } from '../../components/ui/Feedback';
import useAsyncData from '../../hooks/useAsyncData';
import { movieService } from '../../services/movieService';
import SupportSection from '../support/SupportSection';
import HeroBanner from './HeroBanner';

const HERO_COUNT = 10;

export default function HomePage() {
  const trending = useAsyncData(movieService.getTrendingMovies);
  const favorites = useAsyncData(movieService.getTopRatedMovies);
  const [index, setIndex] = useState(0);

  const results = trending.data?.results ?? [];
  const withBackdrop = results.filter((m) => m.backdropPath);
  const heroMovies = (withBackdrop.length ? withBackdrop : results).slice(0, HERO_COUNT);

  return (
    <>
      {/* A failed trending request is reported once, in the Trending rail below. */}
      {trending.status === 'loading' && <Skeleton className="-mt-16 h-[600px] rounded-none lg:-mt-20 lg:h-[720px]" />}
      {trending.status === 'success' && heroMovies.length > 0 && (
        <HeroBanner movies={heroMovies} index={Math.min(index, heroMovies.length - 1)} onSelect={setIndex} />
      )}

      <PageContainer className="py-12 lg:py-16">
        <div className="space-y-14 lg:space-y-20">
          <MovieRail bleed title="Trending Movies" status={trending.status} movies={results} onRetry={trending.reload} />
          <MovieRail bleed title="All Time Favorites" status={favorites.status} movies={favorites.data?.results} onRetry={favorites.reload} />
        </div>
        <div className="pt-16 lg:pt-24"><SupportSection as="h2" /></div>
      </PageContainer>
    </>
  );
}
