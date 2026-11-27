import { Link } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <PageContainer className="py-16 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Error 404</p>
        <h1 className="mt-2 font-display text-6xl uppercase leading-none tracking-display sm:text-7xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          The page you’re looking for doesn’t exist or has moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button as={Link} to="/">Back to home</Button>
          <Button as={Link} to="/discover" variant="secondary">Discover movies</Button>
        </div>
      </div>
    </PageContainer>
  );
}
