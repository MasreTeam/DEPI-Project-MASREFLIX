import { useEffect, useRef, useState } from 'react';
import MoviePoster from '../../components/movie/MoviePoster';
import Button from '../../components/ui/Button';
import Icon from '../../components/ui/Icon';
import { normalizeTitle } from '../../utils/movieMatching';
import { releaseYear } from '../../utils/format';
import { LEVEL_STEP, MAX_ATTEMPTS } from './gameReducer';
import PixelatedImage from './PixelatedImage';

const FEEDBACK_STYLE = { success: 'text-success', error: 'text-danger', info: 'text-muted' };

/** The round UI. `round` is gameReducer state; `onNext` loads another movie. */
export default function GameBoard({ round, dispatch, onNext }) {
  const { movie, attempts, level, hint, status, guesses, feedback } = round;
  const [guess, setGuess] = useState('');
  const nextRef = useRef(null);
  const playing = status === 'playing';
  const percent = level * LEVEL_STEP;

  // When the round ends, move keyboard focus to the next action.
  useEffect(() => {
    if (!playing) nextRef.current?.focus();
  }, [playing]);
  useEffect(() => setGuess(''), [movie.id, status === 'playing' && attempts === MAX_ATTEMPTS && level]);

  const submit = (e) => {
    e.preventDefault();
    dispatch({ type: 'guess', value: guess });
    if (normalizeTitle(guess)) setGuess(''); // keep the text when it was empty/invalid
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        <span id="pixel-label">Pixelation Level</span>
        <span aria-hidden="true">{playing ? percent : 0}%</span>
      </div>
      <div role="progressbar" aria-labelledby="pixel-label" aria-valuemin={0} aria-valuemax={100} aria-valuenow={playing ? percent : 0} className="mt-2 h-2 w-full overflow-hidden rounded-full bg-raised">
        <div className="h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${playing ? percent : 0}%` }} />
      </div>

      <div role="img" aria-label={`${attempts} of ${MAX_ATTEMPTS} attempts left`} className="mt-4 flex justify-end gap-1">
        {Array.from({ length: MAX_ATTEMPTS }, (_, i) => (
          <Icon key={i} name="heart" className={`h-7 w-7 ${i < attempts ? 'fill-current text-danger' : 'text-muted'}`} />
        ))}
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface p-2">
        <PixelatedImage src={movie.backdropPath ?? movie.posterPath} level={playing ? level : 0} alt={playing ? 'Blurred movie image' : `Image from ${movie.title}`} />
      </div>

      {playing && (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Button variant="outline" disabled={level === 0} onClick={() => dispatch({ type: 'reduce' })}>
              <Icon name="eye" className="h-4 w-4" />
              Reduce Pixelation
            </Button>
            <Button disabled={Boolean(hint)} onClick={() => dispatch({ type: 'hint' })}>
              <Icon name="bulb" className="h-4 w-4" />
              Hint
            </Button>
          </div>

          <form onSubmit={submit} className="mt-3 flex gap-2">
            <label htmlFor="guess" className="sr-only">Your guess</label>
            <input
              id="guess"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Enter your guess..."
              autoComplete="off"
              aria-describedby="game-feedback"
              className="min-w-0 flex-1 rounded-lg border border-line bg-field px-4 py-3 text-sm text-ink transition-colors placeholder:text-muted focus:border-primary"
            />
            <Button type="submit">Submit</Button>
          </form>
        </>
      )}

      {hint && <p className="mt-4 rounded-lg border border-line bg-surface px-4 py-3 text-sm"><span className="font-semibold text-primary">Hint:</span> {hint}</p>}
      <p id="game-feedback" role="status" className={`mt-4 text-sm font-medium ${FEEDBACK_STYLE[feedback.type]}`}>{feedback.message}</p>
      {guesses.length > 0 && playing && <p className="mt-1 text-sm text-muted">Tried: {guesses.join(', ')}</p>}

      {!playing && (
        <div className="mt-6 flex flex-col items-center gap-6 rounded-xl border border-line bg-surface p-6 sm:flex-row">
          <div className="w-28 shrink-0"><MoviePoster src={movie.posterPath} title={movie.title} /></div>
          <div className="text-center sm:text-left">
            <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${status === 'won' ? 'text-success' : 'text-muted'}`}>{status === 'won' ? 'You got it' : 'The answer was'}</p>
            <h2 className="mt-1 font-display text-3xl uppercase leading-none tracking-display">{movie.title}</h2>
            {releaseYear(movie.releaseDate) && <p className="text-sm text-muted">{releaseYear(movie.releaseDate)}</p>}
            <div className="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
              <Button ref={nextRef} onClick={onNext}>Next Movie</Button>
              {status === 'lost' && <Button variant="secondary" onClick={() => dispatch({ type: 'retry' })}>Try Again</Button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
