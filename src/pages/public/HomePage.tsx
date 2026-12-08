import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FeatureCard } from '@/components/shared/FeatureCard';
import { HeroSection } from '@/components/shared/HeroSection';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { PublicLayout } from '@/layouts/PublicLayout';

const LANDING_FAQS = [
  {
    id: 'faq-app-install',
    question: 'Do diners need to download a mobile app or create an account?',
    answer:
      'No. Diners can scan a restaurant’s QR code or open a public restaurant link in any mobile browser, browse the menu, and place eligible guest orders without forced registration.',
  },
  {
    id: 'faq-qr-security',
    question: 'How does DineHere keep table QR ordering safe between parties?',
    answer:
      'A QR code resolves restaurant, branch, and table context only. DineHere separates context identification from dining-session authorization so copied or stale QR links cannot expose another party’s orders or bill.',
  },
  {
    id: 'faq-modes',
    question: 'Can a restaurant support dine-in, takeaway, and delivery together?',
    answer:
      'Yes. Each branch configures which ordering modes are enabled, and product variants and availability are validated per branch and mode.',
  },
  {
    id: 'faq-rwanda',
    question: 'Is DineHere built for Rwandan restaurants and RWF pricing?',
    answer:
      'Yes. DineHere uses Rwandan Francs (RWF) integer pricing, Africa/Kigali operating hours, and progressive onboarding designed initially for restaurants in Kigali and across Rwanda.',
  },
];

const QR_MODES = [
  {
    id: 'dine_in',
    label: 'Table QR · Dine-in',
    badge: 'Table T-05 · Kiyovu',
    description:
      'Guest scans the table stand, views the branch menu in seconds, and joins an authorized dining session without registering.',
    fields: 'Collected: Table context automatically · Name/Phone optional',
  },
  {
    id: 'takeaway',
    label: 'Counter QR · Takeaway',
    badge: 'Pickup · Remera Branch',
    description:
      'Guest scans or opens the branch pickup link, customizes items, and receives an authoritative pickup reference when ready.',
    fields: 'Collected: Pickup branch automatically · Contact only if needed',
  },
  {
    id: 'delivery',
    label: 'Campaign Link · Delivery',
    badge: 'Delivery · Confirmed Zone',
    description:
      'For branches with restaurant-managed delivery enabled, guests confirm destination and contact only after reviewing the menu.',
    fields: 'Collected: Confirmed destination & phone at checkout only',
  },
] as const;

