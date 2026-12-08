import { Link, useSearchParams } from 'react-router-dom';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FeatureCard } from '@/components/shared/FeatureCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { PartnershipForm } from '@/features/partnerships/PartnershipForm';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { PartnershipRequestInput } from '@/schemas/public';

const PARTNERSHIP_FAQS = [
  {
    id: 'part-demo-free',
    question: 'Is requesting a product demo free?',
    answer:
      'Yes. Product walkthroughs and onboarding consultations are free with no obligation.',
  },
  {
    id: 'part-multi-branch',
    question: 'Can multi-branch restaurants partner across all locations?',
    answer:
      'Yes. DineHere separates tenant-wide catalog governance from branch-level availability, hours, and staff permissions.',
  },
  {
    id: 'part-privacy',
    question: 'How is my submitted business contact information used?',
    answer:
      'We use your inquiry solely to evaluate and respond to your partnership or demo request. Optional promotional updates are strictly unchecked by default.',
  },
];

export function PartnershipsPage() {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');
  const planParam = searchParams.get('plan') ?? '';

  const defaultRequestType: PartnershipRequestInput['requestType'] =
    typeParam === 'onboarding' ||
    typeParam === 'multi_branch_partnership' ||
    typeParam === 'integration_inquiry'
      ? typeParam
      : 'demo';

  return (
    <PublicLayout breadcrumbs={[{ label: 'Partnerships & Demo' }]}>
      <SeoHead
        title="Partnerships & Demo Request"
        description="Request a tailored DineHere restaurant demonstration or pilot onboarding inquiry."
        canonicalPath="/partnerships"
      />

      <section className="border-b border-border bg-surface py-10 sm:py-14">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left column: context, benefits & demo process */}
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-compact border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-ink">
                  <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
                  <span>DH-009 · Partnerships &amp; Demo</span>
                </span>
                <h1 className="dh-h1">Partner with DineHere</h1>
                <p className="text-base text-ink-muted">
                  Bring digital menus, smart table QR ordering, and structured kitchen workflows to
                  your restaurant. Request a guided walkthrough tailored to your venues.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <FeatureCard
                  icon="qr"
                  title="Table QR to Kitchen Walkthrough"
                  description="See real guest browsing without registration, authorized table sessions, and branch-aware menus."
                />
                <FeatureCard
                  icon="branch"
                  title="Single & Multi-Branch Rollouts"
                  description="Structured menu import, staff training, and dry-run testing before serving live diners."
                />
              </div>

              <div id="demo-process" className="rounded-card border border-border bg-surface-elevated p-5">
                <h2 className="dh-h4">What happens after you submit</h2>
                <ol className="mt-3 space-y-2.5 text-xs text-ink-muted">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-accent-text">1.</span>
                    <span>Your inquiry is validated and recorded securely on the backend.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-accent-text">2.</span>
                    <span>Our onboarding team reviews your service modes and branch setup.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-accent-text">3.</span>
                    <span>We schedule a focused live demonstration using your contact preference.</span>
                  </li>
                </ol>
              </div>

              <div className="rounded-card border border-border bg-surface-elevated p-5 text-xs text-ink-muted">
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <Icon name="shield" size="sm" className="text-brand-orange" />
                  <span>Verified Channels &amp; Privacy Notice</span>
                </p>
                <p className="mt-1.5">
                  All official inquiries are submitted through this authenticated form on{' '}
                  <span className="font-medium text-ink">dinehere.rw</span>. Review our{' '}
                  <Link to="/legal/privacy-policy" className="underline">
                    Privacy Policy
                  </Link>{' '}
                  or{' '}
                  <Link to="/legal/restaurant-partner-terms" className="underline">
                    Partner Terms
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Right column: validated form */}
            <div className="lg:col-span-7">
              <PartnershipForm
                defaultRequestType={defaultRequestType}
                defaultPlanNote={planParam}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Partnership FAQ" title="Frequently asked questions" />
          <FAQAccordion items={PARTNERSHIP_FAQS} className="mt-8" />
        </div>
      </section>
    </PublicLayout>
  );
}
