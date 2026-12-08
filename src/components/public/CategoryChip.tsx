import { Icon } from '@/components/ui/Icon';
import type { SemanticIconName } from '@/design-system/icons/registry';
import { cn } from '@/lib/cn';

export interface CategoryChipProps {
  label: string;
  selected?: boolean;
  icon?: SemanticIconName;
  onClick?: () => void;
  className?: string;
}

export function CategoryChip({
  label,
  selected = false,
  icon,
  onClick,
  className,
}: CategoryChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-control border px-3.5 py-1.5 text-xs font-semibold transition-colors',
        selected
          ? 'border-brand-orange bg-primary text-primary-ink'
          : 'border-border bg-surface text-ink hover:border-border-strong hover:bg-surface-elevated',
        className,
      )}
    >
      {icon && <Icon name={icon} size="sm" />}
      <span>{label}</span>
    </button>
  );
}
