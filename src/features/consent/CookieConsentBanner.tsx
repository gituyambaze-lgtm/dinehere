import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useConsent } from '@/features/consent/ConsentContext';
import { useI18n } from '@/locales/i18n';

export function CookieConsentBanner() {
  const { isBannerVisible, acceptAllOptional, rejectAllOptional, openPreferences } = useConsent();
  const { t } = useI18n();

  if (!isBannerVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="no-print fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-4xl rounded-card border border-border-strong bg-surface p-4 shadow-lg sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Icon name="cookie" size="md" className="text-brand-orange" />
            <h2 className="font-heading text-sm font-bold text-ink sm:text-base">
              {t('cookieBannerTitle')}
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
            {t('cookieBannerBody')}{' '}
            <Link to="/legal/cookie-policy" className="font-medium text-ink underline underline-offset-2">
              Read Cookie Policy
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
          <Button variant="secondary" size="sm" onClick={rejectAllOptional}>
            {t('cookieRejectAll')}
          </Button>
          <Button variant="tertiary" size="sm" onClick={openPreferences}>
            {t('cookieManage')}
          </Button>
          <Button variant="primary" size="sm" onClick={acceptAllOptional}>
            {t('cookieAcceptAll')}
          </Button>
        </div>
      </div>
    </aside>
  );
}
