/** Minimal movie data stored locally, so a saved movie still renders if it can't be reloaded. */
export const toSnapshot = (movie) => ({
  id: movie.id,
  title: movie.title,
  posterPath: movie.posterPath ?? null,
  releaseDate: movie.releaseDate ?? null,
  rating: movie.rating ?? null,
  genreIds: movie.genreIds ?? [],
  genres: movie.genres ?? [],
  tags: movie.tags ?? [],
});

const sameId = (a, b) => String(a) === String(b);
export const hasMovie = (list, id) => list.some((m) => sameId(m.id, id));
export const removeMovie = (list, id) => list.filter((m) => !sameId(m.id, id));
/** Adds to the front, or removes if already saved. Never creates duplicates. */
export const toggleMovie = (list, movie) => (hasMovie(list, movie.id) ? removeMovie(list, movie.id) : [toSnapshot(movie), ...list]);

/** True only for a clean array of unique, well-formed snapshots; anything else resets to empty. */
export const isValidWatchlist = (value) =>
  Array.isArray(value) &&
  value.every((m) => m && m.id != null && typeof m.title === 'string') &&
  new Set(value.map((m) => String(m.id))).size === value.length;

/** Title search + tag filter + sort. 'recent' keeps stored order (newest saved first); 'title' sorts A-Z. */
export function filterWatchlist(items, { query = '', tag = '', sort = 'recent' } = {}) {
  const q = query.trim().toLowerCase();
  const matches = items.filter((m) => (!q || m.title.toLowerCase().includes(q)) && (!tag || (m.tags ?? []).includes(tag)));
  return sort === 'title' ? [...matches].sort((a, b) => a.title.localeCompare(b.title)) : matches;
}
