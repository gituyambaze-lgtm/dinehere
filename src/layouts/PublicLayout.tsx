import React, { useEffect, useState } from 'react';
import { PublicFooter } from '@/components/public/PublicFooter';
import { PublicHeader } from '@/components/public/PublicHeader';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/shared/Breadcrumbs';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';
import { Icon } from '@/components/ui/Icon';
import { CookieConsentBanner } from '@/features/consent/CookieConsentBanner';
import { CookiePreferencesDialog } from '@/features/consent/CookiePreferencesDialog';
import { useSmartContext } from '@/features/context/SmartContext';
import { useIdentity } from '@/features/identity/IdentityContext';
import { useI18n } from '@/locales/i18n';

export interface PublicLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  showContextStrip?: boolean;
}

export function PublicLayout({
  children,
  breadcrumbs,
  showContextStrip = false,
}: PublicLayoutProps) {
  const { t } = useI18n();
  const {
    context,
    pendingBranchSwitch,
    confirmPendingBranchSwitch,
    cancelPendingBranchSwitch,
  } = useSmartContext();
  const { authNotice, dismissAuthNotice } = useIdentity();
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );

  useEffect(() => {
    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-ink"
      >
        {t('skipToContent')}
      </a>

      <PublicHeader />

      {isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-border bg-brand-charcoal px-4 py-2 text-center text-xs font-medium text-brand-white"
        >
          <span className="inline-flex items-center gap-2">
            <Icon name="offline" size="sm" className="text-brand-orange" />
            <span>
              You are currently offline. Cached public information may remain readable, but live
              availability and submissions require reconnection.
            </span>
          </span>
        </div>
      )}

      {showContextStrip && context.branchName && (
        <div className="border-b border-border bg-surface-warm">
          <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 font-medium text-ink">
              <Icon name="location" size="sm" className="text-brand-orange" />
              <span>
                Active context: <strong>{context.restaurantName}</strong> · {context.branchName} (
                {context.orderingMode === 'takeaway'
                  ? 'Takeaway'
                  : context.orderingMode === 'delivery'
                    ? 'Delivery'
                    : 'Dine-in'}
                )
              </span>
            </div>
            <span className="text-ink-muted">Currency: {context.currency}</span>
          </div>
        </div>
      )}

      {authNotice && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-border bg-surface-elevated px-4 py-2 text-xs text-ink"
        >
          <div className="mx-auto flex max-w-content items-center justify-between gap-4 sm:px-2">
            <span>{authNotice}</span>
            <button
              type="button"
              onClick={dismissAuthNotice}
              aria-label="Dismiss notification"
              className="rounded-compact p-1 hover:bg-surface-muted"
            >
              <Icon name="close" size="xs" />
            </button>
          </div>
        </div>
      )}

      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="border-b border-border bg-surface">
          <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <PublicFooter />

      <CookieConsentBanner />
      <CookiePreferencesDialog />

      <ConfirmationDialog
        isOpen={Boolean(pendingBranchSwitch)}
        title="Switch restaurant branch?"
        description={
          pendingBranchSwitch
            ? `Switching to ${pendingBranchSwitch.branchName} will clear items currently held in your active branch cart so incompatible pricing or availability is not carried across branches.`
            : ''
        }
        confirmLabel="Switch Branch & Clear Cart"
        cancelLabel="Keep Current Branch"
        onConfirm={confirmPendingBranchSwitch}
        onCancel={cancelPendingBranchSwitch}
      />
    </div>
  );
}
