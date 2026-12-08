import { Icon } from '@/components/ui/Icon';
import type { PricingFeature, SubscriptionPlan } from '@/types/domain';

export function PlanComparison({
  plans,
  features,
}: {
  plans: SubscriptionPlan[];
  features: PricingFeature[];
}) {
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-surface">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-elevated">
            <th scope="col" className="px-4 py-3.5 font-heading font-semibold text-ink">
              Platform Capability
            </th>
            {plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className="px-4 py-3.5 text-center font-heading font-semibold text-ink"
              >
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {features.map((feat) => (
            <tr key={feat.id} className="hover:bg-surface-elevated">
              <th scope="row" className="px-4 py-3 font-normal text-ink">
                {feat.label}
              </th>
              {plans.map((plan) => {
                const value = feat.includedIn[plan.id];
                return (
                  <td key={plan.id} className="px-4 py-3 text-center">
                    {value === true ? (
                      <span className="inline-flex items-center justify-center text-brand-orange">
                        <Icon name="check" size="sm" label={`Included in ${plan.name}`} />
                      </span>
                    ) : value === false || value === undefined ? (
                      <span className="text-ink-muted" aria-label={`Not included in ${plan.name}`}>
                        —
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-ink">{value}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
