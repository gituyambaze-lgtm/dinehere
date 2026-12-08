import { cn } from '@/lib/cn';

export interface BrandLogoProps {
  variant?: 'horizontal' | 'symbol' | 'stacked';
  showSlogan?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'auto' | 'on-light';
  className?: string;
}

const MARK_SIZES = {
  sm: 28,
  md: 36,
  lg: 48,
};

/**
 * Renders the original approved DineHere logo asset (/brand/logo.png)
 * preserving exact proportions and transparency without redrawing.
 */
export function BrandLogo({
  variant = 'horizontal',
  showSlogan = false,
  size = 'md',
  tone = 'auto',
  className,
}: BrandLogoProps) {
  const px = MARK_SIZES[size];

  if (variant === 'symbol') {
    return (
      <img
        src="/brand/logo.png"
        alt="DineHere"
        width={px}
        height={px}
        className={cn(tone === 'auto' && 'dh-logo-mark', 'object-contain shrink-0', className)}
      />
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5',
        variant === 'stacked' && 'flex-col text-center gap-1.5',
        className,
      )}
    >
      <img
        src="/brand/logo.png"
        alt=""
        aria-hidden="true"
        width={px}
        height={px}
        className={cn(tone === 'auto' && 'dh-logo-mark', 'object-contain shrink-0')}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading font-extrabold tracking-tight',
            size === 'sm' ? 'text-[19px]' : size === 'lg' ? 'text-2xl' : 'text-xl',
          )}
        >
          <span className={tone === 'on-light' ? 'text-brand-charcoal' : 'text-ink'}>Dine</span>
          <span className="text-brand-orange">Here</span>
        </span>
        {showSlogan && (
          <span
            className={cn(
              'mt-1 text-xs font-medium',
              tone === 'on-light' ? 'text-brand-charcoal/75' : 'text-ink-muted',
            )}
          >
            Better dining starts here.
          </span>
        )}
      </span>
    </span>
  );
}
