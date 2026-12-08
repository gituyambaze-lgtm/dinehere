import { Link } from 'react-router-dom';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FeatureCard } from '@/components/shared/FeatureCard';
import { HeroSection } from '@/components/shared/HeroSection';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { PublicLayout } from '@/layouts/PublicLayout';

const AVAILABLE_CAPABILITIES = [
  {
    icon: 'discover' as const,
    title: 'Public Restaurant Profile & Discovery',
    description:
      'Publish branch details, operating hours, RWF menus, and dietary tags on dinehere.rw.',
    badge: 'Stage 01 Available',
  },
  {
    icon: 'menuBook' as const,
    title: 'Digital Menu & Variant Catalog',
    description:
      'Structured categories, item sizes, modifiers, and explicit allergen disclosures per branch.',
    badge: 'Stage 01–02',
  },
  {
    icon: 'qr' as const,
    title: 'Smart Table Identification & QR',
    description:
      'Opaque, revocable table QR tokens that resolve restaurant, branch, and mode deterministically.',
    badge: 'Stage 01–02',
  },
  {
    icon: 'orders' as const,
    title: 'Live Order & Kitchen Display',
    description:
      'Real-time staff order queues and kitchen preparation states with versioned transitions.',
    badge: 'Stage 02 Core',
  },
  {
    icon: 'branch' as const,
    title: 'Multi-Branch Management',
    description:
      'Separate branch availability, hours, and price overrides under one tenant governance boundary.',
    badge: 'Stage 01–02',
  },
  {
    icon: 'users' as const,
    title: 'Scoped Staff Permissions',
    description:
      'Least-privilege roles for owners, managers, waiters, kitchen staff, cashiers, and couriers.',
    badge: 'Stage 02 Core',
  },
];

const PLANNED_CAPABILITIES = [
  {
    icon: 'loyalty' as const,
    title: 'Consent CRM & Loyalty Ledger',
    description:
      'Opt-in customer profiles, welcome offers, and atomic points accumulation on completed visits.',
    badge: 'Planned (Phase 3)',
  },
  {
    icon: 'ai' as const,
    title: 'Grounded AI Menu Assistant',
    description:
      'Catalog-grounded Q&A that escalates unknown allergens to staff rather than guessing.',
    badge: 'Planned (Phase 3)',
  },
  {
    icon: 'analytics' as const,
    title: 'Automated Retention Workflows',
    description:
      'Timezone-aware return-visit and birthday offers checked against live marketing consent.',
    badge: 'Planned (Phase 4)',
  },
];

const BUSINESS_FAQS = [
  {
    id: 'biz-onboarding',
    question: 'How does restaurant onboarding work?',
    answer:
      'Our team qualifies your venue, configures your branches and RWF menu catalog, sets up table QR stands, trains staff with synthetic dry-run orders, and monitors initial pilot shifts.',
  },
  {
    id: 'biz-payments',
    question: 'Are integrated Mobile Money and EBM fiscal invoicing live today?',
    answer:
      'Not yet. Cash/manual reconciliation leads initial pilot operations while licensed payment provider integrations and RRA EIS/EBM workflows undergo verification.',
  },
  {
    id: 'biz-ownership',
    question: 'Who owns our restaurant menu and customer relationship data?',
    answer:
      'Your restaurant retains ownership of your brand, menu catalog, and tenant-scoped records. DineHere never sells customer data or exposes one restaurant’s records to another.',
  },
];

export function BusinessPage() {
  return (
    <PublicLayout breadcrumbs={[{ label: 'For Restaurants' }]}>
      <SeoHead
        title="DineHere for Businesses — Restaurant Management Platform"
        description="Digitize menus, smart table QR ordering, kitchen workflows, and multi-branch governance with DineHere."
        canonicalPath="/business"
      />

      <HeroSection
        eyebrow="DineHere for Businesses"
        title="Smarter operations. Better experiences."
        subtitle="Built for independent cafés, casual dining, and multi-branch restaurants."
        description="Give your guests effortless browser-based menus while giving your floor, kitchen, and management teams clear, reliable tools."
        actions={
          <>
            <Link to="/partnerships?type=onboarding">
              <Button variant="primary" size="lg">
                <span>Request Pilot Onboarding</span>
                <Icon name="arrowRight" size="sm" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary" size="lg">
                View Pricing Plans
              </Button>
            </Link>
          </>
        }
        highlights={[
          'Transparent roadmap: available vs. planned',
          'Strict tenant data isolation included',
          'Guided Kigali pilot onboarding',
        ]}
        media={
          <div className="rounded-card border border-border-strong bg-surface-elevated p-5 shadow-md">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div>
                <p className="font-heading text-sm font-bold text-ink">
                  Restaurant Operations Workspace (Preview)
                </p>
                <p className="text-xs text-ink-muted">
                  Illustrative layout of Stage 02 branch &amp; kitchen queue
                </p>
              </div>
              <span className="rounded-compact bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-ink">
                Stage 02 Preview
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-control border border-border bg-surface p-3">
                <p className="text-ink-muted">Branch Context</p>
                <p className="mt-1 font-heading text-sm font-bold text-ink">Kiyovu Terrace</p>
                <p className="mt-0.5 text-ink-muted">Dine-in · Takeaway · Delivery</p>
              </div>
              <div className="rounded-control border border-border bg-surface p-3">
                <p className="text-ink-muted">Menu Catalog</p>
                <p className="mt-1 font-heading text-sm font-bold text-ink">Published RWF</p>
                <p className="mt-0.5 text-ink-muted">Variants &amp; allergen flags</p>
              </div>
              <div className="col-span-2 rounded-control border border-border bg-surface p-3">
                <p className="font-semibold text-ink">Order State Pipeline</p>
                <p className="mt-1 text-ink-muted">
                  Submitted → Accepted → Preparing → Ready → Fulfilled → Completed
                </p>
              </div>
            </div>
          </div>
        }
      />

      {/* Available Now / Stage 01-02 */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Foundation & Operations"
            title="Core platform capabilities"
            description="We clearly distinguish Stage 01–02 foundational features from planned later-phase engagement capabilities."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AVAILABLE_CAPABILITIES.map((cap) => (
              <FeatureCard key={cap.title} {...cap} />
            ))}
          </div>
        </div>
      </section>

      {/* Planned Capabilities */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Roadmap Phases 3–4"
            title="Planned engagement & intelligence modules"
            description="These modules are defined in DH-01 / DH-09 and roll out progressively after operational validation and compliance sign-off."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PLANNED_CAPABILITIES.map((cap) => (
              <FeatureCard key={cap.title} {...cap} />
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding Workflow */}
      <section className="border-b border-border bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Onboarding Process"
            title="How your restaurant goes live (DH-15)"
            description="Structured rollout so staff feel confident before your first real guest order."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '1. Qualify & Plan', text: 'Review branches, service modes, and menu structure.' },
              { step: '2. Menu & QR Setup', text: 'Import RWF items, allergen notes, and revocable table QRs.' },
              { step: '3. Staff Dry-Run', text: 'Practice table sessions and kitchen transitions with synthetic orders.' },
              { step: '4. Monitored Pilot', text: 'Launch with real diners and review shift performance together.' },
            ].map((s) => (
              <div key={s.step} className="rounded-card border border-border bg-surface p-5">
                <h3 className="font-heading text-base font-bold text-ink">{s.step}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business Questions"
            title="Frequently asked questions for operators"
          />
          <FAQAccordion items={BUSINESS_FAQS} className="mt-8" />
        </div>
      </section>
    </PublicLayout>
  );
}
