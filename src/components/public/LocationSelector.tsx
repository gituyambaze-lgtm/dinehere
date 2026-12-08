import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { AVAILABLE_CITIES } from '@/services/fixtures/restaurants';

export interface LocationSelectorProps {
  value: string;
  onChange: (city: string) => void;
  onRequestCurrentLocation?: () => void;
  isLocating?: boolean;
  hasCoordinates?: boolean;
  className?: string;
}

export function LocationSelector({
  value,
  onChange,
  onRequestCurrentLocation,
  isLocating = false,
  hasCoordinates = false,
  className,
}: LocationSelectorProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <label className="relative flex min-w-[160px] flex-1 items-center">
        <span className="sr-only">City or area</span>
        <Icon name="location" size="sm" className="pointer-events-none absolute left-2.5 text-brand-orange" />
        <select
          aria-label="Select city or location"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[44px] w-full rounded-control border border-border bg-surface-elevated pl-8 pr-3 text-sm font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <option value="">All Rwanda cities</option>
          {AVAILABLE_CITIES.map((city) => (
            <option key={city} value={city}>
              {city}, Rwanda
            </option>
          ))}
        </select>
      </label>

      {onRequestCurrentLocation && (
        <button
          type="button"
          onClick={onRequestCurrentLocation}
          disabled={isLocating}
          title="Use your device location only when clicked to sort nearby venues"
          className={cn(
            'inline-flex min-h-[44px] items-center gap-1.5 rounded-control border px-3 text-xs font-semibold transition-colors',
            hasCoordinates
              ? 'border-brand-orange bg-surface-warm text-ink'
              : 'border-border bg-surface-elevated text-ink hover:bg-surface-muted',
          )}
        >
          <Icon name="directions" size="sm" className="text-brand-orange" />
          <span>{isLocating ? 'Locating…' : hasCoordinates ? 'Location active' : 'Use my location'}</span>
        </button>
      )}
    </div>
  );
}
