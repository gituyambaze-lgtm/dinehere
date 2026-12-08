import { ICONS, ICON_SIZES, type SemanticIconName } from '@/design-system/icons/registry';
import { cn } from '@/lib/cn';

export interface IconProps {
  name: SemanticIconName;
  size?: keyof typeof ICON_SIZES | number;
  className?: string;
  label?: string;
}

export function Icon({ name, size = 'md', className, label }: IconProps) {
  const Component = ICONS[name];
  const px = typeof size === 'number' ? size : ICON_SIZES[size];

  return (
    <Component
      size={px}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('shrink-0', className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  );
}
