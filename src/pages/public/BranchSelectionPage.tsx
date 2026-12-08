import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { BranchCard } from '@/components/public/BranchCard';
import { ProductCard } from '@/components/public/ProductCard';
import { ImageGallery } from '@/components/shared/ImageGallery';
import { OpeningStatus } from '@/components/shared/OpeningStatus';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Icon } from '@/components/ui/Icon';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { SeoHead } from '@/components/ui/SeoHead';
import { useSmartContext } from '@/features/context/SmartContext';
import { useIdentity } from '@/features/identity/IdentityContext';
import { PublicLayout } from '@/layouts/PublicLayout';
import { computeBranchOpeningStatus, formatReadableTime } from '@/lib/hours';
import { getRestaurantBySlug } from '@/services/restaurantsService';
import type { BranchSummary, OrderingMode } from '@/types/domain';

export function BranchSelectionPage() {
  const { restaurantSlug = '', branchSlug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    context,
    selectRestaurantAndBranch,
    setSimulatedCartCount,
    cartStub,
  } = useSmartContext();
  const { establishGuestIdentity } = useIdentity();

  const [branchSearch, setBranchSearch] = useState('');
  const [selectedMode, setSelectedMode] = useState<OrderingMode>('dine_in');
  const [orderNotice, setOrderNotice] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['restaurant-branches', restaurantSlug],
    queryFn: ({ signal }) => getRestaurantBySlug(restaurantSlug, signal),
    enabled: Boolean(restaurantSlug),
  });

  const restaurant = data?.restaurant ?? null;

  const filteredBranches = useMemo(() => {
    if (!restaurant) return [];
    const q = branchSearch.trim().toLowerCase();
    if (!q) return restaurant.branches;
    return restaurant.branches.filter((b) =>
      `${b.name} ${b.neighborhood} ${b.city} ${b.address}`.toLowerCase().includes(q),
    );
  }, [restaurant, branchSearch]);

  // Resolve branch automatically from URL branchSlug, QR hint, or saved context
  const activeBranch: BranchSummary | null = useMemo(() => {
    if (!restaurant || restaurant.branches.length === 0) return null;
    if (branchSlug) {
      return restaurant.branches.find((b) => b.slug === branchSlug) ?? null;
    }
    const qrBranchCode = searchParams.get('branch');
    if (qrBranchCode) {
      const qrMatch = restaurant.branches.find(
        (b) => b.slug === qrBranchCode || b.code.toLowerCase() === qrBranchCode.toLowerCase(),
      );
      if (qrMatch) return qrMatch;
    }
    if (context.restaurantId === restaurant.id && context.branchId) {
      const ctxMatch = restaurant.branches.find((b) => b.id === context.branchId);
      if (ctxMatch) return ctxMatch;
    }
    return restaurant.branches[0] ?? null;
  }, [restaurant, branchSlug, searchParams, context.restaurantId, context.branchId]);

  useEffect(() => {
    if (!restaurant || !activeBranch) return;
    if (activeBranch.enabledModes.length > 0 && !activeBranch.enabledModes.includes(selectedMode)) {
      setSelectedMode(activeBranch.enabledModes[0]!);
    }
  }, [restaurant, activeBranch, selectedMode]);

  const handleSelectBranch = (branch: BranchSummary) => {
    if (!restaurant) return;
    const outcome = selectRestaurantAndBranch({
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      restaurantName: restaurant.name,
      branchId: branch.id,
      branchSlug: branch.slug,
      branchName: branch.name,
      orderingMode: branch.enabledModes[0] ?? 'dine_in',
      source: 'manual',
    });
    if (outcome.switched) {
      navigate(`/restaurants/${restaurant.slug}/branches/${branch.slug}`);
    }
  };

  const handleOrderFromBranch = () => {
    if (!restaurant || !activeBranch) return;
    establishGuestIdentity();
    const res = selectRestaurantAndBranch({
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      restaurantName: restaurant.name,
      branchId: activeBranch.id,
      branchSlug: activeBranch.slug,
      branchName: activeBranch.name,
      orderingMode: selectedMode,
      source: searchParams.get('qr') ? 'qr_token' : 'url',
    });

    if (res.switched) {
      setOrderNotice(
        `Context resolved to ${activeBranch.name} (${selectedMode.replace('_', '-')}). Guest browsing ready; opening a live table session still requires staff authorization on-site.`,
      );
    }
  };

  if (isLoading) {
    return (
      <PublicLayout breadcrumbs={[{ label: 'Discover', to: '/discover' }, { label: 'Branches' }]}>
        <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
          <LoadingSkeleton variant="article" />
        </div>
      </PublicLayout>
    );
  }

  if (isError) {
    return (
      <PublicLayout breadcrumbs={[{ label: 'Discover', to: '/discover' }, { label: 'Error' }]}>
        <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
          <ErrorState onRetry={() => refetch()} />
        </div>
      </PublicLayout>
    );
  }

  if (!restaurant || (branchSlug && !activeBranch)) {
    return (
      <PublicLayout breadcrumbs={[{ label: 'Discover', to: '/discover' }, { label: 'Branch Not Found' }]}>
        <SeoHead
          title="Branch Not Found"
          description="The requested restaurant branch could not be found."
          canonicalPath={`/restaurants/${restaurantSlug}/branches`}
          noIndex
        />
        <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
          <EmptyState
            icon="branch"
            title="Restaurant branch not found"
            description="Check the branch URL or choose an active branch from the restaurant profile."
            action={
              <Link to={restaurant ? `/restaurants/${restaurant.slug}` : '/discover'}>
                <Button variant="primary">
                  {restaurant ? `Back to ${restaurant.name}` : 'Back to Discover'}
                </Button>
              </Link>
            }
          />
        </div>
      </PublicLayout>
    );
  }

  const branchStatus = activeBranch ? computeBranchOpeningStatus(activeBranch) : null;
  const branchProducts = restaurant.products.filter((prod) =>
    prod.variants.some((v) => v.isAvailable && v.availableModes.includes(selectedMode)),
  );

  return (
    <PublicLayout
      showContextStrip
      breadcrumbs={[
        { label: 'Discover', to: '/discover' },
        { label: restaurant.name, to: `/restaurants/${restaurant.slug}` },
        { label: activeBranch ? activeBranch.name : 'Branches' },
      ]}
    >
      <SeoHead
        title={`${restaurant.name} — ${activeBranch ? activeBranch.name : 'Branches'}`}
        description={`Select a branch for ${restaurant.name}, verify opening hours, supported ordering modes, and branch menu availability.`}
        canonicalPath={
          branchSlug
            ? `/restaurants/${restaurant.slug}/branches/${branchSlug}`
            : `/restaurants/${restaurant.slug}/branches`
        }
        noIndex={restaurant.isFixture}
      />

      <section className="border-b border-border bg-surface py-8">
        <div className="mx-auto max-w-content space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link
                to={`/restaurants/${restaurant.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
              >
                <Icon name="arrowLeft" size="xs" />
                <span>Back to {restaurant.name}</span>
              </Link>
              <h1 className="dh-h1 mt-1">{restaurant.name} — Branch Directory</h1>
            </div>

            {activeBranch && (
              <div className="flex flex-wrap items-center gap-2">
                {cartStub.itemCount === 0 && restaurant.branches.length > 1 && (
                  <Button
                    variant="tertiary"
                    size="sm"
                    onClick={() => setSimulatedCartCount(activeBranch.id, activeBranch.name, 1)}
                  >
                    Simulate active branch cart (test switch warning)
                  </Button>
                )}
              </div>
            )}
          </div>

          <div
            role="note"
            className="flex items-start gap-2.5 rounded-control border border-border bg-surface-elevated p-3 text-xs text-ink-muted"
          >
            <Icon name="shield" size="sm" className="mt-0.5 shrink-0 text-brand-orange" />
            <span>
              Opening a branch URL or scanning a copied QR code resolves restaurant and branch
              context only—it never proves physical presence or grants access to another diner’s
              session.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-surface-elevated py-8 sm:py-10">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left sidebar: branch list & search */}
          <div className="space-y-4 lg:col-span-4">
            <div>
              <label htmlFor="branch-search-input" className="sr-only">
                Search branches
              </label>
              <div className="relative">
                <Icon
                  name="search"
                  size="sm"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                />
                <input
                  id="branch-search-input"
                  type="search"
                  value={branchSearch}
                  onChange={(e) => setBranchSearch(e.target.value)}
                  placeholder="Search branch or neighborhood..."
                  className="min-h-[42px] w-full rounded-control border border-border bg-surface pl-9 pr-3 text-sm text-ink"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredBranches.map((branch) => (
                <BranchCard
                  key={branch.id}
                  branch={branch}
                  restaurantSlug={restaurant.slug}
                  isSelected={activeBranch?.id === branch.id}
                  onSelect={handleSelectBranch}
                />
              ))}
            </div>
          </div>

          {/* Right detail panel */}
          {activeBranch && branchStatus && (
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-card border border-border bg-surface p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent-text">
                      Branch {activeBranch.code}
                    </p>
                    <h2 className="dh-h2 mt-0.5">{activeBranch.name}</h2>
                    <p className="mt-1 text-sm text-ink-muted">{activeBranch.address}</p>
                  </div>
                  <OpeningStatus
                    isOpen={branchStatus.isOpen}
                    label={branchStatus.label}
                    detail={branchStatus.detail}
                    isIndeterminate={branchStatus.isIndeterminate}
                  />
                </div>

                {activeBranch.photos.length > 0 && <ImageGallery images={activeBranch.photos} />}

                {/* Mode selector & order CTA */}
                <div className="flex flex-col gap-4 rounded-card border border-border bg-surface-elevated p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-ink">Select Ordering Mode</p>
                    <div className="flex flex-wrap gap-2">
                      {activeBranch.enabledModes.map((mode) => (
                        <Button
                          key={mode}
                          variant={selectedMode === mode ? 'primary' : 'secondary'}
                          size="sm"
                          onClick={() => setSelectedMode(mode)}
                        >
                          {mode === 'dine_in'
                            ? 'Dine-in'
                            : mode === 'takeaway'
                              ? 'Takeaway'
                              : 'Delivery'}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button variant="primary" size="lg" onClick={handleOrderFromBranch}>
                    <span>Order from {activeBranch.name}</span>
                    <Icon name="arrowRight" size="sm" />
                  </Button>
                </div>

                {orderNotice && (
                  <p
                    role="status"
                    className="rounded-control border border-brand-orange bg-surface-warm p-3 text-xs font-medium text-ink"
                  >
                    {orderNotice}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-6 border-t border-border pt-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <h3 className="font-heading text-sm font-bold text-ink">
                      Branch Hours ({activeBranch.timezone})
                    </h3>
                    <dl className="space-y-1.5 text-xs">
                      {activeBranch.operatingHours.map((h) => (
                        <div key={h.dayOfWeek} className="flex justify-between">
                          <dt className="text-ink-muted">{h.dayLabel}</dt>
                          <dd className="font-medium text-ink tabular-nums">
                            {h.isClosed
                              ? 'Closed'
                              : `${formatReadableTime(h.openTime)} – ${formatReadableTime(h.closeTime)}`}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <h3 className="font-heading text-sm font-bold text-ink">
                        Amenities &amp; Accessibility
                      </h3>
                      <ul className="mt-2 space-y-1 text-ink-muted">
                        {activeBranch.amenities.map((a) => (
                          <li key={a} className="flex items-center gap-1.5">
                            <Icon name="check" size="xs" className="text-brand-orange" />
                            <span>{a}</span>
                          </li>
                        ))}
                        {activeBranch.accessibilityFeatures.map((a) => (
                          <li key={a} className="flex items-center gap-1.5">
                            <Icon name="shieldCheck" size="xs" className="text-brand-orange" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {typeof activeBranch.latitude === 'number' &&
                      typeof activeBranch.longitude === 'number' && (
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${activeBranch.latitude}&mlon=${activeBranch.longitude}#map=16/${activeBranch.latitude}/${activeBranch.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-2"
                        >
                          <Icon name="directions" size="xs" className="text-brand-orange" />
                          <span>Get directions</span>
                        </a>
                      )}
                  </div>
                </div>
              </div>

              {/* Branch-available products */}
              <div className="space-y-4">
                <h3 className="dh-h3">
                  Available in {selectedMode.replace('_', '-')} mode ({branchProducts.length})
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {branchProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      activeMode={selectedMode}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
