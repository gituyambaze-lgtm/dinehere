import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CategoryChip } from '@/components/public/CategoryChip';
import { LocationSelector } from '@/components/public/LocationSelector';
import { RestaurantCard } from '@/components/public/RestaurantCard';
import { RestaurantMapPanel } from '@/components/public/RestaurantMapPanel';
import { SearchBar } from '@/components/public/SearchBar';
import { ServiceModeSelector } from '@/components/public/ServiceModeSelector';
import { Pagination } from '@/components/shared/Pagination';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Icon } from '@/components/ui/Icon';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { SeoHead } from '@/components/ui/SeoHead';
import { useSmartContext } from '@/features/context/SmartContext';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AVAILABLE_CUISINES } from '@/services/fixtures/restaurants';
import { searchRestaurants, type UserCoordinates } from '@/services/restaurantsService';
import type { OrderingMode } from '@/types/domain';

export function DiscoverPage() {
  const navigate = useNavigate();
  const { favorites, recentlyViewedSlugs } = useSmartContext();

  const [queryText, setQueryText] = useState('');
  const [city, setCity] = useState('');
  const [mode, setMode] = useState<OrderingMode | undefined>(undefined);
  const [cuisine, setCuisine] = useState('');
  const [openNow, setOpenNow] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'distance'>('relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [page, setPage] = useState(1);
  const [userCoords, setUserCoords] = useState<UserCoordinates | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['discover', queryText, city, mode, cuisine, openNow, sortBy, page, userCoords],
    queryFn: ({ signal }) =>
      searchRestaurants(
        {
          q: queryText,
          city,
          mode,
          cuisine,
          openNow,
          sort: sortBy,
          page,
        },
        userCoords,
        signal,
      ),
  });

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setLocationNotice('Geolocation is unavailable in this browser. Please select a city manually.');
      return;
    }
    setIsLocating(true);
    setLocationNotice(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setSortBy('distance');
        setIsLocating(false);
        setLocationNotice('Using your current coordinates to sort nearby restaurants.');
      },
      () => {
        setIsLocating(false);
        setLocationNotice(
          'Location permission was declined. You can continue browsing by selecting a city manually.',
        );
      },
      { timeout: 8000 },
    );
  };

  const handleSubmitSearch = () => {
    const params = new URLSearchParams();
    if (queryText.trim()) params.set('q', queryText.trim());
    if (city) params.set('city', city);
    if (mode) params.set('mode', mode);
    if (cuisine) params.set('cuisine', cuisine);
    if (openNow) params.set('openNow', 'true');
    navigate(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const visibleItems =
    onlyFavorites && data
      ? data.items.filter((item) => favorites.includes(item.restaurant.id))
      : data?.items ?? [];

  const recentlyViewedItems = (data?.items ?? []).filter((item) =>
    recentlyViewedSlugs.includes(item.restaurant.slug),
  );

  return (
    <PublicLayout breadcrumbs={[{ label: 'Discover Restaurants' }]}>
      <SeoHead
        title="Discover Restaurants in Rwanda"
        description="Find restaurants for dine-in, takeaway, and delivery across Kigali and Rwanda. Browse digital menus and branch hours."
        canonicalPath="/discover"
      />

      {/* Discovery Hero + Search */}
      <section className="border-b border-border bg-surface py-10 sm:py-12">
        <div className="mx-auto max-w-content space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2">
            <h1 className="dh-h1">Discover restaurants near you</h1>
            <p className="text-base text-ink-muted">
              Search by restaurant, dish, or cuisine across Rwanda — browse digital menus without
              creating an account.
            </p>
          </div>

          <SearchBar
            value={queryText}
            onChange={(v) => {
              setQueryText(v);
              setPage(1);
            }}
            onSubmit={handleSubmitSearch}
            locationSlot={
              <LocationSelector
                value={city}
                onChange={(nextCity) => {
                  setCity(nextCity);
                  setPage(1);
                }}
                onRequestCurrentLocation={handleRequestLocation}
                isLocating={isLocating}
                hasCoordinates={Boolean(userCoords)}
              />
            }
          />

          {locationNotice && (
            <p role="status" className="text-xs text-ink-muted">
              <Icon name="info" size="xs" className="mr-1 inline text-brand-orange" />
              {locationNotice}
            </p>
          )}

          {/* Mode & quick filter chips */}
          <div className="flex flex-wrap items-center gap-2">
            <ServiceModeSelector
              value={mode}
              onChange={(next) => {
                setMode(next);
                setPage(1);
              }}
            />
            <CategoryChip
              label="Open Now"
              icon="clock"
              selected={openNow}
              onClick={() => {
                setOpenNow((v) => !v);
                setPage(1);
              }}
            />
            <CategoryChip
              label={`Favorites (${favorites.length})`}
              icon="favorite"
              selected={onlyFavorites}
              onClick={() => setOnlyFavorites((v) => !v)}
            />
            <Link
              to="/search"
              className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-control border border-border px-3 text-xs font-semibold text-ink hover:bg-surface-muted"
            >
              <Icon name="sliders" size="sm" />
              <span>Advanced Search</span>
            </Link>
          </div>

          {/* Cuisine Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1" aria-label="Explore by cuisine">
            <CategoryChip
              label="All Cuisines"
              selected={!cuisine}
              onClick={() => {
                setCuisine('');
                setPage(1);
              }}
            />
            {AVAILABLE_CUISINES.map((c) => (
              <CategoryChip
                key={c}
                label={c}
                selected={cuisine === c}
                onClick={() => {
                  setCuisine((prev) => (prev === c ? '' : c));
                  setPage(1);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main Results */}
      <section className="bg-surface-elevated py-10 sm:py-12">
        <div className="mx-auto max-w-content space-y-8 px-4 sm:px-6 lg:px-8">
          {data?.dataSource === 'dev_fixtures' && (
            <div
              role="note"
              className="flex items-center gap-2.5 rounded-control border border-border bg-surface px-4 py-2.5 text-xs text-ink-muted"
            >
              <Icon name="info" size="sm" className="text-brand-orange" />
              <span>
                Showing isolated Stage 01 development fixture venues. Connect Supabase to load live
                published restaurants.
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionHeading
              title={onlyFavorites ? 'Your Saved Favorites' : 'Published Venues'}
              description={
                data
                  ? `Showing ${visibleItems.length} of ${data.totalCount} matching restaurants`
                  : undefined
              }
            />

            <div className="flex items-center gap-2">
              {userCoords && (
                <Button
                  variant={sortBy === 'distance' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() =>
                    setSortBy((prev) => (prev === 'distance' ? 'relevance' : 'distance'))
                  }
                >
                  <Icon name="directions" size="xs" />
                  <span>Nearest</span>
                </Button>
              )}

              <div className="inline-flex rounded-control border border-border bg-surface p-0.5">
                {(
                  [
                    { id: 'grid', icon: 'grid', label: 'Grid' },
                    { id: 'list', icon: 'list', label: 'List' },
                    { id: 'map', icon: 'map', label: 'Map' },
                  ] as const
                ).map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setViewMode(v.id)}
                    aria-pressed={viewMode === v.id}
                    aria-label={`${v.label} view`}
                    className={
                      viewMode === v.id
                        ? 'inline-flex min-h-[34px] items-center gap-1 rounded-compact bg-primary px-2.5 text-xs font-semibold text-primary-ink'
                        : 'inline-flex min-h-[34px] items-center gap-1 rounded-compact px-2.5 text-xs font-medium text-ink-muted hover:text-ink'
                    }
                  >
                    <Icon name={v.icon} size="xs" />
                    <span className="hidden sm:inline">{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isLoading ? (
            <LoadingSkeleton variant={viewMode === 'list' ? 'list' : 'card'} count={4} />
          ) : isError ? (
            <ErrorState onRetry={() => refetch()} />
          ) : visibleItems.length === 0 ? (
            <EmptyState
              icon="search"
              title="No restaurants match your current filters"
              description="Try clearing your cuisine or open-now filter, or switch to another city."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQueryText('');
                    setCity('');
                    setMode(undefined);
                    setCuisine('');
                    setOpenNow(false);
                    setOnlyFavorites(false);
                    setPage(1);
                  }}
                >
                  Reset Filters
                </Button>
              }
            />
          ) : viewMode === 'map' ? (
            <RestaurantMapPanel items={visibleItems} />
          ) : (
            <div
              className={
                viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {visibleItems.map((item) => (
                <RestaurantCard key={item.restaurant.id} item={item} layout={viewMode} />
              ))}
            </div>
          )}

          {data && !onlyFavorites && (
            <Pagination page={data.page} totalPages={data.totalPages} onPageChange={setPage} />
          )}

          {recentlyViewedItems.length > 0 && (
            <div className="border-t border-border pt-8">
              <h2 className="dh-h3 mb-4">Recently Viewed</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recentlyViewedItems.map((item) => (
                  <RestaurantCard key={item.restaurant.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
