import { useCallback, useEffect, useState } from 'react';

/**
 * Runs `loader()` on mount and whenever `deps` change; `reload()` retries.
 * Returns { status: 'loading' | 'success' | 'error', data, error, reload }.
 * `loader` must return a promise. Results from a superseded run are ignored.
 */
export default function useAsyncData(loader, deps = []) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState((s) => (s.status === 'loading' && !s.data ? s : { status: 'loading', data: null, error: null }));
    loader()
      .then((data) => active && setState({ status: 'success', data, error: null }))
      .catch((error) => active && setState({ status: 'error', data: null, error }));
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, ...deps]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}
