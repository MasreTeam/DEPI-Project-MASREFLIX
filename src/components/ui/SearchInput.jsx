import { useId } from 'react';
import Icon from './Icon';

/** Search field with a visually hidden label. Extra props (value, onChange, id...) go to the input. */
export default function SearchInput({ label, className = '', id, ...props }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={inputId} className="sr-only">{label}</label>
      <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input id={inputId} type="search" className="w-full rounded-lg border border-line bg-field py-3 pl-10 pr-4 text-sm text-ink transition-colors placeholder:text-muted focus:border-primary" {...props} />
    </div>
  );
}
