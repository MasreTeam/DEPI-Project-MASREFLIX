import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import PageContainer from '../../components/layout/PageContainer';
import Button from '../../components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import { movieService } from '../../services/movieService';
import GameBoard from './GameBoard';
import { gameReducer } from './gameReducer';

export default function GamePage() {
  const [round, dispatch] = useReducer(gameReducer, null);
  const [load, setLoad] = useState('loading'); // loading | ready | empty | error
  const played = useRef([]); // movies already used this session
  const latest = useRef(0); // ignore responses from superseded requests

  const startRound = useCallback(async () => {
    const request = ++latest.current;
    setLoad('loading');
    try {
      const candidate = await movieService.getGameCandidate(played.current);
      if (request !== latest.current) return;
      if (!candidate) return setLoad('empty');
      let movie = candidate;
      try {
        movie = { ...candidate, ...(await movieService.getMovieDetails(candidate.id)) }; // adds genre names for the hint
      } catch {
        /* the list data is enough to play */
      }
      if (request !== latest.current) return;
      played.current = [...played.current, candidate.id];
      dispatch({ type: 'start', movie });
      setLoad('ready');
    } catch {
      if (request === latest.current) setLoad('error');
    }
  }, []);

  useEffect(() => { startRound(); }, [startRound]);

  return (
    <PageContainer className="py-10 lg:py-14">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Play</p>
        <h1 className="mt-1 font-display text-5xl uppercase leading-none tracking-display sm:text-6xl">Guess the Movie</h1>
        <p className="mb-8 mt-3 max-w-xl text-sm text-muted">Identify the movie from an obscured image. Wrong guesses cost a heart.</p>

        {load === 'loading' && (
          <div>
            <p role="status" className="sr-only">Loading a movie…</p>
            <Skeleton className="aspect-video w-full" />
          </div>
        )}
        {load === 'error' && <ErrorState title="Could not start a round" message="Check your connection and try again." onRetry={startRound} />}
        {load === 'empty' && (
          <EmptyState title="No movies available" message="There are no movies with images to play with right now." action={<Button variant="secondary" onClick={startRound}>Try again</Button>} />
        )}
        {load === 'ready' && round && <GameBoard round={round} dispatch={dispatch} onNext={startRound} />}
      </div>
    </PageContainer>
  );
}