export function HomePage() {
  const [selectedQrMode, setSelectedQrMode] = useState<'dine_in' | 'takeaway' | 'delivery'>('dine_in');
  const activeQrDemo = QR_MODES.find((m) => m.id === selectedQrMode) ?? QR_MODES[0]!;

  return (
    <PublicLayout>
      <SeoHead
        title="DineHere — Better dining starts here."
        description="Intelligent multi-tenant restaurant management and connected dining platform for Rwanda. Digital menus, smart QR identification, and context-aware ordering."
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'DineHere',
          url: 'https://dinehere.rw',
          slogan: 'Better dining starts here.',
        }}
      />

      {/* Hero Section */}
      <HeroSection
        eyebrow="Connected Dining & Restaurant Operations"
        title={
          <>
            Better dining <span className="text-brand-orange">starts here.</span>
          </>
        }
        subtitle="Identify automatically. Ask only when necessary."
        description="DineHere connects diners, restaurants, kitchens, and service teams through verified digital menus, smart QR context, and low-friction ordering — built initially for Rwanda."
        actions={
          <>
            <Link to="/partnerships?type=onboarding">
              <Button variant="primary" size="lg">
                <span>Onboard Your Restaurant</span>
                <Icon name="arrowRight" size="sm" />
              </Button>
            </Link>
            <Link to="/discover">
              <Button variant="secondary" size="lg">
                <Icon name="discover" size="sm" />
                <span>Discover Restaurants</span>
              </Button>
            </Link>
          </>
        }
        highlights={[
          'No app download required for diners',
          'Guest ordering without forced sign-up',
          'Built for RWF & Africa/Kigali hours',
        ]}
        media={
          <div className="relative overflow-hidden rounded-card border border-border bg-surface-elevated shadow-md">
            <img
              src="/images/hero/hero-dining-kigali.webp"
              alt="Modern restaurant table in Kigali with grilled burger, fries, fresh juice, and a tabletop QR stand"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-2 font-semibold text-ink">
                <Icon name="qr" size="sm" className="text-brand-orange" />
                <span>Scan · Browse · Order in your browser</span>
              </span>
              <span className="text-ink-muted">Dine-in · Takeaway · Delivery</span>
            </div>
          </div>
        }
      />

      {/* Core Platform Capabilities Strip */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Capabilities"
            title="One connected workflow from table scan to kitchen pass"
            description="Every module shares a single authoritative menu, branch schedule, and context engine."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon="menuBook"
              title="Digital Menu & Variants"
              description="Publish structured categories, item sizes, modifiers, RWF pricing, and explicit allergen disclosures per branch."
              badge="Stage 01–02"
            />
            <FeatureCard
              icon="scan"
              title="Smart Context Resolution"
              description="Automatically resolve restaurant, branch, table, and ordering mode from revocable QR links without redundant forms."
              badge="Core Engine"
            />
            <FeatureCard
              icon="kitchen"
              title="Staff & Kitchen Queue"
              description="Coordinate waiter acceptance, kitchen preparation states, and order handoffs with versioned status updates."
              badge="Phase 2"
            />
            <FeatureCard
              icon="dineIn"
              title="Multi-Mode Fulfillment"
              description="Support dine-in table sessions, counter takeaway pickup, and restaurant-managed local delivery where enabled."
              badge="Per Branch"
            />
            <FeatureCard
              icon="analytics"
              title="Operational Analytics"
              description="Track real completed orders, branch revenue, and fulfillment times directly from authoritative order records."
              badge="Phase 2–3"
            />
            <FeatureCard
              icon="loyalty"
              title="Consent-First Retention"
              description="Build opt-in loyalty ledgers, welcome offers, and return reminders with explicit permission and easy withdrawal."
              badge="Phase 3–4"
            />
          </div>
        </div>
      </section>

      {/* Interactive Smart QR Demonstration + Kitchen/Management Preview */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <SectionHeading
                eyebrow="Smart QR Demonstration"
                title="Identify automatically. Ask only when necessary."
                description="Select an entry channel below to see how DineHere’s Smart Context Resolution Engine adapts required fields by mode."
              />

              <div className="flex flex-wrap gap-2" role="group" aria-label="QR demonstration modes">
                {QR_MODES.map((m) => (
                  <Button
                    key={m.id}
                    variant={selectedQrMode === m.id ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setSelectedQrMode(m.id)}
                  >
                    {m.label}
                  </Button>
                ))}
              </div>

              <div className="rounded-card border border-border-strong bg-surface-elevated p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-compact bg-primary px-2.5 py-1 text-xs font-semibold text-primary-ink">
                    <Icon name="qr" size="xs" />
                    <span>{activeQrDemo.badge}</span>
                  </span>
                  <span className="text-xs font-medium text-ink-muted">Context Preview</span>
                </div>
                <p className="text-sm text-ink">{activeQrDemo.description}</p>
                <p className="rounded-control border border-border bg-surface px-3 py-2 text-xs font-medium text-ink-muted">
                  {activeQrDemo.fields}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-card border border-border bg-surface-elevated">
                <img
                  src="/images/hero/qr-scan-phone.webp"
                  alt="Diner scanning a tabletop QR stand with a smartphone in a sunlit Kigali café"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Value Proposition: Diners & Restaurants */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="flex flex-col justify-between rounded-card border border-border bg-surface p-6 sm:p-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-compact border border-border bg-surface-warm px-2.5 py-1 text-xs font-semibold text-ink">
                  <Icon name="dineIn" size="xs" className="text-brand-orange" />
                  <span>For Diners</span>
                </span>
                <h2 className="dh-h2">Browse menus clearly and order without friction</h2>
                <ul className="space-y-2.5 text-sm text-ink-muted">
                  <li className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
                    <span>Discover restaurants across Kigali and Rwanda by cuisine, mode, and open hours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
                    <span>See RWF variant prices, preparation times, and honest allergen notices upfront.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
                    <span>Order as a guest without mandatory account creation or spam marketing opt-ins.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <Link to="/discover">
                  <Button variant="secondary">
                    <span>Explore Restaurants</span>
                    <Icon name="arrowRight" size="sm" />
                  </Button>
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-card border border-border bg-surface p-6 sm:p-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-compact border border-border bg-surface-warm px-2.5 py-1 text-xs font-semibold text-ink">
                  <Icon name="business" size="xs" className="text-brand-orange" />
                  <span>For Restaurant Owners</span>
                </span>
                <h2 className="dh-h2">Manage menus, branches, and kitchens in one place</h2>
                <ul className="space-y-2.5 text-sm text-ink-muted">
                  <li className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
                    <span>Update menu items, prices, and branch availability instantly without reprinting.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
                    <span>Isolate each dining party’s table session with revocable table QR tokens.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-brand-orange" />
                    <span>Scope staff access across waiters, kitchen stations, cashiers, and branch managers.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/business">
                  <Button variant="primary">
                    <span>For Restaurants</span>
                    <Icon name="arrowRight" size="sm" />
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button variant="secondary">View Pricing</Button>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Kitchen & Restaurant Operations Preview */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-card border border-border bg-surface-elevated">
                <img
                  src="/images/hero/kitchen-pass.webp"
                  alt="Chef placing a freshly plated dish at a kitchen pass beside a kitchen display tablet"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <SectionHeading
                eyebrow="Kitchen & Business Analytics"
                title="Built for busy shifts and multi-branch clarity"
                description="From kitchen ticket clarity to ledger-backed operational reports, DineHere keeps staff focused on hospitality."
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-card border border-border bg-surface-elevated p-4">
                  <p className="font-heading text-sm font-bold text-ink">Kitchen Display Workflow</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Orders flow through Submitted → Accepted → Preparing → Ready → Fulfilled with
                    clear timestamps and modifiers.
                  </p>
                </div>
                <div className="rounded-card border border-border bg-surface-elevated p-4">
                  <p className="font-heading text-sm font-bold text-ink">Honest Business Metrics</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Reports aggregate real order lines and branch activity—never inflated estimates.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/how-it-works">
                  <Button variant="secondary">Read How It Works</Button>
                </Link>
                <Link to="/partnerships">
                  <Button variant="primary">Request a Guided Demo</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Frequently asked questions"
            description="Key details on how DineHere works for guests and restaurant teams."
          />
          <FAQAccordion items={LANDING_FAQS} className="mt-8" />
        </div>
      </section>

      {/* Final Conversion Banner */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-dialog border border-brand-orange bg-primary p-6 text-primary-ink sm:p-10 lg:flex-row lg:items-center">
            <div className="space-y-2.5">
              <div className="inline-flex rounded-control bg-brand-white px-3 py-1.5 shadow-sm">
                <BrandLogo size="sm" tone="on-light" />
              </div>
              <h2 className="font-heading text-2xl font-extrabold text-primary-ink sm:text-3xl">
                Ready to bring smarter dining to your restaurant?
              </h2>
              <p className="max-w-xl text-sm font-medium text-primary-ink sm:text-base">
                Schedule a tailored walkthrough or apply for pilot onboarding with our team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/partnerships?type=onboarding">
                <Button variant="secondary" size="lg">
                  <span>Request Pilot Demo</span>
                  <Icon name="arrowRight" size="sm" />
                </Button>
              </Link>
              <Link to="/discover">
                <Button variant="tertiary" size="lg">
                  Browse Sample Venues
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
