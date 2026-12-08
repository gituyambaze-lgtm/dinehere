import { Link } from 'react-router-dom';
import { OpeningStatus } from '@/components/shared/OpeningStatus';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { computeBranchOpeningStatus } from '@/lib/hours';
import type { BranchSummary } from '@/types/domain';

export interface BranchCardProps {
  branch: BranchSummary;
  restaurantSlug: string;
  isSelected?: boolean;
  onSelect?: (branch: BranchSummary) => void;
}

export function BranchCard({
  branch,
  restaurantSlug,
  isSelected = false,
  onSelect,
}: BranchCardProps) {
  const status = computeBranchOpeningStatus(branch);

  return (
    <article
      className={cn(
        'flex flex-col justify-between gap-4 rounded-card border bg-surface p-4 transition-colors',
        isSelected ? 'border-brand-orange ring-1 ring-brand-orange' : 'border-border hover:border-border-strong',
      )}
    >
      <div className="flex items-start gap-3">
        {branch.photos[0] && (
          <img
            src={branch.photos[0].url}
            alt={branch.photos[0].alt}
            loading="lazy"
            className="h-16 w-20 shrink-0 rounded-control object-cover"
          />
        )}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-base font-bold text-ink">{branch.name}</h3>
            <OpeningStatus isOpen={status.isOpen} label={status.label} compact />
          </div>
          <p className="text-xs text-ink-muted">
            {branch.address} · {status.detail}
          </p>
          <p className="text-xs text-ink-muted">
            Modes:{' '}
            {branch.enabledModes
              .map((m) => (m === 'dine_in' ? 'Dine-in' : m === 'takeaway' ? 'Takeaway' : 'Delivery'))
              .join(' · ')}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <Link
          to={`/restaurants/${restaurantSlug}/branches/${branch.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:underline"
        >
          <span>Branch details</span>
          <Icon name="chevronRight" size="xs" />
        </Link>

        {onSelect && (
          <Button
            variant={isSelected ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => onSelect(branch)}
          >
            {isSelected ? 'Selected Branch' : 'Select Branch'}
          </Button>
        )}
      </div>
    </article>
  );
}
