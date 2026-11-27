import { buildHint, isCorrectGuess, normalizeTitle } from '../../utils/movieMatching';

export const MAX_ATTEMPTS = 5;
export const START_LEVEL = 9; // 90% obscured; each level is 10%
export const LEVEL_STEP = 10;

const attemptsLabel = (n) => `${n} ${n === 1 ? 'attempt' : 'attempts'}`;
const say = (type, message) => ({ type, message });

export const initialRound = (movie) => ({
  movie,
  attempts: MAX_ATTEMPTS,
  level: START_LEVEL,
  hint: null,
  status: 'playing', // playing | won | lost
  guesses: [], // wrong guesses, for display
  feedback: say('info', `Guess the movie from the image. You have ${MAX_ATTEMPTS} attempts.`),
});

/** Pure round logic. The title only appears in feedback once the round has ended. */
export function gameReducer(state, action) {
  if (action.type === 'start') return initialRound(action.movie);
  if (!state) return state;

  switch (action.type) {
    case 'retry':
      return initialRound(state.movie);

    case 'reduce': {
      if (state.status !== 'playing' || state.level === 0) return state;
      const level = state.level - 1;
      return { ...state, level, feedback: say('info', level === 0 ? 'The image is fully clear.' : `Pixelation reduced to ${level * LEVEL_STEP}%.`) };
    }

    case 'hint':
      if (state.status !== 'playing' || state.hint) return state;
      return { ...state, hint: buildHint(state.movie), feedback: say('info', 'Hint revealed below.') };

    case 'guess': {
      if (state.status !== 'playing') return state;
      const key = normalizeTitle(action.value);
      if (!key) return { ...state, feedback: say('error', 'Type a movie title before submitting.') }; // costs nothing
      if (isCorrectGuess(action.value, state.movie.title)) {
        return { ...state, status: 'won', feedback: say('success', `Correct! It’s “${state.movie.title}”.`) };
      }
      if (state.guesses.some((g) => normalizeTitle(g) === key)) {
        return { ...state, feedback: say('info', 'You already tried that one. No attempt used.') };
      }
      const attempts = state.attempts - 1;
      const guesses = [...state.guesses, action.value.trim()];
      if (attempts <= 0) {
        return { ...state, attempts: 0, guesses, status: 'lost', feedback: say('error', `Game over. The movie was “${state.movie.title}”.`) };
      }
      return { ...state, attempts, guesses, feedback: say('error', `Not quite. ${attemptsLabel(attempts)} left.`) };
    }

    default:
      return state;
  }
}
