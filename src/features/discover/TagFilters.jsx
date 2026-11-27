import { useState } from 'react';
import Button from '../../components/ui/Button';
import FilterCheckbox from '../../components/ui/FilterCheckbox';
import SearchInput from '../../components/ui/SearchInput';
import useDataSource from '../../hooks/useDataSource';
import { TAGS } from '../../utils/tags';

/** Tags sidebar: tag search, checkboxes (OR logic) and Reset Filters, which also clears the tag search. */
export default function TagFilters({ selected, onToggle, onReset, disabled = false }) {
  const [tagQuery, setTagQuery] = useState('');
  const { demo } = useDataSource();
  const needle = tagQuery.trim().toLowerCase();
  const visible = TAGS.filter((t) => t.label.toLowerCase().includes(needle));

  return (
    <aside aria-label="Filters" className="rounded-xl border border-line bg-surface p-5">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Filter by</h2>
      <SearchInput label="Search tags" placeholder="Search tags" value={tagQuery} onChange={(e) => setTagQuery(e.target.value)} />

      <ul className="mt-4 space-y-1">
        {visible.map((tag) => (
          <li key={tag.label}>
            <FilterCheckbox
              label={tag.label}
              hint={!demo && !tag.genreId ? 'Demo data only' : undefined}
              checked={selected.includes(tag.label)}
              disabled={disabled}
              onChange={() => onToggle(tag.label)}
            />
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="mt-2 px-2 text-sm text-muted">No tags match “{tagQuery.trim()}”.</p>}
      {disabled && <p className="mt-3 px-2 text-xs text-muted">Tags only filter movies.</p>}

      <Button variant="secondary" className="mt-5 w-full" onClick={() => { setTagQuery(''); onReset(); }}>
        Reset Filters
      </Button>
    </aside>
  );
}
