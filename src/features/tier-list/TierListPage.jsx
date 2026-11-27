import { useMemo, useState } from 'react';
import PageContainer from '../../components/layout/PageContainer';
import { useTierList } from '../../context/TierListContext';
import { TIER_IDS } from '../../utils/tierList';
import CandidatePanel from './CandidatePanel';
import TierRow from './TierRow';

export default function TierListPage() {
  const { candidates, tiers, moveToTier, removeFromTier, removeMovie } = useTierList();
  const [dragId, setDragId] = useState(null);
  const [over, setOver] = useState(null);
  const [message, setMessage] = useState('');

  const byId = useMemo(
    () => new Map([...candidates, ...TIER_IDS.flatMap((t) => tiers[t])].map((m) => [String(m.id), m])),
    [candidates, tiers],
  );

  // One entry point for both drop and menu: a tier id, 'pool' (un-rank) or 'remove'.
  const place = (id, target) => {
    const title = byId.get(String(id))?.title;
    if (!title) return;
    if (target === 'pool') { removeFromTier(id); setMessage(`${title} moved back to Movies to be Ranked`); }
    else if (target === 'remove') { removeMovie(id); setMessage(`${title} removed from your Tier List`); }
    else if (TIER_IDS.includes(target)) { moveToTier(id, target); setMessage(`${title} moved to tier ${target}`); }
  };

  // A drop outside any zone changes nothing, so the movie stays where it was.
  const dnd = {
    dragId,
    over,
    start: (id) => setDragId(String(id)),
    end: () => { setDragId(null); setOver(null); },
    act: (movie, value) => value && place(movie.id, value),
    zone: (target) => ({
      onDragOver: (e) => {
        if (!dragId) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (over !== target) setOver(target);
      },
      onDragLeave: (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOver((o) => (o === target ? null : o));
      },
      onDrop: (e) => {
        e.preventDefault();
        place(e.dataTransfer.getData('text/plain') || dragId, target);
        setDragId(null);
        setOver(null);
      },
    }),
  };

  return (
    <PageContainer className="py-10 lg:py-14">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Rank the archive</p>
      <h1 className="mt-1 font-display text-5xl uppercase leading-none tracking-display sm:text-6xl">Your Tier List</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Rank movies from S to D. Drag a poster onto a tier, or use the menu in its corner to move it.
      </p>
      <p role="status" className="sr-only">{message}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-3">
          {TIER_IDS.map((id) => <TierRow key={id} id={id} movies={tiers[id]} dnd={dnd} />)}
        </div>
        <CandidatePanel candidates={candidates} dnd={dnd} />
      </div>
    </PageContainer>
  );
}
