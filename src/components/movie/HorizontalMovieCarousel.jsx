import { Children, useCallback, useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';

// Align the first card with the page container, then let the rail run to the viewport edges.
const GUTTER = 'px-4 sm:px-6 lg:px-[max(2.5rem,calc((100vw_-_1440px)/2_+_2.5rem))]';
const BLEED = '-mx-4 sm:-mx-6 lg:-mx-[max(2.5rem,calc((100vw_-_1440px)/2_+_2.5rem))]';

/** Horizontal rail: touch/trackpad scrolling, focusable track, and previous/next buttons that disable at the ends. */
export default function HorizontalMovieCarousel({ label, children, className = '', bleed = false }) {
  const trackRef = useRef(null);
  const listRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const items = Children.toArray(children);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(trackRef.current);
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [update, items.length]);

  const scrollByPage = (direction) => {
    const el = trackRef.current;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' });
  };

  const arrow = 'absolute top-1/2 z-10 hidden -translate-y-1/2 border border-line bg-bg/85 text-ink backdrop-blur hover:border-primary hover:text-primary sm:inline-flex';

  return (
    <section role="region" aria-label={label} className={`relative ${className}`}>
      <IconButton label={`Scroll ${label} left`} onClick={() => scrollByPage(-1)} disabled={edge.start} className={`${arrow} left-2 lg:left-4`}>
        <Icon name="chevronLeft" />
      </IconButton>
      <div ref={trackRef} tabIndex={0} onScroll={update} className={`no-scrollbar overflow-x-auto scroll-smooth ${bleed ? BLEED : ''}`}>
        <ul ref={listRef} className={`flex w-max gap-4 pb-2 ${bleed ? GUTTER : 'px-1'}`}>
          {items.map((child) => (
            <li key={child.key} className="shrink-0">{child}</li>
          ))}
        </ul>
      </div>
      <IconButton label={`Scroll ${label} right`} onClick={() => scrollByPage(1)} disabled={edge.end} className={`${arrow} right-2 lg:right-4`}>
        <Icon name="chevronRight" />
      </IconButton>
    </section>
  );
}
