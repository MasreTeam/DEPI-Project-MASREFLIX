import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorageState from '../hooks/useLocalStorageState';
import { STORAGE_KEYS } from '../services/storageService';
import * as tl from '../utils/tierList';

const TierListContext = createContext(null);

export function TierListProvider({ children }) {
  // candidates: unranked pool; tiers: { S, A, B, C, D } arrays of movie snapshots.
  const [state, setState] = useLocalStorageState(STORAGE_KEYS.tierList, tl.emptyTierState(), tl.isValidTierState);

  const addCandidate = useCallback((movie) => setState((s) => tl.addCandidate(s, movie)), [setState]);
  const moveToTier = useCallback((id, tier) => setState((s) => tl.moveToTier(s, id, tier)), [setState]);
  const removeFromTier = useCallback((id) => setState((s) => tl.removeFromTier(s, id)), [setState]);
  const removeMovie = useCallback((id) => setState((s) => tl.removeMovie(s, id)), [setState]);
  const hasMovie = useCallback((id) => tl.locate(state, id) !== null, [state]);

  const value = useMemo(
    () => ({ candidates: state.candidates, tiers: state.tiers, addCandidate, moveToTier, removeFromTier, removeMovie, hasMovie }),
    [state, addCandidate, moveToTier, removeFromTier, removeMovie, hasMovie],
  );
  return <TierListContext.Provider value={value}>{children}</TierListContext.Provider>;
}

export function useTierList() {
  const ctx = useContext(TierListContext);
  if (!ctx) throw new Error('useTierList must be used inside TierListProvider');
  return ctx;
}
