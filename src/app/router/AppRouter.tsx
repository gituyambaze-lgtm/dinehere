import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { APP_CONFIG } from '@/config/env';
import { PublicLayout } from '@/layouts/PublicLayout';
import { MaintenancePage, NotFoundPage } from '@/pages/public/SystemStatusPages';

const HomePage = lazy(() => import('@/pages/public/HomePage').then((m) => ({ default: m.HomePage })));
const DiscoverPage = lazy(() => import('@/pages/public/DiscoverPage').then((m) => ({ default: m.DiscoverPage })));
const SearchPage = lazy(() => import('@/pages/public/SearchPage').then((m) => ({ default: m.SearchPage })));
const RestaurantProfilePage = lazy(() =>
  import('@/pages/public/RestaurantProfilePage').then((m) => ({ default: m.RestaurantProfilePage })),
);
const BranchSelectionPage = lazy(() =>
  import('@/pages/public/BranchSelectionPage').then((m) => ({ default: m.BranchSelectionPage })),
);
const BusinessPage = lazy(() => import('@/pages/public/BusinessPage').then((m) => ({ default: m.BusinessPage })));
const PricingPage = lazy(() => import('@/pages/public/PricingPage').then((m) => ({ default: m.PricingPage })));
const AboutPage = lazy(() => import('@/pages/public/AboutPage').then((m) => ({ default: m.AboutPage })));
const PartnershipsPage = lazy(() =>
  import('@/pages/public/PartnershipsPage').then((m) => ({ default: m.PartnershipsPage })),
);
const LegalCenterPage = lazy(() =>
  import('@/pages/public/LegalCenterPage').then((m) => ({ default: m.LegalCenterPage })),
);
const PolicyReaderPage = lazy(() =>
  import('@/pages/public/PolicyReaderPage').then((m) => ({ default: m.PolicyReaderPage })),
);
const LoginEntryPage = lazy(() =>
  import('@/pages/public/LoginEntryPage').then((m) => ({ default: m.LoginEntryPage })),
);

function RouteLoadingFallback() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <LoadingSkeleton variant="article" />
      </div>
    </PublicLayout>
  );
}

export function AppRouter() {
  if (APP_CONFIG.maintenanceMode) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<MaintenancePage />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/restaurants/:restaurantSlug" element={<RestaurantProfilePage />} />
          <Route path="/restaurants/:restaurantSlug/branches" element={<BranchSelectionPage />} />
          <Route
            path="/restaurants/:restaurantSlug/branches/:branchSlug"
            element={<BranchSelectionPage />}
          />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<AboutPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/legal" element={<LegalCenterPage />} />
          <Route path="/legal/:policySlug" element={<PolicyReaderPage />} />
          <Route
            path="/legal/archive/:policySlug/:version"
            element={<PolicyReaderPage isArchive />}
          />
          <Route path="/login" element={<LoginEntryPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
