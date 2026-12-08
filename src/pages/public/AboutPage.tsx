import { Link } from 'react-router-dom';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FeatureCard } from '@/components/shared/FeatureCard';
import { HeroSection } from '@/components/shared/HeroSection';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { PublicLayout } from '@/layouts/PublicLayout';

const JOURNEY_STEPS = [
  {
    step: '01',
    icon: 'scan' as const,
    title: 'Scan QR or Open Menu',
    description:
      'Open a table QR stand, pickup counter QR, or public restaurant profile. DineHere resolves the restaurant, branch, and mode automatically.',
  },
  {
    step: '02',
    icon: 'menuBook' as const,
    title: 'Browse & Customize Meals',
    description:
      'Explore structured categories, item variants, preparation estimates, RWF prices, and transparent allergen notes.',
  },
  {
    step: '03',
    icon: 'orders' as const,
    title: 'Review & Order as Guest',
    description:
      'Submit eligible orders directly without mandatory account registration or unsolicited marketing opt-ins.',
  },
  {
    step: '04',
    icon: 'payment' as const,
    title: 'Track & Settle Transparently',
    description:
      'Follow kitchen preparation progress and complete payment through restaurant-supported methods.',
  },
  {
    step: '05',
    icon: 'dineIn' as const,
    title: 'Enjoy the Meal',
    description:
      'Optionally share feedback or earn consent-based rewards without pressure or review gating.',
  },
];

const ABOUT_FAQS = [
  {
    id: 'about-philosophy',
    question: 'What does "Identify automatically. Ask only when necessary." mean?',
    answer:
      'Whenever a diner scans a valid QR token or opens a branch link, DineHere detects the restaurant, branch, table, and ordering mode automatically—asking only for missing details genuinely required to fulfill that order.',
  },
  {
    id: 'about-data',
    question: 'Does DineHere sell customer data or force marketing opt-ins?',
    answer:
      'Never. Per DH-14, DineHere prohibits selling customer data. Marketing consent is always optional, purpose-specific, and unchecked by default.',
  },
  {
    id: 'about-staff',
    question: 'How do restaurant staff coordinate the same workflow?',
    answer:
      'Waiters authorize active table sessions, kitchen teams view real-time item modifiers without unnecessary personal data, and cashiers reconcile bills accurately.',
  },
];

export function AboutPage() {
  return (
    <PublicLayout breadcrumbs={[{ label: 'About & How It Works' }]}>
      <SeoHead
        title="About DineHere & How It Works"
        description="Learn how DineHere connects diners, restaurant staff, and kitchens through smart QR context, digital menus, and frictionless ordering."
        canonicalPath="/how-it-works"
      />

      <HeroSection
        eyebrow="About DineHere & How It Works"
        title="Connecting hospitality with clarity"
        subtitle="Better dining starts here."
        description="DineHere replaces fragmented paper menus and disconnected order handoffs with one context-aware dining and restaurant operations platform designed initially for Rwanda."
        actions={
          <>
            <Link to="/discover">
              <Button variant="primary">Explore Restaurants</Button>
            </Link>
            <Link to="/partnerships">
              <Button variant="secondary">Partner With Us</Button>
            </Link>
          </>
        }
        media={
          <div className="overflow-hidden rounded-card border border-border bg-surface-elevated">
            <img
              src="/images/hero/qr-scan-phone.webp"
              alt="Guest scanning a tabletop QR menu in a Rwandan café"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        }
      />

      {/* Vision & Philosophy */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <FeatureCard
              icon="scan"
              title="Our Product Philosophy"
              description="Identify automatically. Ask only when necessary. Diners should never fill out lengthy forms just to read a menu or order at a table."
            />
            <FeatureCard
              icon="shieldCheck"
              title="Privacy & Trust by Default"
              description="Guest browsing requires zero registration, QR codes do not leak prior parties' bills, and tenant data remains strictly isolated."
            />
            <FeatureCard
              icon="business"
              title="Built for Local Operations"
              description="Designed around RWF currency, Africa/Kigali hours, multi-branch reality, and resilient fallback when connectivity fluctuates."
            />
          </div>
        </div>
      </section>

      {/* 5-Step Diner Journey */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Journey"
            title="Five simple steps from scan to table"
            description="A seamless flow for dine-in, takeaway, and enabled local delivery."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_STEPS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col rounded-card border border-border bg-surface-elevated p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-heading text-xs font-bold text-accent-text tabular-nums">
                    STEP {item.step}
                  </span>
                  <Icon name={item.icon} size="md" className="text-ink" />
                </div>
                <h3 className="font-heading text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Operations Correspondence */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <SectionHeading
                eyebrow="Restaurant Staff Workflow"
                title="How your team manages every order behind the scenes"
                description="Each staff role sees only the information needed for their station—protecting guest privacy while speeding up handoffs."
              />
              <ul className="space-y-3 text-sm text-ink-muted">
                <li>
                  <strong className="text-ink">Waiters &amp; Floor Staff:</strong> Open and authorize
                  table sessions, assist guests, and prevent unauthorized remote scans.
                </li>
                <li>
                  <strong className="text-ink">Kitchen Display Team:</strong> Receive itemized dishes,
                  variants, modifiers, and allergy notes in real time with status transitions.
                </li>
                <li>
                  <strong className="text-ink">Cashiers &amp; Managers:</strong> Reconcile payments,
                  adjust branch availability, and track real branch performance.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <img
                  src="/images/hero/kitchen-pass.webp"
                  alt="Chef coordinating freshly plated order at a kitchen display station"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Understanding the DineHere platform"
          />
          <FAQAccordion items={ABOUT_FAQS} className="mt-8" />
        </div>
      </section>
    </PublicLayout>
  );
}
