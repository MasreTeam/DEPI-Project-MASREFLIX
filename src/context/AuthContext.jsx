import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { STORAGE_KEYS, sessionStore, storage } from '../services/storageService';

const AuthContext = createContext(null);

const isSession = (value) =>
  Boolean(value) && typeof value === 'object' && typeof value.name === 'string' && typeof value.email === 'string';

const readSession = () =>
  storage.readJSON(STORAGE_KEYS.session, null, isSession) ??
  sessionStore.readJSON(STORAGE_KEYS.session, null, isSession);

/** Demo fallback for the name field when logging in without a stored profile. */
const nameFromEmail = (email) => {
  const local = email.split('@')[0].replace(/[._-]+/g, ' ').trim();
  return local ? local.replace(/\b\w/g, (c) => c.toUpperCase()) : 'Movie fan';
};

/**
 * Demo authentication only: the name and email are kept in this browser, and no password is ever
 * stored or sent anywhere. There is no server and no real account behind it.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const persist = useCallback((session, remember) => {
    setUser(session);
    if (remember) {
      sessionStore.remove(STORAGE_KEYS.session);
      storage.writeJSON(STORAGE_KEYS.session, session);
    } else {
      storage.remove(STORAGE_KEYS.session);
      sessionStore.writeJSON(STORAGE_KEYS.session, session);
    }
  }, []);

  const login = useCallback(({ email, name, remember = true }) => {
    persist({ name: name?.trim() || nameFromEmail(email), email }, remember);
  }, [persist]);

  const signup = useCallback(({ name, email, remember = true }) => {
    persist({ name: name.trim(), email }, remember);
  }, [persist]);

  const logout = useCallback(() => {
    setUser(null);
    storage.remove(STORAGE_KEYS.session);
    sessionStore.remove(STORAGE_KEYS.session);
  }, []);

  const value = useMemo(() => ({ user, login, signup, logout }), [user, login, signup, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
