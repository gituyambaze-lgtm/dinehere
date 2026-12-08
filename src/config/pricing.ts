import type { PlanAddOn, PricingFeature, SubscriptionPlan } from '@/types/domain';

export interface PricingConfiguration {
  status: 'pilot_preview' | 'official' | 'request_only';
  statusNotice: string;
  annualDiscountNote: string;
  currency: 'RWF';
  billingBasis: string;
  plans: SubscriptionPlan[];
  features: PricingFeature[];
  addOns: PlanAddOn[];
  securityBaselineNote: string;
}

/**
 * Centralized pricing configuration aligned with DH-04 and DH-13 proposed assumptions.
 * Clearly flagged as a Pilot Validation Preview — not a binding commercial offer.
 */
export const PRICING_CONFIG: PricingConfiguration = {
  status: 'pilot_preview',
  statusNotice:
    'Proposed pilot pricing in Rwandan Francs (RWF) per active branch. Figures below reflect internal commercial planning assumptions (DH-04 / DH-13) pending final commercial confirmation and pilot validation.',
  annualDiscountNote: 'Annual billing schedules are agreed per signed partner proposal.',
  currency: 'RWF',
  billingBasis: 'per branch / month (proposed)',
  securityBaselineNote:
    'Tenant data isolation, server-side authorization, least-privilege access controls, and privacy safeguards are included in every plan and are never gated behind higher tiers.',
  plans: [
    {
      id: 'core',
      slug: 'core',
      name: 'Core',
      description: 'Essential QR menus, branch context, and live staff order queues for single-location venues.',
      monthlyPriceMinor: 25000,
      annualMonthlyEquivalentMinor: null,
      currency: 'RWF',
      branchLimitLabel: '1 branch included (expandable per branch)',
      ctaLabel: 'Request Core Pilot',
      availabilityNote: 'Proposed Stage 01–02 pilot scope',
      highlights: [
        'Published digital menu with variants & allergen fields',
        'Revocable table & counter QR entry tokens',
        'Guest ordering without compulsory sign-up',
        'Live branch order queue & kitchen status workflow',
        'Basic operational reporting',
      ],
    },
    {
      id: 'growth',
      slug: 'growth',
      name: 'Growth',
      description: 'Adds consent-based customer relationships, loyalty ledgers, and welcome offers.',
      monthlyPriceMinor: 50000,
      annualMonthlyEquivalentMinor: null,
      currency: 'RWF',
      branchLimitLabel: 'Per branch; supports growing teams',
      isRecommended: true,
      ctaLabel: 'Request Growth Demo',
      availabilityNote: 'Includes Core + planned Phase 3 engagement tools',
      highlights: [
        'Everything in Core',
        'Consent-verified customer CRM & visit history',
        'Points & rewards ledger with atomic redemption',
        'Welcome offers & feedback collection',
        'Expanded branch operational analytics',
      ],
    },
    {
      id: 'pro',
      slug: 'pro',
      name: 'Pro',
      description: 'Multi-branch governance, role delegation, and automated retention workflows.',
      monthlyPriceMinor: 90000,
      annualMonthlyEquivalentMinor: null,
      currency: 'RWF',
      branchLimitLabel: 'Multi-branch oversight across locations',
      ctaLabel: 'Talk to Partnerships',
      availabilityNote: 'Includes Growth + planned Phase 4 automation',
      highlights: [
        'Everything in Growth',
        'Multi-branch catalog & price-override governance',
        'Granular branch staff role & permission delegation',
        'Consent-checked return-visit & birthday workflows',
        'Dedicated onboarding coordination',
      ],
    },
    {
      id: 'custom',
      slug: 'custom',
      name: 'Custom / Hospitality Group',
      description: 'Tailored rollout planning for larger restaurant groups and multi-venue operators.',
      monthlyPriceMinor: null,
      annualMonthlyEquivalentMinor: null,
      currency: 'RWF',
      branchLimitLabel: 'Custom branch & venue structure',
      ctaLabel: 'Contact Sales',
      availabilityNote: 'Scoped individually after technical & legal review',
      highlights: [
        'Multi-venue onboarding & menu ingestion support',
        'Custom staff training & dry-run coordination',
        'Integration scoping (POS, payment & fiscal gates)',
        'Custom data retention & compliance review',
      ],
    },
  ],
  features: [
    {
      id: 'tenant-isolation',
      label: 'Tenant isolation, RLS & server-side authorization',
      category: 'governance',
      includedIn: { core: true, growth: true, pro: true, custom: true },
    },
    {
      id: 'public-profile',
      label: 'Public restaurant profile & branch directory',
      category: 'core',
      includedIn: { core: true, growth: true, pro: true, custom: true },
    },
    {
      id: 'digital-menu',
      label: 'Digital menu with variants, modifiers & allergen status',
      category: 'core',
      includedIn: { core: true, growth: true, pro: true, custom: true },
    },
    {
      id: 'qr-context',
      label: 'Smart QR table & mode identification (SCRE)',
      category: 'core',
      includedIn: { core: true, growth: true, pro: true, custom: true },
    },
    {
      id: 'guest-ordering',
      label: 'Guest ordering without compulsory registration',
      category: 'core',
      includedIn: { core: true, growth: true, pro: true, custom: true },
    },
    {
      id: 'kitchen-queue',
      label: 'Staff order queue & Kitchen Display workflow (Phase 2)',
      category: 'operations',
      includedIn: { core: true, growth: true, pro: true, custom: true },
    },
    {
      id: 'crm-consent',
      label: 'Consent-based CRM & customer directory (Phase 3)',
      category: 'engagement',
      includedIn: { core: false, growth: true, pro: true, custom: true },
    },
    {
      id: 'loyalty-offers',
      label: 'Loyalty ledger & welcome offers (Phase 3)',
      category: 'engagement',
      includedIn: { core: false, growth: true, pro: true, custom: true },
    },
    {
      id: 'multi-branch-governance',
      label: 'Multi-branch consolidation & delegated staff roles',
      category: 'operations',
      includedIn: { core: 'Single branch', growth: 'Per branch', pro: true, custom: true },
    },
    {
      id: 'automation-workflows',
      label: 'Return-visit & birthday automation (Phase 4)',
      category: 'engagement',
      includedIn: { core: false, growth: false, pro: true, custom: true },
    },
    {
      id: 'custom-onboarding',
      label: 'Tailored integration & multi-venue rollout review',
      category: 'governance',
      includedIn: { core: false, growth: false, pro: false, custom: true },
    },
  ],
  addOns: [
    {
      id: 'ai-menu-assistant',
      name: 'AI Menu Assistant (Metered)',
      description:
        'Grounded menu Q&A using restaurant-approved catalog facts only. Metered usage caps apply; subject to data-residency approval.',
      monthlyPriceMinor: null,
      currency: 'RWF',
      availability: 'gated',
    },
    {
      id: 'messaging-bundle',
      name: 'Transactional & Consent Messaging (SMS / WhatsApp / Email)',
      description:
        'Pass-through or metered messaging allowances via approved providers, triggered only with valid customer consent.',
      monthlyPriceMinor: null,
      currency: 'RWF',
      availability: 'gated',
    },
    {
      id: 'qr-print-pack',
      name: 'Table QR Stand Design & Print Coordination',
      description:
        'Optional physical QR stand setup and dry-run verification during restaurant onboarding.',
      monthlyPriceMinor: null,
      currency: 'RWF',
      availability: 'available',
    },
  ],
};
