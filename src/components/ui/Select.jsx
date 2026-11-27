import { useId } from 'react';

/** Native select with a visually hidden label. Pass <option> children. */
export default function Select({ label, className = '', children, ...props }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <select id={id} className="w-full rounded-lg border border-line bg-field px-3 py-3 text-sm text-ink transition-colors focus:border-primary" {...props}>
        {children}
      </select>
    </div>
  );
}
