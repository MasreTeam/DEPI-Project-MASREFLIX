import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageContainer from '../../components/layout/PageContainer';
import CollectionCard from '../../components/movie/CollectionCard';
import MovieCard from '../../components/movie/MovieCard';
import PosterSkeleton from '../../components/movie/PosterSkeleton';
import Button from '../../components/ui/Button';
import { EmptyState, ErrorState } from '../../components/ui/Feedback';
import Icon from '../../components/ui/Icon';
import SearchInput from '../../components/ui/SearchInput';
import useAsyncData from '../../hooks/useAsyncData';
import useDebouncedValue from '../../hooks/useDebouncedValue';
import { movieService } from '../../services/movieService';
import { TAGS } from '../../utils/tags';
import TagFilters from './TagFilters';

const VALID_TAGS = TAGS.map((t) => t.label);
const TYPES = [{ id: 'movies', label: 'Movies' }, { id: 'collections', label: 'Collections' }];
const GRID = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

export default function DiscoverPage() {
  // The URL is the source of truth: ?q=dark&type=collections&tags=Drama,Sci-Fi&page=2
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const type = params.get('type') === 'collections' ? 'collections' : 'movies';
  const page = Math.max(1, parseInt(params.get('page'), 10) || 1);
  const selected = useMemo(
    () => [...new Set((params.get('tags') ?? '').split(',').filter((l) => VALID_TAGS.includes(l)))],
    [params],
  );
  const tagsKey = selected.join(',');
  const fromTier = params.get('from') === 'tier-list'; // set by the Tier List's Discover links
  const typeLabel = type === 'movies' ? 'Movies' : 'Collections';

  const update = (changes, { replace = true } = {}) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(changes).forEach(([key, value]) => {
        if (value == null || value === '' || (Array.isArray(value) && !value.length)) next.delete(key);
        else next.set(key, Array.isArray(value) ? value.join(',') : String(value));
      });
      return next;
    }, { replace });

  // Typing is debounced into the URL; Enter commits immediately; back/forward re-syncs the field.
  const [input, setInput] = useState(urlQuery);
  const debounced = useDebouncedValue(input, 300).trim();
  useEffect(() => {
    if (debounced !== urlQuery) update({ q: debounced, page: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);
  useEffect(() => {
    if (urlQuery !== debounced) setInput(urlQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery]);

  const { status, data, reload } = useAsyncData(
    () => (type === 'collections' ? movieService.searchCollections(urlQuery, page) : movieService.searchMovies(urlQuery, { tags: selected }, page)),
    [urlQuery, type, tagsKey, page],
  );

  const [filtersOpen, setFiltersOpen] = useState(false);
  const firstPage = useRef(true);
  useEffect(() => {
    if (firstPage.current) { firstPage.current = false; return; }
    window.scrollTo({ top: 0 });
  }, [page]);

  useEffect(() => {
  document.getElementById('discover-search')?.focus();
}, []);

  const toggleTag = (label) => update({ tags: selected.includes(label) ? selected.filter((l) => l !== label) : [...selected, label], page: null });
  const resetFilters = () => update({ tags: null, page: null }); // keeps the title query
  const clearSearch = () => { setInput(''); update({ q: null, page: null }); };
  const resetAll = () => { setInput(''); update({ q: null, tags: null, page: null }); };
  const goToPage = (n) => update({ page: n > 1 ? n : null }, { replace: false });

  const total = data?.totalResults ?? 0;
  let countText = `Results in ${typeLabel}`;
  if (status === 'loading') countText = `Searching ${typeLabel}…`;
  if (status === 'success') countText = data.partial ? `${total} matching on this page` : `${total.toLocaleString()} ${total === 1 ? 'Result' : 'Results'} in ${typeLabel}`;

  const unsupported = data?.unsupportedTags ?? [];
  const plural = unsupported.length > 1;

  let body;
  if (status === 'loading') {
    body = <div className={GRID}>{Array.from({ length: 10 }, (_, i) => <PosterSkeleton key={i} />)}</div>;
  } else if (status === 'error') {
    body = <ErrorState title="Could not load results" message="Check your connection and try again." onRetry={reload} />;
  } else if (data.results.length === 0) {
    const needsQuery = type === 'collections' && data.source === 'tmdb' && !urlQuery;
    body = (
      <EmptyState
        title={needsQuery ? 'Search for a collection' : `No ${typeLabel.toLowerCase()} found`}
        message={needsQuery ? 'Type a franchise name above, for example a trilogy or series.' : `Try a different title${selected.length ? ' or fewer tags' : ''}.`}
        action={(selected.length > 0 || urlQuery) && (
          <div className="flex flex-wrap justify-center gap-3">
            {selected.length > 0 && <Button variant="secondary" onClick={resetFilters}>Reset Filters</Button>}
            {urlQuery && <Button variant="secondary" onClick={clearSearch}>Clear search</Button>}
          </div>
        )}
      />
    );
  } else {
    body = (
      <div className={GRID}>
        {data.results.map((item) => (type === 'collections' ? <CollectionCard key={item.id} collection={item} />
         : <MovieCard key={item.id} movie={item}  showTierAction={fromTier} />))}
      </div>
    );
  }

  return (
    <PageContainer className="py-10 lg:py-14">
      <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        <div>
          <Button variant="secondary" className="mb-4 w-full lg:hidden" aria-expanded={filtersOpen} aria-controls="filters-panel" onClick={() => setFiltersOpen((o) => !o)}>
            Filters{selected.length > 0 ? ` (${selected.length})` : ''}
          </Button>
          <div id="filters-panel" className={`${filtersOpen ? 'block' : 'hidden'} mb-8 lg:sticky lg:top-28 lg:mb-0 lg:block`}>
            <TagFilters selected={selected} onToggle={toggleTag} onReset={resetFilters} disabled={type === 'collections'} />
          </div>
        </div>

        <section aria-label="Search results" className="min-w-0">
          {fromTier && (
            <Link to="/tier-list" className="mb-4 inline-flex items-center gap-1 rounded text-sm font-semibold text-primary hover:underline">
              <Icon name="chevronLeft" className="h-4 w-4" />
              Back to Tier List
            </Link>
          )}
          <header>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Explore the Archive</p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none tracking-display sm:text-5xl">{countText}</h1>
            {urlQuery && <p className="mt-2 text-sm text-muted">Matching “{urlQuery}”</p>}
            {(selected.length > 0 || urlQuery) && (
              <button type="button" onClick={resetAll} className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary hover:underline">
                Reset filters
              </button>
            )}
          </header>
          <p role="status" className="sr-only">{status === 'success' ? countText : ''}</p>

          <div className="mt-6">
            <form role="search" onSubmit={(e) => { e.preventDefault(); update({ q: input.trim(), page: null }); }}>
              <SearchInput id="discover-search" label={`Search ${typeLabel.toLowerCase()} by title`} placeholder={`Search ${typeLabel.toLowerCase()} by title`} value={input} onChange={(e) => setInput(e.target.value)} />
            </form>
            <div role="group" aria-label="Content type" className="mt-5 flex items-center gap-8 border-b border-line/60 pb-3">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={type === t.id}
                  onClick={() => type !== t.id && update({ type: t.id === 'movies' ? null : t.id, page: null }, { replace: false })}
                  className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${type === t.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm transition-colors ${type === t.id ? 'bg-primary' : 'border border-line'}`} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {selected.length > 0 && type === 'movies' && (
            <ul aria-label="Active filters" className="mt-4 flex flex-wrap items-center gap-2">
              {selected.map((label) => (
                <li key={label}>
                  <button type="button" onClick={() => toggleTag(label)} aria-label={`Remove ${label} filter`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium transition-colors hover:border-primary hover:text-primary">
                    {label}
                    <Icon name="close" className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {type === 'movies' && unsupported.length > 0 && (
            <p role="note" className="mt-4 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-muted">
              {unsupported.join(' and ')} {plural ? 'aren’t' : 'isn’t'} available with live TMDB data, so {plural ? 'those filters were' : 'that filter was'} not applied.
            </p>
          )}
          {data?.partial && (
            <p role="note" className="mt-4 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-muted">
              TMDB can’t filter title searches by tag, so tags only narrow the results on this page.
            </p>
          )}

          <div className="mt-8">{body}</div>

          {status === 'success' && data.totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-4">
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => goToPage(page - 1)}>Previous</Button>
              <span className="text-xs uppercase tracking-[0.14em] text-muted">Page {data.page} of {data.totalPages}</span>
              <Button variant="secondary" size="sm" disabled={page >= data.totalPages} onClick={() => goToPage(page + 1)}>Next</Button>
            </nav>
          )}
        </section>
      </div>
    </PageContainer>
  );
}
