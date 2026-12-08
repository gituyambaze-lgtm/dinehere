import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { formatMoney } from '@/lib/format';
import type { SubscriptionPlan } from '@/types/domain';

export interface PricingCardProps {
  plan: SubscriptionPlan;
  billingCycle: 'monthly' | 'annual';
  billingBasisLabel: string;
}

export function PricingCard({ plan, billingCycle, billingBasisLabel }: PricingCardProps) {
  const isCustom = plan.monthlyPriceMinor === null;

  return (
    <article
      className={cn(
        'relative flex flex-col justify-between rounded-card border bg-surface p-6',
        plan.isRecommended
          ? 'border-brand-orange ring-1 ring-brand-orange'
          : 'border-border',
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="dh-h3">{plan.name}</h3>
          {plan.isRecommended && (
            <span className="rounded-compact bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-ink">
              Recommended Pilot
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-ink-muted">{plan.description}</p>

        <div className="mt-5 border-y border-border py-4">
          {isCustom ? (
            <div>
              <p className="font-heading text-2xl font-extrabold text-ink">Request Quote</p>
              <p className="mt-1 text-xs text-ink-muted">{plan.branchLimitLabel}</p>
            </div>
          ) : (
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-heading text-3xl font-extrabold text-ink tabular-nums">
                  {formatMoney(plan.monthlyPriceMinor!, plan.currency)}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                {billingCycle === 'annual'
                  ? 'Annual schedule agreed per proposal · monthly baseline shown'
                  : billingBasisLabel}
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">{plan.branchLimitLabel}</p>
            </div>
          )}
        </div>

        <p className="mt-3 text-xs font-medium text-ink-muted">{plan.availabilityNote}</p>

        <ul className="mt-4 space-y-2.5 text-sm text-ink">
          {plan.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <Link to={`/partnerships?plan=${plan.slug}&type=onboarding`} className="block">
          <Button variant={plan.isRecommended ? 'primary' : 'secondary'} className="w-full">
            <span>{plan.ctaLabel}</span>
            <Icon name="arrowRight" size="sm" />
          </Button>
        </Link>
      </div>
    </article>
  );
}
