import { cn } from '@/lib/cn';

export function LoadingSkeleton({
  variant = 'card',
  count = 3,
  className,
}: {
  variant?: 'card' | 'list' | 'article';
  count?: number;
  className?: string;
}) {
  if (variant === 'article') {
    return (
      <div
        role="status"
        className={cn('space-y-4 animate-pulse', className)}
        aria-busy="true"
        aria-label="Loading content"
      >
        <div className="h-8 w-2/3 rounded-control bg-surface-muted" />
        <div className="h-4 w-1/2 rounded-control bg-surface-muted" />
        <div className="h-40 w-full rounded-card bg-surface-muted" />
        <div className="h-4 w-5/6 rounded-control bg-surface-muted" />
      </div>
    );
  }

  return (
    <div
      role="status"
      className={cn(
        variant === 'list' ? 'space-y-3' : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3',
        className,
      )}
      aria-busy="true"
      aria-label="Loading results"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse overflow-hidden rounded-card border border-border bg-surface p-4"
        >
          <div className="mb-4 h-44 w-full rounded-control bg-surface-muted" />
          <div className="mb-2 h-5 w-3/4 rounded-control bg-surface-muted" />
          <div className="mb-4 h-4 w-1/2 rounded-control bg-surface-muted" />
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-compact bg-surface-muted" />
            <div className="h-6 w-20 rounded-compact bg-surface-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
