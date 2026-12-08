export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; description: string; to: string }[];
}

export const PUBLIC_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Discover', to: '/discover' },
  { label: 'How It Works', to: '/how-it-works' },
  {
    label: 'For Restaurants',
    to: '/business',
    children: [
      {
        label: 'DineHere for Businesses',
        description: 'Explore digital menus, smart QR context, and kitchen workflows.',
        to: '/business',
      },
      {
        label: 'Pricing & Plans',
        description: 'Review proposed per-branch plans and capabilities.',
        to: '/pricing',
      },
      {
        label: 'Partnerships & Demo',
        description: 'Request a walkthrough or pilot onboarding inquiry.',
        to: '/partnerships',
      },
    ],
  },
  { label: 'Pricing', to: '/pricing' },
];

export const FOOTER_LINK_GROUPS = [
  {
    title: 'Product',
    links: [
      { label: 'Home', to: '/' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'About DineHere', to: '/about' },
      { label: 'Pricing & Plans', to: '/pricing' },
    ],
  },
  {
    title: 'For Diners',
    links: [
      { label: 'Discover Restaurants', to: '/discover' },
      { label: 'Search & Filters', to: '/search' },
      { label: 'Browse Kigali Dining', to: '/search?city=Kigali' },
    ],
  },
  {
    title: 'For Restaurants',
    links: [
      { label: 'DineHere for Businesses', to: '/business' },
      { label: 'Request a Demo', to: '/partnerships' },
      { label: 'Pilot Onboarding Guide', to: '/partnerships#demo-process' },
    ],
  },
  {
    title: 'Legal & Privacy',
    links: [
      { label: 'Legal Center', to: '/legal' },
      { label: 'Terms of Service', to: '/legal/terms-of-service' },
      { label: 'Privacy Policy', to: '/legal/privacy-policy' },
      { label: 'Cookie Policy', to: '/legal/cookie-policy' },
      { label: 'Data Rights Requests', to: '/legal/data-rights' },
    ],
  },
] as const;

/**
 * Reserved platform path segments that must never collide with future short restaurant slugs (DH-01/DH-06).
 */
export const RESERVED_PATH_SEGMENTS = new Set([
  'admin',
  'api',
  'app',
  'auth',
  'business',
  'discover',
  'help',
  'how-it-works',
  'about',
  'kitchen',
  'legal',
  'login',
  'maintenance',
  'o',
  'partnerships',
  'pricing',
  'r',
  'restaurants',
  'search',
  'staff',
  't',
]);
