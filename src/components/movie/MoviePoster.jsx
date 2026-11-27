import { useState } from 'react';

/**
 * 2:3 poster with reserved space, a loading shimmer, and a title fallback for missing or broken images.
 * Load state is tracked per `src`, so cached images and card reuse never leave a stale shimmer.
 */
export default function MoviePoster({ src, title, className = '' }) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;
  const loaded = loadedSrc === src;

  return (
    <div className={`relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-raised ${className}`}>
      {failed ? (
        <div role="img" aria-label={`${title} (poster unavailable)`} className="flex h-full w-full items-center justify-center p-3 text-center text-sm font-semibold text-muted">
          {title}
        </div>
      ) : (
        <img
          src={src}
          alt={`${title} poster`}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover"
        />
      )}
      {!failed && !loaded && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-raised" />}
    </div>
  );
}
