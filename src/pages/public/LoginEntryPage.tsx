import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { useIdentity } from '@/features/identity/IdentityContext';
import { PublicLayout } from '@/layouts/PublicLayout';

export function LoginEntryPage() {
  const { identityLevel, establishGuestIdentity, clearGuestIdentity } = useIdentity();

  return (
    <PublicLayout breadcrumbs={[{ label: 'Account & Sign-In' }]}>
      <SeoHead
        title="Sign In & Guest Access"
        description="Learn how DineHere separates guest dining access from restaurant staff and business authentication."
        canonicalPath="/login"
        noIndex
      />

      <section className="bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <h1 className="dh-h1">Sign In &amp; Access Entry</h1>
            <p className="text-base text-ink-muted">
              DineHere keeps guest dining frictionless while isolating restaurant and staff portals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-card border border-border bg-surface p-6">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-control bg-surface-warm text-brand-orange">
                  <Icon name="user" size="md" />
                </div>
                <h2 className="dh-h3">For Diners (Guest Access)</h2>
                <p className="text-sm text-ink-muted">
                  No account is required to discover restaurants, check branch hours, or browse
                  digital menus. Current status:{' '}
                  <strong className="text-ink">{identityLevel.replace('_', ' ')}</strong>.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link to="/discover">
                  <Button variant="primary" size="sm">
                    Browse Restaurants
                  </Button>
                </Link>
                {identityLevel === 'public_visitor' ? (
                  <Button variant="secondary" size="sm" onClick={establishGuestIdentity}>
                    Test Guest Context
                  </Button>
                ) : (
                  <Button variant="secondary" size="sm" onClick={clearGuestIdentity}>
                    Reset to Visitor
                  </Button>
                )}
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-card border border-border bg-surface p-6">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-control bg-surface-warm text-brand-orange">
                  <Icon name="business" size="md" />
                </div>
                <h2 className="dh-h3">For Restaurant Owners &amp; Staff</h2>
                <p className="text-sm text-ink-muted">
                  Merchant dashboards, staff queues, and kitchen displays launch in Stage 02 with
                  tenant-scoped role authentication and MFA.
                </p>
              </div>
              <div className="mt-6">
                <Link to="/partnerships?type=onboarding">
                  <Button variant="secondary" size="sm">
                    Request Pilot Onboarding
                  </Button>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
