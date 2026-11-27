import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import PageContainer from '../../components/layout/PageContainer';
import MovieDetailsView from '../../components/movie/MovieDetailsView';
import Button from '../../components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import useAsyncData from '../../hooks/useAsyncData';
import { movieService } from '../../services/movieService';

function DetailsSkeleton() {
  return (
    <PageContainer className="py-12">
      <p role="status" className="sr-only">Loading movie details…</p>
      <div aria-hidden="true" className="flex flex-col gap-8 md:flex-row md:gap-12">
        <Skeleton className="aspect-[2/3] w-44 shrink-0 sm:w-56 md:w-64" />
        <div className="flex-1 space-y-4">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-24 w-full max-w-2xl" />
        </div>
      </div>
    </PageContainer>
  );
}

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, data, error, reload } = useAsyncData(() => movieService.getMovieDetails(id), [id]);

  // Go back in history when the visitor came from inside the app; otherwise land on Discover.
  const goBack = () => (location.key !== 'default' ? navigate(-1) : navigate('/discover'));

  if (status === 'loading') return <DetailsSkeleton />;
  if (status === 'error') {
    return (
      <PageContainer className="py-12">
        {error?.name === 'MovieNotFoundError' ? (
          <EmptyState
            title="We couldn’t find that movie"
            message="The link may be wrong, or the movie is no longer available."
            action={<Button as={Link} to="/discover">Discover movies</Button>}
          />
        ) : (
          <ErrorState title="Could not load this movie" message="Check your connection and try again." onRetry={reload} />
        )}
      </PageContainer>
    );
  }
  return <MovieDetailsView movie={data} onBack={goBack} />;
}
