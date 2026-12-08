import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import type { MediaItem } from '@/types/domain';

export function ImageGallery({
  images,
  emptyLabel = 'No restaurant photos available yet.',
  className,
}: {
  images: MediaItem[];
  emptyLabel?: string;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="rounded-card border border-border bg-surface-elevated p-8 text-center text-sm text-ink-muted">
        {emptyLabel}
      </div>
    );
  }

  const current = images[activeIndex] ?? images[0]!;
  const hasMultiple = images.length > 1;

  return (
    <div className={cn('space-y-3', className)}>
      <div className="relative overflow-hidden rounded-card border border-border bg-surface-muted">
        <img
          src={current.url}
          alt={current.alt}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover"
        />
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-ink shadow-sm hover:bg-surface"
            >
              <Icon name="chevronLeft" size="md" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-ink shadow-sm hover:bg-surface"
            >
              <Icon name="chevronRight" size="md" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-compact bg-brand-charcoal/85 px-2.5 py-1 text-xs font-medium text-brand-white tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View photo ${idx + 1}: ${img.alt}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={cn(
                'relative h-16 w-24 shrink-0 overflow-hidden rounded-control border-2 transition-opacity',
                idx === activeIndex
                  ? 'border-brand-orange opacity-100'
                  : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <img src={img.url} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
