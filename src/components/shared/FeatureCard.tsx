import { Icon } from '@/components/ui/Icon';
import type { SemanticIconName } from '@/design-system/icons/registry';
import { cn } from '@/lib/cn';

export interface FeatureCardProps {
  icon: SemanticIconName;
  title: string;
  description: string;
  badge?: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  badge,
  className,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        'flex flex-col rounded-card border border-border bg-surface p-5 transition-colors hover:border-border-strong',
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface-warm">
          <Icon name={icon} size="md" className="text-brand-orange" />
        </div>
        {badge && (
          <span className="rounded-compact border border-border bg-surface-elevated px-2 py-0.5 text-xs font-medium text-ink-muted">
            {badge}
          </span>
        )}
      </div>
      <h3 className="dh-h5 mb-1.5">{title}</h3>
      <p className="text-sm leading-relaxed text-ink-muted">{description}</p>
    </article>
  );
}
