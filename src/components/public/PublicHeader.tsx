import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MobileNavigation } from '@/components/public/MobileNavigation';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { ThemeSwitcher } from '@/components/shared/ThemeSwitcher';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { PUBLIC_NAV_ITEMS } from '@/config/navigation';
import { useI18n } from '@/locales/i18n';
import { cn } from '@/lib/cn';

export function PublicHeader() {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center rounded-control py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary navigation">
          {PUBLIC_NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/'
                ? pathname === '/'
                : item.children
                  ? item.children.some((c) => pathname.startsWith(c.to))
                  : pathname.startsWith(item.to);

            if (item.children) {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={cn(
                      'inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap rounded-control px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm',
                      isActive
                        ? 'font-semibold text-ink underline decoration-brand-orange decoration-2 underline-offset-8'
                        : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                    )}
                  >
                    <span>{item.label}</span>
                    <Icon name="chevronDown" size="sm" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full w-72 pt-1.5">
                      <div className="rounded-card border border-border-strong bg-surface p-2 shadow-lg">
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={() => setDropdownOpen(false)}
                            className="block rounded-control p-2.5 hover:bg-surface-elevated"
                          >
                            <span className="block text-sm font-semibold text-ink">
                              {child.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-ink-muted">
                              {child.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[40px] items-center whitespace-nowrap rounded-control px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm',
                  isActive
                    ? 'font-semibold text-ink underline decoration-brand-orange decoration-2 underline-offset-8'
                    : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop utility & auth actions */}
        <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
          <ThemeSwitcher compact />
          <LanguageSelector />
          <Link to="/login" className="shrink-0">
            <Button variant="secondary" size="sm">
              {t('navLogin')}
            </Button>
          </Link>
          <Link to="/partnerships?type=onboarding" className="shrink-0">
            <Button variant="primary" size="sm">
              {t('navGetStarted')}
            </Button>
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher compact />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-border bg-surface-elevated text-ink hover:bg-surface-muted"
          >
            <Icon name="menu" size="lg" />
          </button>
        </div>
      </div>

      <MobileNavigation isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
