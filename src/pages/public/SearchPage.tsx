import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ActiveFilterChips } from '@/components/public/ActiveFilterChips';
import { FilterDrawer, FilterSidebar } from '@/components/public/FilterSidebar';
import { LocationSelector } from '@/components/public/LocationSelector';
import { RestaurantCard } from '@/components/public/RestaurantCard';
import { RestaurantMapPanel } from '@/components/public/RestaurantMapPanel';
import { SearchBar } from '@/components/public/SearchBar';
import { Pagination } from '@/components/shared/Pagination';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Icon } from '@/components/ui/Icon';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { SeoHead } from '@/components/ui/SeoHead';
import { PublicLayout } from '@/layouts/PublicLayout';
import { searchParamsSchema, type SearchFilterState } from '@/schemas/public';
import { searchRestaurants, type UserCoordinates } from '@/services/restaurantsService';

function parseFiltersFromUrl(params: URLSearchParams): SearchFilterState {
  const raw = {
    q: params.get('q') ?? '',
    city: params.get('city') ?? '',
    cuisine: params.get('cuisine') ?? '',
    mode: params.get('mode') ?? undefined,
    priceMax: params.get('priceMax') ? Number(params.get('priceMax')) : undefined,
    minRating: params.get('minRating') ? Number(params.get('minRating')) : undefined,
    maxDistanceKm: params.get('maxDistanceKm') ? Number(params.get('maxDistanceKm')) : undefined,
    openNow: params.get('openNow') === 'true',
    dietary: params.get('dietary') ?? '',
    sort: params.get('sort') ?? 'relevance',
    view: params.get('view') ?? 'grid',
    page: params.get('page') ? Number(params.get('page')) : 1,
  };
  const parsed = searchParamsSchema.safeParse(raw);
  return parsed.success
    ? parsed.data
    : {
        q: '',
        city: '',
        cuisine: '',
        openNow: false,
        dietary: '',
        sort: 'relevance',
        view: 'grid',
        page: 1,
      };
}

