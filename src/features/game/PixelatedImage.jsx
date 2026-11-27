import { useEffect, useState } from 'react';

/** Obscured image. CSS blur stands in for pixelation (the PRD allows this). `level` 0 is fully clear. */
export default function PixelatedImage({ src, level, alt }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-line bg-raised">
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          draggable={false}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-[filter] duration-300 motion-reduce:transition-none"
          style={{ filter: `blur(${level * 2.5}px)`, transform: level ? 'scale(1.15)' : undefined }}
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-muted">Image unavailable</div>
      )}
    </div>
  );
}
