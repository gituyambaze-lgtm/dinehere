import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import type { OrderingMode } from '@/types/domain';

export interface ServiceModeSelectorProps {
  value: OrderingMode | undefined;
  onChange: (mode: OrderingMode | undefined) => void;
  availableModes?: OrderingMode[];
  allowAll?: boolean;
  className?: string;
}

const MODE_META: {
  mode: OrderingMode;
  label: string;
  icon: 'dineIn' | 'takeaway' | 'delivery';
}[] = [
  { mode: 'dine_in', label: 'Dine-in', icon: 'dineIn' },
  { mode: 'takeaway', label: 'Takeaway', icon: 'takeaway' },
  { mode: 'delivery', label: 'Delivery', icon: 'delivery' },
];

export function ServiceModeSelector({
  value,
  onChange,
  availableModes,
  allowAll = true,
  className,
}: ServiceModeSelectorProps) {
  const modes = availableModes
    ? MODE_META.filter((m) => availableModes.includes(m.mode))
    : MODE_META;

  return (
    <div
      role="group"
      aria-label="Service mode filter"
      className={cn('flex flex-wrap items-center gap-2', className)}
    >
      {allowAll && (
        <button
          type="button"
          onClick={() => onChange(undefined)}
          aria-pressed={value === undefined}
          className={cn(
            'inline-flex min-h-[40px] items-center gap-1.5 rounded-control border px-3.5 py-2 text-xs font-semibold transition-colors',
            value === undefined
              ? 'border-transparent bg-primary text-primary-ink'
              : 'border-border bg-surface text-ink hover:bg-surface-muted',
          )}
        >
          <Icon name="layers" size="sm" />
          <span>All Modes</span>
        </button>
      )}

      {modes.map((item) => {
        const active = value === item.mode;
        return (
          <button
            key={item.mode}
            type="button"
            onClick={() => onChange(active && allowAll ? undefined : item.mode)}
            aria-pressed={active}
            className={cn(
              'inline-flex min-h-[40px] items-center gap-1.5 rounded-control border px-3.5 py-2 text-xs font-semibold transition-colors',
              active
                ? 'border-transparent bg-primary text-primary-ink'
                : 'border-border bg-surface text-ink hover:bg-surface-muted',
            )}
          >
            <Icon name={item.icon} size="sm" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
