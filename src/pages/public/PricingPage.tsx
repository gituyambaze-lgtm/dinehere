import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { PRICING_CONFIG } from '@/config/pricing';
import { PlanComparison } from '@/features/pricing/PlanComparison';
import { PricingCard } from '@/features/pricing/PricingCard';
import { PublicLayout } from '@/layouts/PublicLayout';

const PRICING_FAQS = [
  {
    id: 'pricing-preview',
    question: 'Are these prices final commercial commitments?',
    answer:
      'No. Per DH-13, the RWF figures shown here represent internal commercial planning assumptions for pilot validation. Final pricing is confirmed in writing per signed restaurant agreement.',
  },
  {
    id: 'pricing-security',
    question: 'Are security and tenant isolation included in every plan?',
    answer:
      'Yes. Multi-tenant isolation, Row Level Security, least-privilege role enforcement, and privacy protections are core platform requirements across every tier.',
  },
  {
    id: 'pricing-metered',
    question: 'How are optional AI or SMS/WhatsApp features billed?',
    answer:
      'Optional AI menu assistance and external messaging notifications are metered transparently with configured caps rather than bundled as unlimited allowances.',
  },
  {
    id: 'pricing-gmv',
    question: 'Does DineHere take a percentage of food sales?',
    answer:
      'Food order revenue belongs to the restaurant. Any third-party payment provider transaction fees are disclosed separately from DineHere subscription fees.',
  },
];

export function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <PublicLayout breadcrumbs={[{ label: 'Pricing & Plans' }]}>
      <SeoHead
        title="Pricing & Subscription Plans"
        description="Transparent proposed RWF per-branch subscription plans, feature comparison, and pilot validation details for DineHere."
        canonicalPath="/pricing"
      />

      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-compact border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-ink">
              <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
              <span>Pilot Validation Preview · RWF</span>
            </span>
            <h1 className="dh-display mt-4">Simple per-branch plans built for restaurants</h1>
            <p className="mt-3 text-base text-ink-muted sm:text-lg">
              Choose the operational scope that matches your restaurant today, with room to grow as
              engagement and automation modules launch.
            </p>

            {/* Billing toggle */}
            <div className="mt-6 inline-flex items-center rounded-control border border-border bg-surface-elevated p-1">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                aria-pressed={billingCycle === 'monthly'}
                className={
                  billingCycle === 'monthly'
                    ? 'rounded-compact bg-primary px-4 py-2 text-xs font-semibold text-primary-ink'
                    : 'rounded-compact px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink'
                }
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                aria-pressed={billingCycle === 'annual'}
                className={
                  billingCycle === 'annual'
                    ? 'rounded-compact bg-primary px-4 py-2 text-xs font-semibold text-primary-ink'
                    : 'rounded-compact px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink'
                }
              >
                Annual Schedule
              </button>
            </div>
          </div>

          {/* Transparent pilot notice */}
          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-card border border-brand-orange bg-surface-warm p-4 text-sm text-ink"
          >
            <Icon name="info" size="md" className="mt-0.5 shrink-0 text-brand-orange" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-semibold">Proposed Pricing Preview — Not a Binding Commercial Offer</p>
              <p className="text-ink-muted">{PRICING_CONFIG.statusNotice}</p>
            </div>
          </div>

          {/* Plan Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PRICING_CONFIG.plans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                billingCycle={billingCycle}
                billingBasisLabel={PRICING_CONFIG.billingBasis}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Entitlements Matrix"
            title="Compare capabilities across plans"
            description={PRICING_CONFIG.securityBaselineNote}
          />
          <PlanComparison plans={PRICING_CONFIG.plans} features={PRICING_CONFIG.features} />
        </div>
      </section>

      {/* Optional Add-ons */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Metered & Optional Add-ons"
            title="Optional extensions when needed"
            description="Metered capabilities are activated only when enabled and approved for your account."
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PRICING_CONFIG.addOns.map((addon) => (
              <article
                key={addon.id}
                className="flex flex-col justify-between rounded-card border border-border bg-surface-elevated p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-ink">{addon.name}</h3>
                    <span className="rounded-compact border border-border bg-surface px-2 py-0.5 text-[11px] font-medium capitalize text-ink-muted">
                      {addon.availability}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">{addon.description}</p>
                </div>
                <p className="mt-4 border-t border-border pt-3 text-xs font-semibold text-ink">
                  Quoted per usage / onboarding scope
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Contact Sales */}
      <section className="bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pricing FAQ" title="Billing & plan questions" />
          <FAQAccordion items={PRICING_FAQS} />
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-border bg-surface p-6">
            <div>
              <h3 className="dh-h4">Need a tailored multi-branch quote?</h3>
              <p className="mt-1 text-sm text-ink-muted">
                Share your branches and goals through our verified inquiry form.
              </p>
            </div>
            <Link to="/partnerships?type=multi_branch_partnership">
              <Button variant="primary">
                <span>Contact Partnerships</span>
                <Icon name="arrowRight" size="sm" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
