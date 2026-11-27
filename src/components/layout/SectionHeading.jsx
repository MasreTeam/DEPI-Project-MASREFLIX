export default function SectionHeading({ title, subtitle, eyebrow, as: Tag = 'h2', action }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}
        <Tag className="font-display text-2xl uppercase leading-none tracking-display sm:text-3xl">{title}</Tag>
        {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
