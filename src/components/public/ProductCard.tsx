import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { formatMoney } from '@/lib/format';
import { sanitizeText } from '@/lib/sanitize';
import type { MenuProduct, OrderingMode } from '@/types/domain';

export interface ProductCardProps {
  product: MenuProduct;
  activeMode?: OrderingMode;
  onSelectForOrder?: (product: MenuProduct, variantId: string) => void;
}

export function ProductCard({ product, activeMode, onSelectForOrder }: ProductCardProps) {
  const availableVariants = product.variants.filter((v) =>
    activeMode ? v.isAvailable && v.availableModes.includes(activeMode) : v.isAvailable,
  );
  const displayVariants = availableVariants.length > 0 ? availableVariants : product.variants;
  const [selectedVariantId, setSelectedVariantId] = useState<string>(displayVariants[0]?.id ?? '');
  const selectedVariant =
    displayVariants.find((v) => v.id === selectedVariantId) ?? displayVariants[0];

  const isOrderableInMode =
    Boolean(selectedVariant?.isAvailable) &&
    (!activeMode || Boolean(selectedVariant?.availableModes.includes(activeMode)));

  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-border bg-surface">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
        {product.image ? (
          <img
            src={product.image.url}
            alt={product.image.alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-muted">
            <Icon name="dineIn" size="xl" />
          </div>
        )}
        {product.isFeatured && (
          <span className="absolute left-3 top-3 rounded-compact bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-ink">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-heading text-base font-bold text-ink">{product.name}</h4>
            {product.prepMinutes && (
              <span className="shrink-0 text-xs text-ink-muted tabular-nums">
                ~{product.prepMinutes} min
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            {sanitizeText(product.description)}
          </p>

          {product.variants.length > 1 && (
            <div className="flex flex-wrap gap-1.5 pt-1" role="group" aria-label={`Variants for ${product.name}`}>
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant?.id;
                const modeOk = !activeMode || variant.availableModes.includes(activeMode);
                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={!variant.isAvailable || !modeOk}
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={active}
                    className={cn(
                      'rounded-compact border px-2 py-1 text-[11px] font-medium transition-colors',
                      active
                        ? 'border-brand-orange bg-surface-warm font-semibold text-ink'
                        : 'border-border bg-surface-elevated text-ink-muted hover:text-ink',
                      (!variant.isAvailable || !modeOk) && 'opacity-45 line-through cursor-not-allowed',
                    )}
                  >
                    {variant.name}
                  </button>
                );
              })}
            </div>
          )}

          <p className="pt-1 text-[11px] text-ink-muted">
            <Icon name="info" size="xs" className="mr-1 inline align-text-bottom text-brand-orange" />
            {product.allergenNote}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
          <span className="font-heading text-base font-bold text-ink tabular-nums">
            {selectedVariant ? formatMoney(selectedVariant.priceMinor, selectedVariant.currency) : 'Price unavailable'}
          </span>

          {onSelectForOrder && selectedVariant && (
            <button
              type="button"
              disabled={!isOrderableInMode}
              onClick={() => onSelectForOrder(product, selectedVariant.id)}
              className={cn(
                'inline-flex min-h-[36px] items-center gap-1 rounded-control px-3 py-1.5 text-xs font-semibold transition-colors',
                isOrderableInMode
                  ? 'bg-primary text-primary-ink hover:bg-primary-hover'
                  : 'border border-border bg-surface-muted text-ink-muted cursor-not-allowed',
              )}
            >
              <span>{isOrderableInMode ? 'Preview Order' : 'Unavailable in mode'}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