function serializeFiltersToUrl(filters: SearchFilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.city) params.set('city', filters.city);
  if (filters.cuisine) params.set('cuisine', filters.cuisine);
  if (filters.mode) params.set('mode', filters.mode);
  if (filters.priceMax) params.set('priceMax', String(filters.priceMax));
  if (filters.minRating) params.set('minRating', String(filters.minRating));
  if (filters.maxDistanceKm) params.set('maxDistanceKm', String(filters.maxDistanceKm));
  if (filters.openNow) params.set('openNow', 'true');
  if (filters.dietary) params.set('dietary', filters.dietary);
  if (filters.sort !== 'relevance') params.set('sort', filters.sort);
  if (filters.view !== 'grid') params.set('view', filters.view);
  if (filters.page > 1) params.set('page', String(filters.page));
  return params;
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseFiltersFromUrl(searchParams), [searchParams]);

  const [draftQuery, setDraftQuery] = useState(filters.q);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userCoords, setUserCoords] = useState<UserCoordinates | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    setDraftQuery(filters.q);
  }, [filters.q]);

  const updateFilters = (patch: Partial<SearchFilterState>) => {
    const next: SearchFilterState = { ...filters, ...patch };
    setSearchParams(serializeFiltersToUrl(next), { replace: true });
  };

  // Debounce search text into URL state
  useEffect(() => {
    if (draftQuery === filters.q) return;
    const timer = window.setTimeout(() => {
      updateFilters({ q: draftQuery.trim(), page: 1 });
    }, 250);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftQuery]);

  const clearAll = () => {
    setDraftQuery('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: ['search', filters, userCoords],
    queryFn: ({ signal }) => searchRestaurants(filters, userCoords, signal),
  });

  const handleRequestLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setIsLocating(false);
        updateFilters({ sort: 'distance', page: 1 });
      },
      () => setIsLocating(false),
      { timeout: 8000 },
    );
  };

  return (
    <PublicLayout
      breadcrumbs={[
        { label: 'Discover', to: '/discover' },
        { label: 'Search Results' },
      ]}
    >
      <SeoHead
        title="Search Restaurants & Dishes"
        description="Search and filter DineHere restaurants by city, cuisine, ordering mode, RWF price, dietary tags, and operating status."
        canonicalPath="/search"
        noIndex
      />

      <section className="border-b border-border bg-surface py-8">
        <div className="mx-auto max-w-content space-y-5 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="dh-h1">Search Results</h1>
              <p className="mt-1 text-sm text-ink-muted">
                {data
                  ? `${data.totalCount} ${data.totalCount === 1 ? 'restaurant' : 'restaurants'} found`
                  : 'Searching published restaurants...'}
                {filters.city ? ` in ${filters.city}` : ''}
                {isFetching && !isLoading ? ' · Updating…' : ''}
              </p>
            </div>
          </div>

          <SearchBar
            value={draftQuery}
            onChange={setDraftQuery}
            onSubmit={() => updateFilters({ q: draftQuery.trim(), page: 1 })}
            locationSlot={
              <LocationSelector
                value={filters.city}
                onChange={(city) => updateFilters({ city, page: 1 })}
                onRequestCurrentLocation={handleRequestLocation}
                isLocating={isLocating}
                hasCoordinates={Boolean(userCoords)}
              />
            }
          />

          <ActiveFilterChips filters={filters} onRemove={updateFilters} onClearAll={clearAll} />
        </div>
      </section>

      <section className="bg-surface-elevated py-8 sm:py-10">
        <div className="mx-auto flex max-w-content flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:px-8">
          <FilterSidebar
            filters={filters}
            hasCoordinates={Boolean(userCoords)}
            onChange={updateFilters}
            onClearAll={clearAll}
          />

          <div className="min-w-0 flex-1 space-y-5">
            {/* Toolbar: mobile filter trigger, view toggle, sort */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-surface p-3">
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setDrawerOpen(true)}
                  className="lg:hidden"
                >
                  <Icon name="filter" size="sm" />
                  <span>Filters</span>
                </Button>

                <div className="inline-flex rounded-control border border-border bg-surface-elevated p-0.5">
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
                      onClick={() => updateFilters({ view: v.id })}
                      aria-pressed={filters.view === v.id}
                      aria-label={`${v.label} view`}
                      className={
                        filters.view === v.id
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

              <label className="inline-flex items-center gap-2 text-xs">
                <span className="font-medium text-ink-muted">Sort by:</span>
                <select
                  aria-label="Sort search results"
                  value={filters.sort}
                  onChange={(e) =>
                    updateFilters({
                      sort: e.target.value as SearchFilterState['sort'],
                      page: 1,
                    })
                  }
                  className="min-h-[36px] rounded-control border border-border bg-surface-elevated px-2.5 text-xs font-semibold text-ink"
                >
                  <option value="relevance">Relevance (A–Z)</option>
                  {userCoords && <option value="distance">Distance (Nearest)</option>}
                  <option value="price_asc">Lowest Starting Price (RWF)</option>
                  <option value="price_desc">Highest Starting Price (RWF)</option>
                  <option value="rating">Verified Rating</option>
                </select>
              </label>
            </div>

            {isLoading ? (
              <LoadingSkeleton variant={filters.view === 'list' ? 'list' : 'card'} count={4} />
            ) : isError ? (
              <ErrorState onRetry={() => refetch()} />
            ) : !data || data.items.length === 0 ? (
              <EmptyState
                icon="search"
                title="No matching restaurants found"
                description="Try removing one or more filters or broadening your search terms."
                action={
                  <Button variant="secondary" onClick={clearAll}>
                    Clear All Filters
                  </Button>
                }
              />
            ) : filters.view === 'map' ? (
              <RestaurantMapPanel items={data.items} />
            ) : (
              <div
                className={
                  filters.view === 'list'
                    ? 'space-y-4'
                    : 'grid grid-cols-1 gap-6 sm:grid-cols-2'
                }
              >
                {data.items.map((item) => (
                  <RestaurantCard
                    key={item.restaurant.id}
                    item={item}
                    layout={filters.view === 'list' ? 'list' : 'grid'}
                  />
                ))}
              </div>
            )}

            {data && (
              <Pagination
                page={data.page}
                totalPages={data.totalPages}
                onPageChange={(page) => updateFilters({ page })}
              />
            )}
          </div>
        </div>
      </section>

      <FilterDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        hasCoordinates={Boolean(userCoords)}
        onChange={updateFilters}
        onClearAll={clearAll}
      />
    </PublicLayout>
  );
}
