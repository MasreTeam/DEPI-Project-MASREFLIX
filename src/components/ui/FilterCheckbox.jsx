/** Checkbox row for filter lists. `hint` is optional small text after the label. */
export default function FilterCheckbox({ label, hint, checked, disabled, onChange }) {
  return (
    <label className={`flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-raised'}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange} className="h-4 w-4 shrink-0 accent-primary" />
      <span className="text-ink/90">{label}</span>
      {hint && <span className="ml-auto text-xs text-muted">{hint}</span>}
    </label>
  );
}
