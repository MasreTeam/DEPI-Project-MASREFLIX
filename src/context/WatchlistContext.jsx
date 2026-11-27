import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorageState from '../hooks/useLocalStorageState';
import { STORAGE_KEYS } from '../services/storageService';
import { hasMovie, isValidWatchlist, removeMovie, toggleMovie } from '../utils/watchlist';

const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
  // items: saved movie snapshots, newest first.
  const [items, setItems] = useLocalStorageState(STORAGE_KEYS.watchlist, [], isValidWatchlist);

  const isInWatchlist = useCallback((id) => hasMovie(items, id), [items]);
  const toggleWatchlist = useCallback((movie) => setItems((prev) => toggleMovie(prev, movie)), [setItems]);
  const removeFromWatchlist = useCallback((id) => setItems((prev) => removeMovie(prev, id)), [setItems]);

  const value = useMemo(
    () => ({ items, isInWatchlist, toggleWatchlist, removeFromWatchlist }),
    [items, isInWatchlist, toggleWatchlist, removeFromWatchlist],
  );
  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used inside WatchlistProvider');
  return ctx;
}
