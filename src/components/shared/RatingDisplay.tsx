import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import type { PublicReview } from '@/types/domain';

export function RatingDisplay({
  reviews,
  className,
}: {
  reviews: PublicReview[];
  className?: string;
}) {
  if (!reviews || reviews.length === 0) {
    return (
      <span className={cn('inline-flex items-center gap-1.5 text-xs text-ink-muted', className)}>
        <Icon name="star" size="xs" className="text-ink-muted" />
        <span>No verified reviews yet</span>
      </span>
    );
  }

  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium text-ink tabular-nums', className)}>
      <Icon name="star" size="xs" className="text-brand-orange" />
      <span>{avg.toFixed(1)}</span>
      <span className="text-ink-muted">({reviews.length})</span>
    </span>
  );
}
