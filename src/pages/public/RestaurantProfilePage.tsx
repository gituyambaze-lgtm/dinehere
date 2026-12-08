import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BranchCard } from '@/components/public/BranchCard';
import { CategoryChip } from '@/components/public/CategoryChip';
import { ProductCard } from '@/components/public/ProductCard';
import { ServiceModeSelector } from '@/components/public/ServiceModeSelector';
import { ImageGallery } from '@/components/shared/ImageGallery';
import { OpeningStatus } from '@/components/shared/OpeningStatus';
import { RatingDisplay } from '@/components/shared/RatingDisplay';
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
import { sanitizeText } from '@/lib/sanitize';
import { getRestaurantBySlug } from '@/services/restaurantsService';
import type { MenuProduct, OrderingMode } from '@/types/domain';

type ProfileTab = 'menu' | 'branches' | 'about' | 'reviews' | 'gallery' | 'info';

export function RestaurantProfilePage() {
  const { restaurantSlug = '' } = useParams();
  const { isFavorite, toggleFavorite, recordRecentlyViewed, selectRestaurantAndBranch } =
    useSmartContext();
  const { establishGuestIdentity } = useIdentity();

  const [activeTab, setActiveTab] = useState<ProfileTab>('menu');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeMode, setActiveMode] = useState<OrderingMode | undefined>(undefined);
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const [orderPreviewNotice, setOrderPreviewNotice] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['restaurant-profile', restaurantSlug],
    queryFn: ({ signal }) => getRestaurantBySlug(restaurantSlug, signal),
    enabled: Boolean(restaurantSlug),
  });

  const restaurant = data?.restaurant ?? null;

  useEffect(() => {
    if (restaurant) {
      recordRecentlyViewed(restaurant.slug);
    }
  }, [restaurant, recordRecentlyViewed]);

  const primaryBranch = useMemo(
    () => restaurant?.branches.find((b) => b.isActive) ?? restaurant?.branches[0] ?? null,
    [restaurant],
  );

  const opening = useMemo(
    () =>
      primaryBranch
        ? computeBranchOpeningStatus(primaryBranch)
        : { isOpen: false, label: 'Hours unavailable', detail: '', isIndeterminate: true },
    [primaryBranch],
  );

  const filteredProducts = useMemo(() => {
    if (!restaurant) return [];
    return restaurant.products.filter((prod) => {
      if (selectedCategory !== 'all' && prod.categoryId !== selectedCategory) return false;
      if (activeMode) {
        const hasModeVariant = prod.variants.some(
          (v) => v.isAvailable && v.availableModes.includes(activeMode),
        );
        if (!hasModeVariant) return false;
      }
      return true;
    });
  }, [restaurant, selectedCategory, activeMode]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share && restaurant) {
        await navigator.share({ title: restaurant.name, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareMessage('Profile link copied to clipboard.');
        window.setTimeout(() => setShareMessage(null), 3000);
      }
    } catch {
      // User cancelled share
    }
  };

  const handleOrderPreview = (product: MenuProduct, variantId: string) => {
    if (!restaurant || !primaryBranch) return;
    establishGuestIdentity();
    selectRestaurantAndBranch({
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      restaurantName: restaurant.name,
      branchId: primaryBranch.id,
      branchSlug: primaryBranch.slug,
      branchName: primaryBranch.name,
      orderingMode: activeMode ?? primaryBranch.enabledModes[0] ?? 'dine_in',
      source: 'url',
    });
    const variant = product.variants.find((v) => v.id === variantId);
    setOrderPreviewNotice(
      `Selected ${product.name} (${variant?.name ?? 'Standard'}) for ${primaryBranch.name} as a guest without account registration. Live cart submission activates in Stage 02.`,
    );
  };

  if (isLoading) {
    return (
      <PublicLayout breadcrumbs={[{ label: 'Discover', to: '/discover' }, { label: 'Loading...' }]}>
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

  if (!restaurant) {
    return (
      <PublicLayout breadcrumbs={[{ label: 'Discover', to: '/discover' }, { label: 'Not Found' }]}>
        <SeoHead
          title="Restaurant Not Found"
          description="This restaurant profile is unavailable or has not been published."
          canonicalPath={`/restaurants/${restaurantSlug}`}
          noIndex
        />
        <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
          <EmptyState
            icon="business"
            title="Restaurant profile unavailable"
            description="This restaurant may have been unpublished, renamed, or the link is invalid."
            action={
              <Link to="/discover">
                <Button variant="primary">Browse Published Restaurants</Button>
              </Link>
            }
          />
        </div>
      </PublicLayout>
    );
  }

  const favorited = isFavorite(restaurant.id);

  return (
    <PublicLayout
      showContextStrip
      breadcrumbs={[
        { label: 'Discover', to: '/discover' },
        { label: restaurant.name },
      ]}
    >
      <SeoHead
        title={`${restaurant.name} — Menu & Branches`}
        description={sanitizeText(restaurant.description)}
        canonicalPath={`/restaurants/${restaurant.slug}`}
        noIndex={restaurant.isFixture}
        jsonLd={
          !restaurant.isFixture
            ? {
                '@context': 'https://schema.org',
                '@type': 'Restaurant',
                name: restaurant.name,
                servesCuisine: restaurant.cuisines,
                priceRange: restaurant.priceTier,
              }
            : undefined
        }
      />

      {/* Cover & Identity Header */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-content px-4 py-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-card border border-border bg-surface-muted">
            <img
              src={restaurant.coverImage.url}
              alt={restaurant.coverImage.alt}
              className="h-48 w-full object-cover sm:h-64 lg:h-72"
            />
            {restaurant.isFixture && (
              <span className="absolute left-4 top-4 rounded-compact border border-border bg-surface/95 px-2.5 py-1 text-xs font-semibold text-ink">
                Stage 01 Development Fixture
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-4">
              {restaurant.logoImage ? (
                <img
                  src={restaurant.logoImage.url}
                  alt={restaurant.logoImage.alt}
                  className="h-16 w-16 rounded-card border border-border object-cover sm:h-20 sm:w-20"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-card border border-border bg-surface-warm text-brand-orange sm:h-20 sm:w-20">
                  <Icon name="business" size="xl" />
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="dh-h1">{restaurant.name}</h1>
                  {restaurant.verificationStatus === 'verified' && (
                    <span className="inline-flex items-center gap-1 rounded-compact bg-primary px-2 py-0.5 text-xs font-semibold text-primary-ink">
                      <Icon name="shieldCheck" size="xs" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                <p className="text-sm text-ink-muted">
                  {restaurant.cuisines.join(' · ')} · {restaurant.priceTier} ·{' '}
                  {restaurant.branches.length}{' '}
                  {restaurant.branches.length === 1 ? 'branch' : 'branches'}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <OpeningStatus
                    isOpen={opening.isOpen}
                    label={opening.label}
                    detail={opening.detail}
                    isIndeterminate={opening.isIndeterminate}
                  />
                  <RatingDisplay reviews={restaurant.reviews} />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link to={`/restaurants/${restaurant.slug}/branches`}>
                <Button variant="primary">
                  <Icon name="branch" size="sm" />
                  <span>Select Branch &amp; Order</span>
                </Button>
              </Link>
              <Button
                variant="secondary"
                onClick={() => toggleFavorite(restaurant.id)}
                aria-pressed={favorited}
                aria-label={favorited ? 'Remove from favorites' : 'Save to favorites'}
              >
                <Icon name="favorite" size="sm" className={favorited ? 'text-brand-orange' : ''} />
                <span>{favorited ? 'Saved' : 'Save'}</span>
              </Button>
              <Button variant="secondary" onClick={handleShare} aria-label="Share restaurant profile">
                <Icon name="share" size="sm" />
                <span>Share</span>
              </Button>
            </div>
          </div>

          {shareMessage && (
            <p role="status" className="mt-3 text-xs font-semibold text-accent-text">
              {shareMessage}
            </p>
          )}

          {orderPreviewNotice && (
            <div
              role="status"
              className="mt-4 flex items-start justify-between gap-3 rounded-card border border-brand-orange bg-surface-warm p-3.5 text-xs text-ink"
            >
              <span>{orderPreviewNotice}</span>
              <button
                type="button"
                onClick={() => setOrderPreviewNotice(null)}
                aria-label="Dismiss notice"
                className="rounded-compact p-1 hover:bg-surface-muted"
              >
                <Icon name="close" size="xs" />
              </button>
            </div>
          )}

          {/* Profile Tabs */}
          <div
            role="tablist"
            aria-label="Restaurant sections"
            className="mt-6 flex gap-1 overflow-x-auto border-t border-border pt-3"
          >
            {(
              [
                { id: 'menu', label: 'Menu', icon: 'menuBook' },
                { id: 'branches', label: `Branches (${restaurant.branches.length})`, icon: 'branch' },
                { id: 'about', label: 'About', icon: 'info' },
                { id: 'reviews', label: `Reviews (${restaurant.reviews.length})`, icon: 'star' },
                { id: 'gallery', label: 'Gallery', icon: 'grid' },
                { id: 'info', label: 'Information', icon: 'clock' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={
                    active
                      ? 'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-control bg-primary px-3.5 py-2 text-xs font-semibold text-primary-ink'
                      : 'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-control px-3.5 py-2 text-xs font-medium text-ink-muted hover:bg-surface-muted hover:text-ink'
                  }
                >
                  <Icon name={tab.icon} size="sm" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="bg-surface-elevated py-8 sm:py-10">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          {activeTab === 'menu' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  <CategoryChip
                    label="All Categories"
                    selected={selectedCategory === 'all'}
                    onClick={() => setSelectedCategory('all')}
                  />
                  {restaurant.categories.map((cat) => (
                    <CategoryChip
                      key={cat.id}
                      label={cat.name}
                      selected={selectedCategory === cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                    />
                  ))}
                </div>

                <ServiceModeSelector
                  value={activeMode}
                  onChange={setActiveMode}
                  availableModes={restaurant.enabledModes}
                />
              </div>

              {filteredProducts.length === 0 ? (
                <EmptyState
                  icon="menuBook"
                  title="No menu items match this filter"
                  description="Try switching category or selecting all ordering modes."
                />
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      activeMode={activeMode}
                      onSelectForOrder={handleOrderPreview}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'branches' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="dh-h3">Available Branches</h2>
                <Link
                  to={`/restaurants/${restaurant.slug}/branches`}
                  className="text-sm font-semibold text-accent-text underline underline-offset-2"
                >
                  Open full branch selector
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {restaurant.branches.map((branch) => (
                  <BranchCard key={branch.id} branch={branch} restaurantSlug={restaurant.slug} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="rounded-card border border-border bg-surface p-6 space-y-4">
              <h2 className="dh-h3">About {restaurant.name}</h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {sanitizeText(restaurant.description)}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {restaurant.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-compact border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="rounded-card border border-border bg-surface p-6">
              {restaurant.reviews.length === 0 ? (
                <EmptyState
                  icon="star"
                  title="No verified diner reviews yet"
                  description="DineHere publishes only genuine feedback from completed visits and never fabricates ratings or reviews."
                />
              ) : (
                <div className="space-y-4">
                  {restaurant.reviews.map((rev) => (
                    <article key={rev.id} className="border-b border-border pb-4 last:border-b-0">
                      <p className="font-semibold text-ink">{rev.authorLabel}</p>
                      <p className="text-xs text-ink-muted">{rev.comment}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'gallery' && <ImageGallery images={restaurant.gallery} />}

          {activeTab === 'info' && primaryBranch && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-card border border-border bg-surface p-6 space-y-3">
                <h2 className="dh-h4">Opening Hours ({primaryBranch.timezone})</h2>
                <dl className="space-y-2 text-sm">
                  {primaryBranch.operatingHours.map((h) => (
                    <div key={h.dayOfWeek} className="flex justify-between border-b border-border pb-1.5">
                      <dt className="font-medium text-ink">{h.dayLabel}</dt>
                      <dd className="text-ink-muted tabular-nums">
                        {h.isClosed
                          ? 'Closed'
                          : `${formatReadableTime(h.openTime)} – ${formatReadableTime(h.closeTime)}`}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-card border border-border bg-surface p-6 space-y-3">
                <h2 className="dh-h4">Primary Branch Location &amp; Capabilities</h2>
                <p className="text-sm text-ink-muted">{primaryBranch.address}</p>
                <p className="text-xs text-ink-muted">
                  Supported ordering modes:{' '}
                  {primaryBranch.enabledModes
                    .map((m) => (m === 'dine_in' ? 'Dine-in' : m === 'takeaway' ? 'Takeaway' : 'Delivery'))
                    .join(', ')}
                </p>
                <p className="text-xs text-ink-muted">
                  Table reservations: Not enabled on this profile.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
