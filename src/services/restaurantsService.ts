import { APP_CONFIG } from '@/config/env';
import { calculateDistanceKm } from '@/lib/format';
import { computeBranchOpeningStatus } from '@/lib/hours';
import type { SearchFilterState } from '@/schemas/public';
import { DEV_FIXTURE_RESTAURANTS } from '@/services/fixtures/restaurants';
import { getSupabaseClient } from '@/services/supabase';
import type { BranchSummary, PublicRestaurant } from '@/types/domain';

export interface RestaurantSearchItem {
  restaurant: PublicRestaurant;
  primaryBranch: BranchSummary | null;
  distanceKm?: number;
  isOpenNow: boolean;
  openingLabel: string;
  openingDetail: string;
  lowestPriceMinor: number | null;
}

export interface SearchRestaurantsResult {
  items: RestaurantSearchItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  dataSource: 'supabase' | 'dev_fixtures' | 'unavailable';
}

export interface UserCoordinates {
  latitude: number;
  longitude: number;
}

const DEFAULT_PAGE_SIZE = 6;

async function fetchPublishedRestaurants(signal?: AbortSignal): Promise<{
  restaurants: PublicRestaurant[];
  dataSource: 'supabase' | 'dev_fixtures' | 'unavailable';
}> {
  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      // Query only the explicitly published narrow public view
      const { data, error } = await supabase
        .from('public_restaurants_view')
        .select('*')
        .eq('is_published', true)
        .abortSignal(signal as AbortSignal);

      if (!error && Array.isArray(data) && data.length > 0) {
        return { restaurants: data as PublicRestaurant[], dataSource: 'supabase' };
      }
      if (error && !APP_CONFIG.enableDevFixtures) {
        throw new Error(`Failed to load published restaurants: ${error.message}`);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      if (!APP_CONFIG.enableDevFixtures) {
        throw err;
      }
    }
  }

  if (APP_CONFIG.enableDevFixtures) {
    return { restaurants: DEV_FIXTURE_RESTAURANTS, dataSource: 'dev_fixtures' };
  }

  return { restaurants: [], dataSource: 'unavailable' };
}

