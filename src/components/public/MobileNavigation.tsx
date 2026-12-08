import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { ThemeSwitcher } from '@/components/shared/ThemeSwitcher';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { PUBLIC_NAV_ITEMS } from '@/config/navigation';
import { useI18n } from '@/locales/i18n';
import { cn } from '@/lib/cn';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const { pathname } = useLocation();
  const { t } = useI18n();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-surface p-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control text-ink hover:bg-surface-muted"
          >
            <Icon name="close" size="lg" />
          </button>
        </div>

        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto" aria-label="Primary mobile">
          {PUBLIC_NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
            return (
              <div key={item.to} className="space-y-1">
                <Link
                  to={item.to}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between rounded-control px-3 py-2 text-base font-medium',
                    isActive
                      ? 'bg-surface-warm font-semibold text-ink border-l-4 border-brand-orange'
                      : 'text-ink hover:bg-surface-muted',
                  )}
                >
                  <span>{item.label}</span>
                  <Icon name="chevronRight" size="sm" className="text-ink-muted" />
                </Link>
                {item.children && (
                  <div className="ml-3 space-y-1 border-l border-border pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        onClick={onClose}
                        className="flex min-h-[40px] items-center rounded-control px-2 py-1.5 text-sm text-ink-muted hover:bg-surface-muted hover:text-ink"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            to="/legal"
            onClick={onClose}
            className="flex min-h-[44px] items-center justify-between rounded-control px-3 py-2 text-base font-medium text-ink hover:bg-surface-muted"
          >
            <span>{t('navLegal')}</span>
            <Icon name="chevronRight" size="sm" className="text-ink-muted" />
          </Link>
        </nav>

        <div className="mt-4 space-y-3 border-t border-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ThemeSwitcher compact />
            <LanguageSelector />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link to="/login" onClick={onClose} className="w-full">
              <Button variant="secondary" className="w-full">
                {t('navLogin')}
              </Button>
            </Link>
            <Link to="/partnerships?type=onboarding" onClick={onClose} className="w-full">
              <Button variant="primary" className="w-full">
                {t('navGetStarted')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
