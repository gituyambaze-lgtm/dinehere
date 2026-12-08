import { Icon } from '@/components/ui/Icon';
import { formatMoney } from '@/lib/format';
import type { SearchFilterState } from '@/schemas/public';

export interface ActiveFilterChipsProps {
  filters: SearchFilterState;
  onRemove: (patch: Partial<SearchFilterState>) => void;
  onClearAll: () => void;
}

export function ActiveFilterChips({ filters, onRemove, onClearAll }: ActiveFilterChipsProps) {
  const chips: { key: string; label: string; patch: Partial<SearchFilterState> }[] = [];

  if (filters.q) {
    chips.push({ key: 'q', label: `Search: "${filters.q}"`, patch: { q: '', page: 1 } });
  }
  if (filters.city) {
    chips.push({ key: 'city', label: `City: ${filters.city}`, patch: { city: '', page: 1 } });
  }
  if (filters.cuisine) {
    chips.push({ key: 'cuisine', label: `Cuisine: ${filters.cuisine}`, patch: { cuisine: '', page: 1 } });
  }
  if (filters.mode) {
    const label =
      filters.mode === 'dine_in' ? 'Dine-in' : filters.mode === 'takeaway' ? 'Takeaway' : 'Delivery';
    chips.push({ key: 'mode', label: `Mode: ${label}`, patch: { mode: undefined, page: 1 } });
  }
  if (filters.openNow) {
    chips.push({ key: 'openNow', label: 'Open Now', patch: { openNow: false, page: 1 } });
  }
  if (filters.priceMax) {
    chips.push({
      key: 'priceMax',
      label: `Up to ${formatMoney(filters.priceMax)}`,
      patch: { priceMax: undefined, page: 1 },
    });
  }
  if (filters.dietary) {
    chips.push({
      key: 'dietary',
      label: `Dietary: ${filters.dietary}`,
      patch: { dietary: '', page: 1 },
    });
  }
  if (filters.minRating) {
    chips.push({
      key: 'minRating',
      label: `Rating >= ${filters.minRating}`,
      patch: { minRating: undefined, page: 1 },
    });
  }
  if (filters.maxDistanceKm) {
    chips.push({
      key: 'maxDistanceKm',
      label: `Within ${filters.maxDistanceKm} km`,
      patch: { maxDistanceKm: undefined, page: 1 },
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      <span className="text-xs font-medium text-ink-muted">Active filters:</span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => onRemove(chip.patch)}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-compact border border-border-strong bg-surface-elevated px-2.5 py-1 text-xs font-medium text-ink hover:bg-surface-muted"
        >
          <span>{chip.label}</span>
          <Icon name="close" size="xs" className="text-ink-muted" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 text-xs font-semibold text-ink-muted underline underline-offset-2 hover:text-ink"
      >
        Clear all
      </button>
    </div>
  );
}
