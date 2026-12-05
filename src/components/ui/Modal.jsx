import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';
import IconButton from './IconButton';

const FOCUSABLE = 'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])';

/** Accessible dialog: traps focus, closes on Escape/backdrop, returns focus to the trigger. */
export default function Modal({ open, onClose, title, children }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const trigger = document.activeElement;
    const panel = panelRef.current;
    (panel.querySelector(FOCUSABLE) || panel).focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') return closeRef.current();
      if (event.key !== 'Tab') return undefined;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      if (!items.length) return event.preventDefault();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      return undefined;
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      trigger?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xs" onClick={onClose} aria-hidden="true" />
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} className="relative w-full max-w-3xl rounded-xl border border-line bg-surface p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl uppercase tracking-display">{title}</h2>
          <IconButton label="Close dialog" onClick={onClose}><Icon name="close" /></IconButton>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
