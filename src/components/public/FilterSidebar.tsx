import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import type { SearchFilterState } from '@/schemas/public';
import {
  AVAILABLE_CITIES,
  AVAILABLE_CUISINES,
  AVAILABLE_DIETARY_TAGS,
} from '@/services/fixtures/restaurants';
import type { OrderingMode } from '@/types/domain';

export interface FilterControlsProps {
  filters: SearchFilterState;
  hasCoordinates: boolean;
  onChange: (patch: Partial<SearchFilterState>) => void;
  onClearAll: () => void;
}

const PRICE_OPTIONS: { label: string; value: number | undefined }[] = [
  { label: 'Any price', value: undefined },
  { label: 'Up to RWF 5,000', value: 5000 },
  { label: 'Up to RWF 10,000', value: 10000 },
  { label: 'Up to RWF 15,000', value: 15000 },
];

export function FilterControls({
  filters,
  hasCoordinates,
  onChange,
  onClearAll,
}: FilterControlsProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-base font-bold text-ink">Filters</h2>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-semibold text-ink-muted underline underline-offset-2 hover:text-ink"
        >
          Clear all
        </button>
      </div>

      {/* Service mode */}
      <fieldset className="space-y-2">
        <legend className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Service Mode
        </legend>
        {(
          [
            { value: undefined, label: 'All modes' },
            { value: 'dine_in', label: 'Dine-in' },
            { value: 'takeaway', label: 'Takeaway' },
            { value: 'delivery', label: 'Delivery' },
          ] as { value: OrderingMode | undefined; label: string }[]
        ).map((opt) => (
          <label
            key={opt.label}
            className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-ink"
          >
            <input
              type="radio"
              name="filter-mode"
              checked={filters.mode === opt.value}
              onChange={() => onChange({ mode: opt.value, page: 1 })}
              className="h-4 w-4 accent-[#F4511E]"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </fieldset>

      {/* Operating status */}
      <div className="space-y-2 border-t border-border pt-4">
        <span className="block text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Operating Status
        </span>
        <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-ink">
          <input
            type="checkbox"
            checked={Boolean(filters.openNow)}
            onChange={(e) => onChange({ openNow: e.target.checked, page: 1 })}
            className="h-4 w-4 accent-[#F4511E]"
          />
          <span>Open now (Africa/Kigali)</span>
        </label>
      </div>

      {/* City */}
      <div className="space-y-2 border-t border-border pt-4">
        <label
          htmlFor="sidebar-city-select"
          className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
        >
          City
        </label>
        <select
          id="sidebar-city-select"
          value={filters.city}
          onChange={(e) => onChange({ city: e.target.value, page: 1 })}
          className="min-h-[40px] w-full rounded-control border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="">All cities</option>
          {AVAILABLE_CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Cuisine */}
      <fieldset className="space-y-2 border-t border-border pt-4">
        <legend className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Cuisine
        </legend>
        <label className="flex min-h-[34px] cursor-pointer items-center gap-2.5 text-sm text-ink">
          <input
            type="radio"
            name="filter-cuisine"
            checked={!filters.cuisine}
            onChange={() => onChange({ cuisine: '', page: 1 })}
            className="h-4 w-4 accent-[#F4511E]"
          />
          <span>Any cuisine</span>
        </label>
        {AVAILABLE_CUISINES.map((cuisine) => (
          <label
            key={cuisine}
            className="flex min-h-[34px] cursor-pointer items-center gap-2.5 text-sm text-ink"
          >
            <input
              type="radio"
              name="filter-cuisine"
              checked={filters.cuisine.toLowerCase() === cuisine.toLowerCase()}
              onChange={() => onChange({ cuisine, page: 1 })}
              className="h-4 w-4 accent-[#F4511E]"
            />
            <span>{cuisine}</span>
          </label>
        ))}
      </fieldset>

      {/* Price range */}
      <div className="space-y-2 border-t border-border pt-4">
        <label
          htmlFor="sidebar-price-select"
          className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
        >
          Starting Price (RWF)
        </label>
        <select
          id="sidebar-price-select"
          value={filters.priceMax ?? ''}
          onChange={(e) =>
            onChange({
              priceMax: e.target.value ? Number(e.target.value) : undefined,
              page: 1,
            })
          }
          className="min-h-[40px] w-full rounded-control border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          {PRICE_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value ?? ''}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Dietary */}
      <div className="space-y-2 border-t border-border pt-4">
        <label
          htmlFor="sidebar-dietary-select"
          className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
        >
          Dietary Preference
        </label>
        <select
          id="sidebar-dietary-select"
          value={filters.dietary}
          onChange={(e) => onChange({ dietary: e.target.value, page: 1 })}
          className="min-h-[40px] w-full rounded-control border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="">Any</option>
          {AVAILABLE_DIETARY_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {/* Distance */}
      {hasCoordinates && (
        <div className="space-y-2 border-t border-border pt-4">
          <label
            htmlFor="sidebar-distance-select"
            className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            Max Distance
          </label>
          <select
            id="sidebar-distance-select"
            value={filters.maxDistanceKm ?? ''}
            onChange={(e) =>
              onChange({
                maxDistanceKm: e.target.value ? Number(e.target.value) : undefined,
                page: 1,
              })
            }
            className="min-h-[40px] w-full rounded-control border border-border bg-surface-elevated px-3 text-sm text-ink"
          >
            <option value="">Any distance</option>
            <option value="2">Within 2 km</option>
            <option value="5">Within 5 km</option>
            <option value="10">Within 10 km</option>
          </select>
        </div>
      )}

      {/* Rating note */}
      <div className="space-y-2 border-t border-border pt-4">
        <label
          htmlFor="sidebar-rating-select"
          className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
        >
          Verified Rating
        </label>
        <select
          id="sidebar-rating-select"
          value={filters.minRating ?? ''}
          onChange={(e) =>
            onChange({
              minRating: e.target.value ? Number(e.target.value) : undefined,
              page: 1,
            })
          }
          className="min-h-[40px] w-full rounded-control border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="">All venues (include unrated)</option>
          <option value="4">4.0+ verified reviews only</option>
          <option value="4.5">4.5+ verified reviews only</option>
        </select>
      </div>
    </div>
  );
}

export function FilterSidebar(props: FilterControlsProps) {
  return (
    <aside
      aria-label="Search filters"
      className="hidden w-72 shrink-0 rounded-card border border-border bg-surface p-5 lg:block"
    >
      <FilterControls {...props} />
    </aside>
  );
}

export function FilterDrawer({
  isOpen,
  onClose,
  ...props
}: FilterControlsProps & { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Search filters"
    >
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-dialog border-t border-border bg-surface p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
          <span className="font-heading text-base font-bold text-ink">Filter Restaurants</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="inline-flex h-10 w-10 items-center justify-center rounded-control text-ink hover:bg-surface-muted"
          >
            <Icon name="close" size="md" />
          </button>
        </div>

        <FilterControls {...props} />

        <div className="mt-6 border-t border-border pt-4">
          <Button variant="primary" className="w-full" onClick={onClose}>
            Show Results
          </Button>
        </div>
      </div>
    </div>
  );
}
