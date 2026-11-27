// Discover tags from the design. `genreId` is the TMDB genre id, or null when TMDB has no matching genre
// (Experimental, Nature). Those two only work on local demo metadata and are never sent to the API.
export const GENRE_IDS = {
  Action: 28, Adventure: 12, Animation: 16, Comedy: 35, Documentary: 99, Drama: 18,
  Fantasy: 14, Mystery: 9648, Romance: 10749, 'Science Fiction': 878, Thriller: 53,
};

export const TAGS = [
  { label: 'Drama', genreId: 18 },
  { label: 'Experimental', genreId: null },
  { label: 'Mystery', genreId: 9648 },
  { label: 'Nature', genreId: null },
  { label: 'Romance', genreId: 10749 },
  { label: 'Sci-Fi', genreId: 878 },
  { label: 'Thriller', genreId: 53 },
];

/** Tag labels for a movie: derived from genre ids, plus any local-only extras (demo data). */
export const deriveTags = (genreIds = [], extra = []) =>
  TAGS.filter((t) => extra.includes(t.label) || (t.genreId && genreIds.includes(t.genreId))).map((t) => t.label);
