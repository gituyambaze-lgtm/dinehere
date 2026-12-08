import type { CurrencyCode } from '@/types/domain';

/**
 * Formats integer minor-unit RWF amounts consistently using tabular display.
 */
export function formatMoney(amountMinor: number, currency: CurrencyCode = 'RWF'): string {
  const formatted = new Intl.NumberFormat('en-RW', {
    maximumFractionDigits: 0,
  }).format(Math.round(amountMinor));
  return `${currency} ${formatted}`;
}

export function formatDistanceKm(distanceKm: number | undefined): string | null {
  if (distanceKm === undefined || !Number.isFinite(distanceKm)) {
    return null;
  }
  return `${distanceKm.toFixed(1)} km`;
}

/**
 * Haversine distance in kilometers between two coordinates.
 */
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
