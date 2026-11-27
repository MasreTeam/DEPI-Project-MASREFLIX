import MoviePoster from '../../components/movie/MoviePoster';
import Icon from '../../components/ui/Icon';
import { TIER_IDS } from '../../utils/tierList';

/**
 * A draggable poster. The corner menu is the keyboard/touch alternative to dragging: a native select
 * (works with screen readers and mobile pickers) laid invisibly over a "more" icon.
 * `location` is 'pool' or a tier id. `onAction(movie, value)` gets a tier id, 'pool' or 'remove'.
 */
export default function TierMovie({ movie, location, dragging, onDragStart, onDragEnd, onAction, className = '' }) {
  return (
    <div
      draggable
      title={movie.title}
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', String(movie.id));
        e.dataTransfer.effectAllowed = 'move';
        onDragStart(movie.id);
      }}
      onDragEnd={onDragEnd}
      className={`relative cursor-grab active:cursor-grabbing ${dragging ? 'opacity-40' : ''} ${className}`}
    >
      <MoviePoster src={movie.posterPath} title={movie.title} />
      <div className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white focus-within:ring-2 focus-within:ring-primary">
        <Icon name="more" className="h-4 w-4 fill-current" />
        <select
          aria-label={`Move ${movie.title} to a tier`}
          value=""
          onChange={(e) => onAction(movie, e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          <option value="" disabled>Move to tier…</option>
          {TIER_IDS.map((t) => <option key={t} value={t} disabled={location === t}>Tier {t}</option>)}
          {location !== 'pool' && <option value="pool">Back to pool</option>}
          <option value="remove">Remove from Tier List</option>
        </select>
      </div>
    </div>
  );
}
