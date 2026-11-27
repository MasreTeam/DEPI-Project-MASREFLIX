import { hasTmdbKey } from './tmdbClient';

// Tiny external store so the UI can show when demo data is in use (never silently).
const listeners = new Set();
let state = { demo: !hasTmdbKey, reason: hasTmdbKey ? null : 'no TMDB key configured' };

export const dataSourceStore = {
  get: () => state,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  markDemo(reason) {
    if (state.demo && state.reason === reason) return;
    state = { demo: true, reason };
    listeners.forEach((l) => l());
  },
};
