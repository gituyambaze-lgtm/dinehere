import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  isOffline?: boolean;
  className?: string;
}

export function ErrorState({
  title = 'Unable to load this information',
  description = 'A temporary issue occurred while fetching data. Please try again.',
  onRetry,
  retryLabel = 'Try again',
  isOffline = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center rounded-card border border-border-strong bg-surface-elevated px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-warm">
        <Icon name={isOffline ? 'offline' : 'warning'} size="lg" className="text-brand-orange" />
      </div>
      <h3 className="dh-h4 mb-2">{isOffline ? 'You appear to be offline' : title}</h3>
      <p className="max-w-md text-sm text-ink-muted">{description}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-6">
          <Icon name="refresh" size="sm" />
          <span>{retryLabel}</span>
        </Button>
      )}
    </div>
  );
}
