export type OrderingMode = 'dine_in' | 'takeaway' | 'delivery';

export type IdentityLevel = 'public_visitor' | 'authenticated_guest' | 'registered_customer';

export type VerificationStatus = 'unverified' | 'verified';

export type PublicationStatus = 'draft' | 'in_review' | 'published' | 'superseded';

export type AllergenStatus = 'verified' | 'contains' | 'free_of' | 'unknown';

export type CurrencyCode = 'RWF';

export interface OperatingHourEntry {
  dayOfWeek: number; // 0 = Sunday .. 6 = Saturday
  dayLabel: string;
  openTime: string; // HH:mm in Africa/Kigali
  closeTime: string; // HH:mm in Africa/Kigali
  isClosed: boolean;
}

export interface ExceptionalClosure {
  date: string; // YYYY-MM-DD
  reason: string;
  isClosed: boolean;
  openTime?: string;
  closeTime?: string;
}

export interface BranchSummary {
  id: string;
  restaurantId: string;
  code: string;
  slug: string;
  name: string;
  city: string;
  neighborhood: string;
  address: string;
  timezone: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  email?: string;
  enabledModes: OrderingMode[];
  operatingHours: OperatingHourEntry[];
  exceptionalClosures: ExceptionalClosure[];
  amenities: string[];
  accessibilityFeatures: string[];
  photos: MediaItem[];
  isActive: boolean;
  isFixture?: boolean;
}

export interface MediaItem {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  code: string;
  name: string;
  priceMinor: number; // integer RWF
  currency: CurrencyCode;
  availableModes: OrderingMode[];
  isAvailable: boolean;
}

export interface MenuProduct {
  id: string;
  code: string;
  categoryId: string;
  name: string;
  description: string;
  ingredients?: string[];
  allergenNote: string;
  allergenStatus: AllergenStatus;
  prepMinutes?: number;
  image?: MediaItem;
  isFeatured: boolean;
  dietaryTags: string[];
  variants: ProductVariant[];
}

export interface PublicReview {
  id: string;
  authorLabel: string;
  rating: number;
  comment: string;
  createdAt: string;
  isVerifiedOrder: boolean;
}

export interface PublicRestaurant {
  id: string;
  code: string;
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  cuisines: string[];
  priceTier: '$' | '$$' | '$$$' | '$$$$';
  averagePriceMinor?: number;
  verificationStatus: VerificationStatus;
  coverImage: MediaItem;
  logoImage?: MediaItem;
  gallery: MediaItem[];
  city: string;
  neighborhood: string;
  enabledModes: OrderingMode[];
  dietaryTags: string[];
  branches: BranchSummary[];
  categories: MenuCategory[];
  products: MenuProduct[];
  reviews: PublicReview[];
  supportsReservations: boolean; // Always false unless genuinely enabled
  isPublished: boolean;
  isFixture: boolean;
  updatedAt: string;
}

export interface PricingFeature {
  id: string;
  label: string;
  category: 'core' | 'operations' | 'engagement' | 'governance';
  includedIn: Record<string, boolean | string>;
}

export interface SubscriptionPlan {
  id: string;
  slug: string;
  name: string;
  description: string;
  monthlyPriceMinor: number | null; // null = custom / request pricing
  annualMonthlyEquivalentMinor: number | null;
  currency: CurrencyCode;
  branchLimitLabel: string;
  isRecommended?: boolean;
  ctaLabel: string;
  highlights: string[];
  availabilityNote: string;
}

export interface PlanAddOn {
  id: string;
  name: string;
  description: string;
  monthlyPriceMinor: number | null;
  currency: CurrencyCode;
  availability: 'available' | 'gated' | 'planned';
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LegalDocumentVersion {
  id: string;
  policySlug: string;
  title: string;
  shortTitle: string;
  description: string;
  version: string;
  status: PublicationStatus;
  effectiveDate: string | null;
  publishedAt: string | null;
  lastUpdatedAt: string;
  readingTimeMinutes: number;
  iconName: 'document' | 'shield' | 'cookie' | 'shieldCheck' | 'card' | 'lock' | 'business' | 'legal' | 'info';
  heroImage?: string;
  isDraftPlaceholder: boolean;
  sections: LegalSection[];
  relatedSlugs: string[];
}

export interface CookiePreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  policyVersion: string;
  updatedAt: string;
}

export interface SmartContextState {
  restaurantId: string | null;
  restaurantSlug: string | null;
  restaurantName: string | null;
  branchId: string | null;
  branchSlug: string | null;
  branchName: string | null;
  tableId: string | null;
  tableLabel: string | null;
  orderingMode: OrderingMode | null;
  identityLevel: IdentityLevel;
  guestSessionActive: boolean;
  diningSessionAuthorized: boolean;
  currency: CurrencyCode;
  resolutionSource: 'default' | 'url' | 'qr_token' | 'manual';
  lastResolvedAt: string;
}
