import Icon from '../../components/ui/Icon';

/** One expandable question. The answer stays mounted only while open. */
export default function FAQItem({ id, question, answer, isOpen, onToggle }) {
  const panelId = `faq-panel-${id}`;
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium transition-colors hover:text-primary"
      >
        <span>{question}</span>
        <span aria-hidden="true" className={`text-primary transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
          <Icon name="plus" className="h-4 w-4" />
        </span>
      </button>
      <div id={panelId} hidden={!isOpen} className="px-5 pb-4 text-sm leading-relaxed text-muted">
        {answer}
      </div>
    </div>
  );
}
