import { Icon } from '@/components/ui/Icon';
import { LOCALES, type SupportedLocale, useI18n } from '@/locales/i18n';
import { cn } from '@/lib/cn';

export function LanguageSelector({ className }: { className?: string }) {
  const { locale, setLocale } = useI18n();

  return (
    <label className={cn('inline-flex items-center gap-1.5 text-sm', className)}>
      <span className="sr-only">Language</span>
      <Icon name="language" size="sm" className="text-ink-muted" />
      <select
        aria-label="Select interface language"
        value={locale}
        onChange={(e) => setLocale(e.target.value as SupportedLocale)}
        className="min-h-[36px] max-w-[78px] truncate rounded-control border border-border bg-surface-elevated px-2 py-1 text-xs font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring xl:max-w-[130px]"
      >
        {LOCALES.map((loc) => (
          <option key={loc.code} value={loc.code}>
            {loc.label}
          </option>
        ))}
      </select>
    </label>
  );
}
