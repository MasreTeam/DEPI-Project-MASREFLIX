import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { apiClient, pingHealth, readToken } from '../services/apiClient';
import { STORAGE_KEYS, sessionStore, storage } from '../services/storageService';

const AuthContext = createContext(null);

const isSession = (value) =>
  Boolean(value) &&
  typeof value === 'object' &&
  typeof value.name === 'string' &&
  typeof value.email === 'string' &&
  (value.source === undefined || value.source === 'server' || value.source === 'local');

/** Legacy demo sessions (no `source`) are treated as local-only. */
const normalizeSession = (value) => {
  if (!value) return null;
  return { ...value, source: value.source === 'server' ? 'server' : 'local' };
};

const readSession = () =>
  normalizeSession(
    storage.readJSON(STORAGE_KEYS.session, null, isSession) ??
      sessionStore.readJSON(STORAGE_KEYS.session, null, isSession),
  );

const persist = (user, token, remember) => {
  const target = remember ? storage : sessionStore;
  const other = remember ? sessionStore : storage;

  other.remove(STORAGE_KEYS.session);
  other.remove(STORAGE_KEYS.token);

  target.writeJSON(STORAGE_KEYS.session, user);
  if (token) target.setRaw(STORAGE_KEYS.token, token);
  else target.remove(STORAGE_KEYS.token);
};

const clearStored = () => {
  for (const store of [storage, sessionStore]) {
    store.remove(STORAGE_KEYS.session);
    store.remove(STORAGE_KEYS.token);
  }
};

/**
 * Real auth against the Express API, with graceful handling of local-only sessions:
 * a legacy name/email profile stays visible (never silently dropped) but is never
 * treated as a server account and never creates a token on its own.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);
  const [serverReachable, setServerReachable] = useState(null);
  const lastPing = useRef(0);

  const checkServer = useCallback(async (force = false) => {
    const now = Date.now();
    if (!force && now - lastPing.current < 60000) return;
    lastPing.current = now;
    setServerReachable(await pingHealth());
  }, []);

  // Verify a stored server session once, and learn whether the API is reachable.
  useEffect(() => {
    let cancelled = false;
    const token = readToken();
    const stored = readSession();

    if (!token) {
      checkServer(true);
      return () => {
        cancelled = true;
      };
    }

    apiClient
      .get('/auth/me')
      .then(({ data }) => {
        if (cancelled) return;
        const next = { ...data.user, source: 'server' };
        setUser(next);
        persist(next, token, Boolean(storage.getRaw(STORAGE_KEYS.token)));
        setServerReachable(true);
      })
      .catch((error) => {
        if (cancelled) return;
        if (error.status === 401) {
          clearStored();
          setUser(null);
          setServerReachable(true);
          return;
        }
        // Network failure: keep the last known session, but flag it offline.
        setServerReachable(false);
        if (stored?.source === 'server') setUser(stored);
      });

    return () => {
      cancelled = true;
    };
  }, [checkServer]);

  useEffect(() => {
    const onOnline = () => checkServer(true);
    const onFocus = () => checkServer();
    window.addEventListener('online', onOnline);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('focus', onFocus);
    };
  }, [checkServer]);

  const login = useCallback(async ({ email, password, remember = true }) => {
    try {
      const { data } = await apiClient.post('/auth/login', { email, password });
      const next = { ...data.user, source: 'server' };
      setUser(next);
      persist(next, data.token, remember);
      setServerReachable(true);
      return { ok: true };
    } catch (error) {
      setServerReachable(Boolean(error.status));
      return { ok: false, message: error.message };
    }
  }, []);

  const signup = useCallback(async ({ name, email, password, remember = true }) => {
    try {
      const { data } = await apiClient.post('/auth/signup', { name, email, password });
      const next = { ...data.user, source: 'server' };
      setUser(next);
      persist(next, data.token, remember);
      setServerReachable(true);
      return { ok: true };
    } catch (error) {
      setServerReachable(Boolean(error.status));
      return { ok: false, message: error.message };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Stateless logout: clearing local state is what matters.
    }
    clearStored();
    setUser(null);
  }, []);

  const isLocalSession = Boolean(user) && user.source !== 'server';

  const value = useMemo(
    () => ({ user, isLocalSession, serverReachable, login, signup, logout }),
    [user, isLocalSession, serverReachable, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
