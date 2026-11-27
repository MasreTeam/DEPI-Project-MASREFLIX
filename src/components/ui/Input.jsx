import { forwardRef, useId } from 'react';

/** Labelled field with inline error text. `label` may be a node. `as="textarea"` renders a textarea. */
const Input = forwardRef(function Input({ label, error, hint, as: Tag = 'input', className = '', id, ...props }, ref) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={fieldId} className="mb-2 block text-sm font-medium text-ink/85">{label}</label>
      <Tag
        ref={ref}
        id={fieldId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`w-full rounded-lg border bg-field px-4 py-3 text-sm text-ink transition-colors placeholder:text-muted focus:border-primary ${error ? 'border-danger' : 'border-line'}`}
        {...props}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs text-danger">{error}</p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
