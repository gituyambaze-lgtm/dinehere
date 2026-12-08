import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Icon } from '@/components/ui/Icon';
import { FOOTER_LINK_GROUPS } from '@/config/navigation';
import { useConsent } from '@/features/consent/ConsentContext';

export function PublicFooter() {
  const { openPreferences } = useConsent();

  return (
    <footer className="border-t border-border bg-surface-elevated text-ink">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <BrandLogo size="md" showSlogan />
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              Connected digital menus, smart QR context, and restaurant operations built initially
              for Rwanda. Identify automatically. Ask only when necessary.
            </p>
            <div className="space-y-1.5 text-xs text-ink-muted">
              <p className="inline-flex items-center gap-1.5">
                <Icon name="globe" size="xs" className="text-brand-orange" />
                <span>Canonical domain: https://dinehere.rw</span>
              </p>
              <p className="block">
                Verified inquiries:{' '}
                <Link
                  to="/partnerships"
                  className="font-medium text-ink underline underline-offset-2"
                >
                  Partnership &amp; Demo Request Form
                </Link>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title} className="space-y-3">
                <h2 className="font-heading text-sm font-semibold text-ink">{group.title}</h2>
                <ul className="space-y-2 text-sm">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-ink-muted transition-colors hover:text-ink hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} DineHere. Better dining starts here. Stage 01 Public
            Platform Foundation.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex items-center gap-1.5 font-medium text-ink underline underline-offset-2 hover:text-brand-orange"
            >
              <Icon name="cookie" size="xs" />
              <span>Cookie Preferences</span>
            </button>
            <Link to="/legal/data-rights" className="hover:text-ink hover:underline">
              Privacy Requests
            </Link>
            <Link to="/legal" className="hover:text-ink hover:underline">
              Legal Center
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