export async function searchRestaurants(
  filters: Partial<SearchFilterState>,
  userCoords?: UserCoordinates | null,
  signal?: AbortSignal,
): Promise<SearchRestaurantsResult> {
  const { restaurants, dataSource } = await fetchPublishedRestaurants(signal);
  const now = new Date();

  const normalizedQuery = (filters.q ?? '').trim().toLowerCase();
  const normalizedCity = (filters.city ?? '').trim().toLowerCase();
  const normalizedCuisine = (filters.cuisine ?? '').trim().toLowerCase();
  const normalizedDietary = (filters.dietary ?? '').trim().toLowerCase();

  let enriched: RestaurantSearchItem[] = restaurants
    .filter((r) => r.isPublished)
    .map((restaurant) => {
      const activeBranches = restaurant.branches.filter((b) => b.isActive);
      const primaryBranch = activeBranches[0] ?? restaurant.branches[0] ?? null;

      let distanceKm: number | undefined;
      if (userCoords && activeBranches.length > 0) {
        const distances = activeBranches
          .filter((b) => typeof b.latitude === 'number' && typeof b.longitude === 'number')
          .map((b) =>
            calculateDistanceKm(userCoords.latitude, userCoords.longitude, b.latitude!, b.longitude!),
          );
        if (distances.length > 0) {
          distanceKm = Math.min(...distances);
        }
      }

      const opening = primaryBranch
        ? computeBranchOpeningStatus(primaryBranch, now)
        : { isOpen: false, label: 'Hours unavailable', detail: 'No active branch', isIndeterminate: true };

      const variantPrices = restaurant.products
        .flatMap((p) => p.variants)
        .filter((v) => v.isAvailable)
        .map((v) => v.priceMinor);
      const lowestPriceMinor = variantPrices.length > 0 ? Math.min(...variantPrices) : null;

      return {
        restaurant,
        primaryBranch,
        distanceKm,
        isOpenNow: opening.isOpen,
        openingLabel: opening.label,
        openingDetail: opening.detail,
        lowestPriceMinor,
      };
    });

  // Apply filters deterministically
  enriched = enriched.filter((item) => {
    const r = item.restaurant;

    if (normalizedQuery) {
      const searchable = [
        r.name,
        r.description,
        r.city,
        r.neighborhood,
        ...r.cuisines,
        ...r.products.map((p) => `${p.name} ${p.description}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }

    if (normalizedCity) {
      const cityMatches =
        r.city.toLowerCase() === normalizedCity ||
        r.branches.some((b) => b.city.toLowerCase() === normalizedCity);
      if (!cityMatches) return false;
    }

    if (normalizedCuisine) {
      const cuisineMatches = r.cuisines.some((c) => c.toLowerCase() === normalizedCuisine);
      if (!cuisineMatches) return false;
    }

    if (filters.mode) {
      if (!r.enabledModes.includes(filters.mode)) return false;
    }

    if (filters.openNow && !item.isOpenNow) {
      return false;
    }

    if (filters.priceMax !== undefined && filters.priceMax > 0) {
      if (item.lowestPriceMinor === null || item.lowestPriceMinor > filters.priceMax) {
        return false;
      }
    }

    if (filters.minRating !== undefined && filters.minRating > 0) {
      // Only filter by genuine ratings if verified reviews exist
      if (r.reviews.length === 0) return false;
      const avg = r.reviews.reduce((sum, rev) => sum + rev.rating, 0) / r.reviews.length;
      if (avg < filters.minRating) return false;
    }

    if (filters.maxDistanceKm !== undefined && userCoords) {
      if (item.distanceKm === undefined || item.distanceKm > filters.maxDistanceKm) return false;
    }

    if (normalizedDietary) {
      const hasDietary =
        r.dietaryTags.some((d) => d.toLowerCase().includes(normalizedDietary)) ||
        r.products.some((p) => p.dietaryTags.some((d) => d.toLowerCase().includes(normalizedDietary)));
      if (!hasDietary) return false;
    }

    return true;
  });

  // Sort
  const sortMode = filters.sort ?? 'relevance';
  enriched.sort((a, b) => {
    if (sortMode === 'distance') {
      const da = a.distanceKm ?? Number.POSITIVE_INFINITY;
      const db = b.distanceKm ?? Number.POSITIVE_INFINITY;
      return da - db;
    }
    if (sortMode === 'price_asc') {
      const pa = a.lowestPriceMinor ?? Number.POSITIVE_INFINITY;
      const pb = b.lowestPriceMinor ?? Number.POSITIVE_INFINITY;
      return pa - pb;
    }
    if (sortMode === 'price_desc') {
      const pa = a.lowestPriceMinor ?? 0;
      const pb = b.lowestPriceMinor ?? 0;
      return pb - pa;
    }
    if (sortMode === 'rating') {
      const ra =
        a.restaurant.reviews.length > 0
          ? a.restaurant.reviews.reduce((s, v) => s + v.rating, 0) / a.restaurant.reviews.length
          : -1;
      const rb =
        b.restaurant.reviews.length > 0
          ? b.restaurant.reviews.reduce((s, v) => s + v.rating, 0) / b.restaurant.reviews.length
          : -1;
      return rb - ra;
    }
    return a.restaurant.name.localeCompare(b.restaurant.name);
  });

  const totalCount = enriched.length;
  const pageSize = DEFAULT_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const page = Math.min(Math.max(1, filters.page ?? 1), totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: enriched.slice(start, start + pageSize),
    totalCount,
    page,
    pageSize,
    totalPages,
    dataSource,
  };
}

export async function getRestaurantBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<{ restaurant: PublicRestaurant | null; dataSource: 'supabase' | 'dev_fixtures' | 'unavailable' }> {
  const { restaurants, dataSource } = await fetchPublishedRestaurants(signal);
  const match = restaurants.find((r) => r.slug === slug && r.isPublished) ?? null;
  return { restaurant: match, dataSource };
}
