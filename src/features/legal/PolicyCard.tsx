import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import type { LegalDocumentVersion } from '@/types/domain';

export function PolicyCard({ policy }: { policy: LegalDocumentVersion }) {
  return (
    <Link
      to={`/legal/${policy.policySlug}`}
      className="group flex flex-col justify-between rounded-card border border-border bg-surface p-5 transition-colors hover:border-brand-orange"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface-warm">
            <Icon name={policy.iconName} size="md" className="text-brand-orange" />
          </div>
          <span className="rounded-compact border border-border bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            v{policy.version}
          </span>
        </div>
        <h3 className="font-heading text-base font-bold text-ink group-hover:text-brand-orange">
          {policy.title}
        </h3>
        <p className="text-xs leading-relaxed text-ink-muted">{policy.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-ink">
        <span>Read policy</span>
        <Icon name="chevronRight" size="sm" className="text-ink-muted group-hover:text-brand-orange" />
      </div>
    </Link>
  );
}
