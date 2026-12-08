import { Link } from 'react-router-dom';
import { OpeningStatus } from '@/components/shared/OpeningStatus';
import { RatingDisplay } from '@/components/shared/RatingDisplay';
import { Icon } from '@/components/ui/Icon';
import { useSmartContext } from '@/features/context/SmartContext';
import { cn } from '@/lib/cn';
import { formatDistanceKm, formatMoney } from '@/lib/format';
import type { RestaurantSearchItem } from '@/services/restaurantsService';

export interface RestaurantCardProps {
  item: RestaurantSearchItem;
  layout?: 'grid' | 'list';
}

const MODE_LABELS = {
  dine_in: { label: 'Dine-in', icon: 'dineIn' as const },
  takeaway: { label: 'Takeaway', icon: 'takeaway' as const },
  delivery: { label: 'Delivery', icon: 'delivery' as const },
};

export function RestaurantCard({ item, layout = 'grid' }: RestaurantCardProps) {
  const { restaurant, primaryBranch, distanceKm, isOpenNow, openingLabel, lowestPriceMinor } = item;
  const { isFavorite, toggleFavorite } = useSmartContext();
  const favorited = isFavorite(restaurant.id);
  const distanceLabel = formatDistanceKm(distanceKm);

  return (
    <article
      className={cn(
        'group flex overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-border-strong',
        layout === 'list' ? 'flex-col sm:flex-row' : 'flex-col',
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden bg-surface-muted',
          layout === 'list' ? 'aspect-[16/10] sm:w-64 sm:shrink-0' : 'aspect-[16/10] w-full',
        )}
      >
        <Link to={`/restaurants/${restaurant.slug}`} className="block h-full w-full">
          <img
            src={restaurant.coverImage.url}
            alt={restaurant.coverImage.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <OpeningStatus isOpen={isOpenNow} label={openingLabel} compact />
          {restaurant.isFixture && (
            <span className="rounded-compact border border-border bg-surface/95 px-2 py-1 text-[11px] font-semibold text-ink">
              Sample Venue
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(restaurant.id)}
          aria-pressed={favorited}
          aria-label={favorited ? `Remove ${restaurant.name} from favorites` : `Save ${restaurant.name} to favorites`}
          className={cn(
            'absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border shadow-sm transition-colors',
            favorited
              ? 'bg-primary text-primary-ink'
              : 'bg-surface/95 text-ink hover:bg-surface',
          )}
        >
          <Icon name="favorite" size="sm" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                to={`/restaurants/${restaurant.slug}`}
                className="font-heading text-lg font-bold text-ink hover:underline"
              >
                {restaurant.name}
              </Link>
              {restaurant.verificationStatus === 'verified' && (
                <span
                  title="Verified DineHere partner"
                  className="ml-1.5 inline-flex items-center align-middle text-brand-orange"
                >
                  <Icon name="shieldCheck" size="sm" label="Verified partner" />
                </span>
              )}
              <p className="text-xs text-ink-muted">
                {restaurant.cuisines.join(' · ')} · {restaurant.priceTier}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Icon name="location" size="xs" className="text-brand-orange" />
              <span>
                {primaryBranch ? `${primaryBranch.neighborhood}, ${primaryBranch.city}` : restaurant.city}
              </span>
            </span>
            {distanceLabel && (
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Icon name="directions" size="xs" className="text-brand-orange" />
                <span>{distanceLabel}</span>
              </span>
            )}
            <RatingDisplay reviews={restaurant.reviews} />
          </div>

          <p className="line-clamp-2 text-sm text-ink-muted">{restaurant.description}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {restaurant.enabledModes.map((mode) => {
              const meta = MODE_LABELS[mode];
              return (
                <span
                  key={mode}
                  className="inline-flex items-center gap-1 rounded-compact border border-border bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-ink"
                >
                  <Icon name={meta.icon} size="xs" className="text-brand-orange" />
                  <span>{meta.label}</span>
                </span>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {lowestPriceMinor !== null && (
              <span className="text-xs font-semibold text-ink tabular-nums">
                From {formatMoney(lowestPriceMinor)}
              </span>
            )}
            <Link
              to={`/restaurants/${restaurant.slug}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-control bg-primary px-3 py-1.5 text-xs font-semibold text-primary-ink hover:bg-primary-hover"
            >
              <span>View Menu</span>
              <Icon name="arrowRight" size="xs" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
