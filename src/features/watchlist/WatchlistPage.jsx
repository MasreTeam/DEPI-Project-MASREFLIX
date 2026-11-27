import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageContainer from '../../components/layout/PageContainer';
import MovieCard from '../../components/movie/MovieCard';
import Button from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/Feedback';
import Icon from '../../components/ui/Icon';
import SearchInput from '../../components/ui/SearchInput';
import Select from '../../components/ui/Select';
import { useWatchlist } from '../../context/WatchlistContext';
import { TAGS } from '../../utils/tags';
import { filterWatchlist } from '../../utils/watchlist';

const GRID = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

export default function WatchlistPage() {
  const { items } = useWatchlist();
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('');
  const [sort, setSort] = useState('recent');

  const visible = useMemo(() => filterWatchlist(items, { query, tag, sort }), [items, query, tag, sort]);
  const filtering = Boolean(query.trim() || tag);
  const noun = items.length === 1 ? 'movie' : 'movies';

  return (
    <PageContainer className="py-10 lg:py-14">
      <h1 className="font-display text-4xl uppercase leading-none tracking-display sm:text-5xl">My Watchlist</h1>
      <p role="status" className="mt-2 text-sm text-muted">
        {items.length} saved {noun}
        {filtering && visible.length !== items.length ? `, showing ${visible.length}` : ''}
      </p>

      {items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Your watchlist is empty"
            message="Tap the heart on any movie to save it here."
            action={<Button as={Link} to="/discover">Discover more movies</Button>}
          />
        </div>
      ) : (
        <>
          <div className="mt-8 rounded-xl border border-line bg-surface p-4">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem_11rem]">
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Search</span>
                <SearchInput label="Search your watchlist by title" placeholder="Search your watchlist" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Genre</span>
                <Select label="Filter by tag" value={tag} onChange={(e) => setTag(e.target.value)}>
                  <option value="">All genres</option>
                  {TAGS.map((t) => <option key={t.label} value={t.label}>{t.label}</option>)}
                </Select>
              </div>
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Sort by</span>
                <Select label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="recent">Recently added</option>
                  <option value="title">Title A–Z</option>
                </Select>
              </div>
            </div>
          </div>

          <div className="mt-8">
            {visible.length === 0 ? (
              <EmptyState
                title="No saved movies match"
                message="Try a different title or genre."
                action={<Button variant="secondary" onClick={() => { setQuery(''); setTag(''); }}>Clear filters</Button>}
              />
            ) : (
              <ul className={GRID}>
                {visible.map((movie) => <li key={movie.id}><MovieCard movie={movie} /></li>)}
                <li>
                  <Link to="/discover" className="flex aspect-[2/3] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-primary/50 p-4 text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:border-primary hover:bg-primary/5">
                    <Icon name="plus" className="h-6 w-6" />
                    Discover more movies
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </>
      )}
    </PageContainer>
  );
}
