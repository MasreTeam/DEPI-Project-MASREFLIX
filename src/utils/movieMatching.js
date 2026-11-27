/** Lowercase, strip accents, "&" -> "and", drop apostrophes, other punctuation -> space, drop a leading article. */
export const normalizeTitle = (title) =>
  String(title ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/&/g, ' and ')
    .replace(/['’`]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(the|a|an) /, '');

const squash = (s) => s.replace(/\s/g, '');

/**
 * Exact match after normalization (so "spiderman" equals "Spider-Man", "the matrix" equals "The Matrix").
 * Partial titles never match: "Spider-Man" is not "Spider-Man: No Way Home".
 */
export function isCorrectGuess(guess, title) {
  const g = squash(normalizeTitle(guess));
  return g.length > 0 && g === squash(normalizeTitle(title));
}

/** One deterministic clue that never contains the title: genre, else release decade, else first letter. */
export function buildHint(movie) {
  const genre = movie.genres?.[0];
  if (genre) return `Genre: ${genre}`;
  const year = Number(String(movie.releaseDate ?? '').slice(0, 4));
  if (year) return `Released in the ${Math.floor(year / 10) * 10}s`;
  const letter = movie.title?.match(/[\p{L}\p{N}]/u)?.[0];
  return letter ? `The title starts with “${letter.toUpperCase()}”` : 'No hint is available for this movie.';
}
