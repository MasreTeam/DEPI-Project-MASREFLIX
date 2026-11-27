import { deriveTags } from './tags';

/**
 * @typedef {Object} MovieSummary
 * @property {number|string} id
 * @property {string} title
 * @property {string|null} posterPath   Ready-to-use image URL (not a raw TMDB path)
 * @property {string|null} backdropPath Ready-to-use image URL
 * @property {string|null} overview
 * @property {string|null} releaseDate  ISO date string
 * @property {number|null} rating       0-10, one decimal; null when there are no votes
 * @property {number[]} genreIds
 * @property {string[]} genres          Names. Empty on list results, filled on details
 * @property {number|null} runtime      Minutes, details only
 * @property {string[]} tags            Discover tag labels
 * @property {string|null} trailerUrl   Official YouTube embed URL, or null
 */

const IMAGE_BASE = 'https://image.tmdb.org/t/p/';
export const tmdbImage = (path, size) => (path ? `${IMAGE_BASE}${size}${path}` : null);
const round1 = (n) => Math.round(n * 10) / 10;

/** The only place raw TMDB movie objects are read. */
export function normalizeMovie(raw) {
  const genreIds = raw.genre_ids ?? raw.genres?.map((g) => g.id) ?? [];
  return {
    id: raw.id,
    title: raw.title || raw.original_title || 'Untitled',
    posterPath: tmdbImage(raw.poster_path, 'w500'),
    backdropPath: tmdbImage(raw.backdrop_path, 'w1280'),
    overview: raw.overview?.trim() || null,
    releaseDate: raw.release_date || null,
    rating: raw.vote_count > 0 && typeof raw.vote_average === 'number' ? round1(raw.vote_average) : null,
    genreIds,
    genres: raw.genres?.map((g) => g.name) ?? [],
    runtime: raw.runtime || null,
    tags: deriveTags(genreIds),
    trailerUrl: null,
  };
}

/** Collection search result (TMDB franchises such as a trilogy). */
export function normalizeCollection(raw) {
  return {
    id: raw.id,
    kind: 'collection',
    title: raw.name || 'Untitled collection',
    posterPath: tmdbImage(raw.poster_path, 'w500'),
    backdropPath: tmdbImage(raw.backdrop_path, 'w1280'),
    overview: raw.overview?.trim() || null,
    firstMovieId: null,
  };
}

/** Official YouTube trailers only, as { id, name, url (embed) }. Never links to full-movie streams. */
export const officialTrailers = (videos = []) =>
  videos
    .filter((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official && v.key)
    .map((v) => ({ id: v.id, name: v.name, url: `https://www.youtube-nocookie.com/embed/${v.key}` }));
