import { Icon } from '@/components/ui/Icon';
import { useTheme, type ThemePreference } from '@/design-system/themes/theme';
import { useI18n } from '@/locales/i18n';
import { cn } from '@/lib/cn';

const OPTIONS: { value: ThemePreference; icon: 'sun' | 'moon' | 'systemTheme'; key: 'themeLight' | 'themeDark' | 'themeSystem' }[] = [
  { value: 'light', icon: 'sun', key: 'themeLight' },
  { value: 'dark', icon: 'moon', key: 'themeDark' },
  { value: 'system', icon: 'systemTheme', key: 'themeSystem' },
];

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { preference, setPreference } = useTheme();
  const { t } = useI18n();

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className="inline-flex items-center rounded-control border border-border bg-surface-elevated p-0.5"
    >
      {OPTIONS.map((opt) => {
        const active = preference === opt.value;
        const label = t(opt.key);
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setPreference(opt.value)}
            aria-pressed={active}
            aria-label={`Theme: ${label}`}
            title={label}
            className={cn(
              'inline-flex min-h-[34px] items-center gap-1.5 rounded-compact px-2.5 py-1 text-xs font-medium transition-colors',
              active
                ? 'bg-primary text-primary-ink font-semibold'
                : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
            )}
          >
            <Icon name={opt.icon} size="sm" />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
