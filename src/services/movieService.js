import { hasTmdbKey, tmdb } from './tmdbClient';
import { dataSourceStore } from './dataSourceStore';
import { DEMO_COLLECTIONS, DEMO_MOVIES } from '../data/demoMovies';
import { normalizeCollection, normalizeMovie, officialTrailers } from '../utils/normalizeMovie';
import { GENRE_IDS, TAGS } from '../utils/tags';

// The UI depends only on this service. List methods return
// { results, page, totalPages, totalResults, source: 'tmdb' | 'demo' }.
// A single response is never a mix of TMDB and demo data.

const PAGE_SIZE = 20;
const MAX_TMDB_PAGES = 500;

export class MovieNotFoundError extends Error {
  constructor(id) {
    super(`Movie ${id} was not found`);
    this.name = 'MovieNotFoundError';
  }
}

const demoPage = (items, page = 1) => ({
  results: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  page,
  totalPages: Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
  totalResults: items.length,
  source: 'demo',
});
const tmdbPage = (data, normalize = normalizeMovie) => ({
  results: data.results.map(normalize),
  page: data.page,
  totalPages: Math.min(data.total_pages || 1, MAX_TMDB_PAGES),
  totalResults: data.total_results || 0,
  source: 'tmdb',
});
const emptyPage = (page, source) => ({ results: [], page, totalPages: 1, totalResults: 0, source });

const clean = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, '').trim();
const titleMatches = (title, query) => !query || clean(title).includes(clean(query));
const hasImage = (m) => Boolean(m.backdropPath || m.posterPath);

/** Use TMDB when a key exists; on any failure fall back to demo data and flag it in the data-source store. */
async function withFallback(live, demo) {
  if (!hasTmdbKey) return demo();
  try {
    return await live();
  } catch (error) {
    dataSourceStore.markDemo(`TMDB request failed (${error.message}), showing demo data`);
    return demo();
  }
}

let genresPromise = null;

export const movieService = {
  /** filters: { tags?: string[] } with OR logic. Unsupported tags are reported in `unsupportedTags`, never sent to TMDB. */
  async searchMovies(query = '', filters = {}, page = 1) {
    const q = query.trim();
    const selected = filters.tags ?? [];
    const genreIds = TAGS.filter((t) => selected.includes(t.label) && t.genreId).map((t) => t.genreId);
    const unsupportedTags = selected.filter((label) => !TAGS.find((t) => t.label === label)?.genreId);

    return withFallback(
      async () => {
        if (selected.length && !genreIds.length) return { ...emptyPage(page, 'tmdb'), unsupportedTags };
        const { data } = q
          ? await tmdb.get('/search/movie', { params: { query: q, page, include_adult: false } })
          : await tmdb.get('/discover/movie', {
              params: { page, sort_by: 'popularity.desc', include_adult: false, 'vote_count.gte': 50, with_genres: genreIds.join('|') || undefined },
            });
        const result = tmdbPage(data);
        if (q && genreIds.length) {
          // TMDB search has no genre filter, so only this page is filtered; counts are flagged as partial.
          result.results = result.results.filter((m) => m.genreIds.some((id) => genreIds.includes(id)));
          return { ...result, totalResults: result.results.length, totalPages: 1, partial: true, unsupportedTags };
        }
        return { ...result, unsupportedTags };
      },
      () => {
        const items = DEMO_MOVIES.filter((m) => titleMatches(m.title, q) && (!selected.length || m.tags.some((t) => selected.includes(t))));
        return { ...demoPage(items, page), unsupportedTags: [] };
      },
    );
  },

  async searchCollections(query = '', page = 1) {
    const q = query.trim();
    return withFallback(
      async () => {
        if (!q) return emptyPage(page, 'tmdb');
        const { data } = await tmdb.get('/search/collection', { params: { query: q, page } });
        return tmdbPage(data, normalizeCollection);
      },
      () => demoPage(DEMO_COLLECTIONS.filter((c) => titleMatches(c.title, q)), page),
    );
  },

  getTrendingMovies: () =>
    withFallback(
      async () => tmdbPage((await tmdb.get('/trending/movie/week')).data),
      () => demoPage(DEMO_MOVIES.slice(0, 12)),
    ),

  getPopularMovies: () =>
    withFallback(
      async () => tmdbPage((await tmdb.get('/movie/popular')).data),
      () => demoPage([...DEMO_MOVIES].reverse()),
    ),

  getTopRatedMovies: () =>
    withFallback(
      async () => tmdbPage((await tmdb.get('/movie/top_rated')).data),
      () => demoPage([...DEMO_MOVIES].sort((a, b) => b.rating - a.rating)),
    ),

  /** Throws MovieNotFoundError for unknown ids; any other failure rethrows so the page can show a retry. */
  async getMovieDetails(id) {
    const movieId = String(id);
    if (hasTmdbKey && !movieId.startsWith('demo-') && !/^\d+$/.test(movieId)) throw new MovieNotFoundError(movieId);
    if (!hasTmdbKey || movieId.startsWith('demo-')) {
      const movie = DEMO_MOVIES.find((m) => m.id === movieId);
      if (!movie) throw new MovieNotFoundError(movieId);
      return { ...movie, source: 'demo' };
    }
    try {
      const { data } = await tmdb.get(`/movie/${encodeURIComponent(movieId)}`, { params: { append_to_response: 'videos' } });
      const trailer = officialTrailers(data.videos?.results)[0];
      return { ...normalizeMovie(data), trailerUrl: trailer?.url ?? null, source: 'tmdb' };
    } catch (error) {
      if (error.response?.status === 404) throw new MovieNotFoundError(movieId);
      throw error;
    }
  },

  /** Official trailers only: [{ id, name, url }]. Demo data has none. */
  async getMovieVideos(id) {
    if (!hasTmdbKey || String(id).startsWith('demo-')) return [];
    try {
      const { data } = await tmdb.get(`/movie/${encodeURIComponent(id)}/videos`);
      return officialTrailers(data.results);
    } catch {
      return [];
    }
  },

  /** Earliest movie in a collection; demo collections already know it, live ones are looked up on click. */
  async getCollectionFirstMovieId(collection) {
    if (collection.firstMovieId) return collection.firstMovieId;
    if (!hasTmdbKey) return null;
    const { data } = await tmdb.get(`/collection/${encodeURIComponent(collection.id)}`);
    const parts = [...(data.parts ?? [])].sort((a, b) => (a.release_date || '9999').localeCompare(b.release_date || '9999'));
    return parts[0]?.id ?? null;
  },

  /** [{ id, name }] */
  getMovieGenres: () =>
    withFallback(
      async () => {
        genresPromise ??= tmdb.get('/genre/movie/list').then((r) => r.data.genres);
        try {
          return await genresPromise;
        } catch (error) {
          genresPromise = null;
          throw error;
        }
      },
      () => Object.entries(GENRE_IDS).map(([name, id]) => ({ id, name })),
    ),

  /** Random movie that has an image, skipping `excludeIds`. Returns null when nothing qualifies. */
  async getGameCandidate(excludeIds = []) {
    const { results } = await movieService.getPopularMovies();
    const withImages = results.filter(hasImage);
    const pool = withImages.filter((m) => !excludeIds.includes(m.id));
    const list = pool.length ? pool : withImages;
    return list[Math.floor(Math.random() * list.length)] ?? null;
  },
};
