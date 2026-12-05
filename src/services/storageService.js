// The only place that touches web storage. Every call is guarded so storage failures never crash the app.
export const STORAGE_KEYS = {
  theme: 'masreflix.theme.v1',
  watchlist: 'masreflix.watchlist.v1',
  tierList: 'masreflix.tierList.v1',
  session: 'masreflix.session.v1',
  token: 'masreflix.token.v1',
};

const createStore = (area) => {
  const attempt = (fn, fallback) => {
    try {
      return fn(area());
    } catch {
      return fallback;
    }
  };

  const store = {
    getRaw: (key) => attempt((s) => s.getItem(key), null),
    setRaw: (key, value) => attempt((s) => (s.setItem(key, value), true), false),
    remove: (key) => attempt((s) => (s.removeItem(key), true), false),
    /** Returns `fallback` when the key is missing, the JSON is malformed, or `validate` rejects it. */
    readJSON(key, fallback, validate = () => true) {
      const raw = store.getRaw(key);
      if (raw == null) return fallback;
      try {
        const value = JSON.parse(raw);
        return validate(value) ? value : fallback;
      } catch {
        return fallback;
      }
    },
    writeJSON: (key, value) => store.setRaw(key, JSON.stringify(value)),
  };

  return store;
};

export const storage = createStore(() => window.localStorage);
/** Cleared when the tab closes. Used for demo sessions without "remember me". */
export const sessionStore = createStore(() => window.sessionStorage);
