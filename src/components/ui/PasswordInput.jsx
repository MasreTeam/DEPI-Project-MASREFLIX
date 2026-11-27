import { forwardRef, useId, useState } from 'react';

/** Password field with a show/hide toggle. Same label/error behaviour as Input. */
const PasswordInput = forwardRef(function PasswordInput({ label, error, hint, className = '', id, ...props }, ref) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [visible, setVisible] = useState(false);
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={className}>
      <label htmlFor={fieldId} className="mb-2 block text-sm font-medium text-ink/85">{label}</label>
      <div className="relative">
        <input
          ref={ref}
          id={fieldId}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`w-full rounded-lg border bg-field px-4 py-3 pr-16 text-sm text-ink transition-colors placeholder:text-muted focus:border-primary ${error ? 'border-danger' : 'border-line'}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          aria-controls={fieldId}
          className="absolute inset-y-0 right-1.5 my-auto flex h-8 items-center rounded px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-raised"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {error ? (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs text-danger">{error}</p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default PasswordInput;
