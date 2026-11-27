import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon';
import TierMovie from './TierMovie';

/** "Movies to be Ranked": the unranked pool. Dropping a ranked movie here un-ranks it. */
export default function CandidatePanel({ candidates, dnd }) {
  const over = dnd.over === 'pool';
  return (
    <aside aria-label="Movies to be ranked" {...dnd.zone('pool')} className={`rounded-xl border border-line bg-surface p-5 lg:sticky lg:top-28 lg:self-start ${over ? 'ring-2 ring-primary' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Movies to be Ranked</h2>
        <Link to="/discover?from=tier-list" aria-label="Discover more movies" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted hover:bg-raised hover:text-ink">
          <Icon name="plus" />
        </Link>
      </div>
      {candidates.length === 0 && <p className="mt-3 text-sm text-muted">Nothing waiting. Add movies from Discover or a movie’s page.</p>}
      <ul className="mt-4 grid grid-cols-3 gap-3">
        {candidates.map((m) => (
          <li key={m.id}>
            <TierMovie movie={m} location="pool" dragging={dnd.dragId === String(m.id)} onDragStart={dnd.start} onDragEnd={dnd.end} onAction={dnd.act} />
          </li>
        ))}
        <li>
          <Link to="/discover?from=tier-list" className="flex aspect-[2/3] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-primary/50 p-2 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-primary transition-colors hover:border-primary hover:bg-primary/5">
            <Icon name="plus" className="h-5 w-5" />
            Discover More Movies
          </Link>
        </li>
      </ul>
    </aside>
  );
}
