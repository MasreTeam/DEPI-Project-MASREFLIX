import { toSnapshot } from './watchlist';

// State: { candidates: Snapshot[], tiers: { S: Snapshot[], A: ..., D: ... } }
// A movie lives in exactly one place: the candidate pool or one tier.
export const TIER_IDS = ['S', 'A', 'B', 'C', 'D'];
export const emptyTierState = () => ({ candidates: [], tiers: { S: [], A: [], B: [], C: [], D: [] } });

const same = (a, b) => String(a) === String(b);
const everyMovie = (state) => [...state.candidates, ...TIER_IDS.flatMap((t) => state.tiers[t])];

/** 'pool', a tier id, or null when the movie isn't in the Tier List. */
export function locate(state, id) {
  if (state.candidates.some((m) => same(m.id, id))) return 'pool';
  return TIER_IDS.find((t) => state.tiers[t].some((m) => same(m.id, id))) ?? null;
}

function take(state, id) {
  const movie = everyMovie(state).find((m) => same(m.id, id));
  if (!movie) return { movie: null, rest: state };
  const without = (list) => list.filter((m) => !same(m.id, id));
  return {
    movie,
    rest: { candidates: without(state.candidates), tiers: Object.fromEntries(TIER_IDS.map((t) => [t, without(state.tiers[t])])) },
  };
}

/** Adds to the pool. A movie already anywhere in the Tier List is ignored (no duplicates). */
export function addCandidate(state, movie) {
  if (locate(state, movie.id)) return state;
  return { ...state, candidates: [...state.candidates, toSnapshot(movie)] };
}

/** Moves a movie (from the pool or another tier) to the end of `tier`; it leaves its previous place. */
export function moveToTier(state, id, tier) {
  if (!TIER_IDS.includes(tier) || locate(state, id) === tier) return state;
  const { movie, rest } = take(state, id);
  if (!movie) return state;
  return { ...rest, tiers: { ...rest.tiers, [tier]: [...rest.tiers[tier], movie] } };
}

/** Un-ranks a movie, returning it to the pool. */
export function removeFromTier(state, id) {
  const where = locate(state, id);
  if (!where || where === 'pool') return state;
  const { movie, rest } = take(state, id);
  return { ...rest, candidates: [...rest.candidates, movie] };
}

/** Removes a movie from the Tier List entirely. */
export const removeMovie = (state, id) => take(state, id).rest;

/** True only for a well-formed state with unique ids; anything else resets to empty. */
export function isValidTierState(v) {
  if (!v || !Array.isArray(v.candidates) || !v.tiers || typeof v.tiers !== 'object') return false;
  if (!TIER_IDS.every((t) => Array.isArray(v.tiers[t]))) return false;
  const all = [...v.candidates, ...TIER_IDS.flatMap((t) => v.tiers[t])];
  return all.every((m) => m && m.id != null && typeof m.title === 'string') && new Set(all.map((m) => String(m.id))).size === all.length;
}
