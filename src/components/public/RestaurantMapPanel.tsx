import { Link } from 'react-router-dom';
import { OpeningStatus } from '@/components/shared/OpeningStatus';
import { Icon } from '@/components/ui/Icon';
import { formatDistanceKm } from '@/lib/format';
import type { RestaurantSearchItem } from '@/services/restaurantsService';

/**
 * Privacy-respecting map presentation panel displaying verified branch coordinates
 * and direct external map links without loading unconsented third-party tracking SDKs.
 */
export function RestaurantMapPanel({ items }: { items: RestaurantSearchItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="rounded-card border border-border bg-surface-elevated p-5 lg:col-span-5">
        <div className="flex items-center gap-2">
          <Icon name="map" size="md" className="text-brand-orange" />
          <h3 className="font-heading text-base font-bold text-ink">
            Branch Locations Overview
          </h3>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
          Select a venue below to inspect its branch coordinates or open directions. DineHere
          requests device location only when you click &ldquo;Use my location&rdquo;.
        </p>

        <ul className="mt-4 divide-y divide-border">
          {items.map((item) => {
            const branch = item.primaryBranch;
            const dist = formatDistanceKm(item.distanceKm);
            return (
              <li key={item.restaurant.id} className="py-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/restaurants/${item.restaurant.slug}`}
                      className="font-heading text-sm font-bold text-ink hover:text-brand-orange"
                    >
                      {item.restaurant.name}
                    </Link>
                    <p className="text-xs text-ink-muted">
                      {branch ? `${branch.neighborhood}, ${branch.city}` : item.restaurant.city}
                      {dist ? ` · ${dist}` : ''}
                    </p>
                  </div>
                  <OpeningStatus isOpen={item.isOpenNow} label={item.openingLabel} compact />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        {items.map((item) => {
          const branch = item.primaryBranch;
          const hasCoords =
            branch && typeof branch.latitude === 'number' && typeof branch.longitude === 'number';
          const mapsUrl = hasCoords
            ? `https://www.openstreetmap.org/?mlat=${branch.latitude}&mlon=${branch.longitude}#map=16/${branch.latitude}/${branch.longitude}`
            : undefined;

          return (
            <article
              key={item.restaurant.id}
              className="flex flex-col justify-between rounded-card border border-border bg-surface p-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Icon name="location" size="xs" className="text-brand-orange" />
                    <span>{branch?.city ?? item.restaurant.city}</span>
                  </span>
                  {hasCoords && (
                    <span className="text-[11px] text-ink-muted tabular-nums">
                      {branch.latitude!.toFixed(4)}, {branch.longitude!.toFixed(4)}
                    </span>
                  )}
                </div>
                <h4 className="font-heading text-base font-bold text-ink">
                  {item.restaurant.name}
                </h4>
                <p className="text-xs text-ink-muted">
                  {branch?.address ?? item.restaurant.neighborhood}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                <Link
                  to={`/restaurants/${item.restaurant.slug}/branches`}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-control bg-primary px-3 py-1.5 text-xs font-semibold text-primary-ink"
                >
                  <span>View Branches</span>
                </Link>
                {mapsUrl && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-control border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-muted"
                  >
                    <span>Open Map</span>
                    <Icon name="external" size="xs" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
