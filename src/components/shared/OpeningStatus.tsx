import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface OpeningStatusProps {
  isOpen: boolean;
  label: string;
  detail?: string;
  isIndeterminate?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Accessible operating status badge using strictly approved brand tokens + explicit icon & text.
 * Never relies on color alone and avoids unapproved green/red/yellow hues.
 */
export function OpeningStatus({
  isOpen,
  label,
  detail,
  isIndeterminate = false,
  compact = false,
  className,
}: OpeningStatusProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-compact px-2.5 py-1 text-xs font-semibold',
        isOpen
          ? 'bg-[var(--dh-badge-open-bg)] text-[var(--dh-badge-open-text)]'
          : 'border border-border bg-[var(--dh-badge-closed-bg)] text-[var(--dh-badge-closed-text)]',
        className,
      )}
    >
      <Icon
        name={isIndeterminate ? 'help' : isOpen ? 'success' : 'clock'}
        size="xs"
      />
      <span>{label}</span>
      {!compact && detail && (
        <span className="font-normal opacity-85">· {detail}</span>
      )}
    </span>
  );
}
