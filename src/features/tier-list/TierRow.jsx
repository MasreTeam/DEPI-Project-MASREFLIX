import TierMovie from './TierMovie';
import { TIER_STYLES } from './tierStyles';

/** One tier: colored letter tab plus a drop zone. Empty rows stay visible with helper text. */
export default function TierRow({ id, movies, dnd }) {
  const { tab, tint } = TIER_STYLES[id];
  const over = dnd.over === id;
  return (
    <section aria-label={`Tier ${id}`} className={`flex min-h-[7.5rem] overflow-hidden rounded-lg border border-line ${tint}`}>
      <div className={`flex w-14 shrink-0 items-center justify-center font-display text-4xl leading-none sm:w-16 ${tab}`} aria-hidden="true">{id}</div>
      <ul {...dnd.zone(id)} className={`flex flex-1 flex-wrap content-start gap-2 p-2 transition-colors ${tint} ${over ? 'ring-2 ring-inset ring-primary' : ''}`}>
        {movies.map((m) => (
          <li key={m.id}>
            <TierMovie movie={m} location={id} className="w-16 sm:w-20" dragging={dnd.dragId === String(m.id)} onDragStart={dnd.start} onDragEnd={dnd.end} onAction={dnd.act} />
          </li>
        ))}
        {movies.length === 0 && <li className="self-center px-2 text-sm text-muted">Drop movies here</li>}
      </ul>
    </section>
  );
}
