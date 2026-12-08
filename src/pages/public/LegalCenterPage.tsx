import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '@/components/shared/HeroSection';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { useConsent } from '@/features/consent/ConsentContext';
import { PolicyCard } from '@/features/legal/PolicyCard';
import { PublicLayout } from '@/layouts/PublicLayout';
import { getActiveLegalDocuments } from '@/services/legalService';

export function LegalCenterPage() {
  const { openPreferences } = useConsent();
  const [searchQuery, setSearchQuery] = useState('');
  const policies = useMemo(() => getActiveLegalDocuments(), []);

  const filteredPolicies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return policies;
    return policies.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sections.some((s) => s.title.toLowerCase().includes(q)),
    );
  }, [policies, searchQuery]);

  return (
    <PublicLayout breadcrumbs={[{ label: 'Legal Center' }]}>
      <SeoHead
        title="Legal Center — Terms, Policies & Privacy"
        description="Access DineHere terms of service, privacy policy, cookie policy, security policy, and data rights information."
        canonicalPath="/legal"
      />

      <HeroSection
        eyebrow="DH-010 · Legal & Privacy Center"
        title="DineHere Legal Center"
        description="Access our terms, privacy disclosures, cookie documentation, and restaurant partner terms in one searchable location."
        actions={
          <>
            <Link to="/legal/terms-of-service">
              <Button variant="primary">
                <Icon name="document" size="sm" />
                <span>Read Terms of Service</span>
              </Button>
            </Link>
            <Button variant="secondary" onClick={openPreferences}>
              <Icon name="cookie" size="sm" />
              <span>Manage Cookie Preferences</span>
            </Button>
          </>
        }
        media={
          <div className="rounded-card border border-border-strong bg-surface-elevated p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-control bg-primary text-primary-ink">
                <Icon name="legal" size="lg" />
              </div>
              <div>
                <h2 className="dh-h4">Our Transparency Commitment</h2>
                <p className="text-xs text-ink-muted">Aligned with DH-14 &amp; Rwanda Law No. 058/2021</p>
              </div>
            </div>
            <p className="text-sm text-ink-muted">
              Only published policies are served on active public routes. Draft documents remain
              internal, and superseded versions stay accessible in the document archive for
              transparency.
            </p>
            <div className="rounded-control border border-border bg-surface p-3 text-xs text-ink-muted">
              <strong className="text-ink">Status Note:</strong> Formal contracting entity
              registration details and counsel-approved effective dates are pending before live
              commercial operations (DH-14).
            </div>
          </div>
        }
      />

      <section className="bg-surface-elevated py-12 sm:py-16">
        <div className="mx-auto max-w-content space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Published Policies"
              title="Browse all legal & privacy documents"
              description="Each document includes a table of contents, in-document search, print view, and version history."
            />

            <div className="relative w-full sm:w-72">
              <Icon
                name="search"
                size="sm"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search policies..."
                aria-label="Search policies"
                className="min-h-[44px] w-full rounded-control border border-border-strong bg-surface pl-9 pr-3 text-sm text-ink"
              />
            </div>
          </div>

          {filteredPolicies.length === 0 ? (
            <EmptyState
              icon="legal"
              title="No matching policy documents"
              description="Try clearing your search filter or browsing all legal documents."
              action={
                <Button variant="secondary" onClick={() => setSearchQuery('')}>
                  Show All Policies
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPolicies.map((policy) => (
                <PolicyCard key={policy.id} policy={policy} />
              ))}
            </div>
          )}

          {/* Data rights & compliance contact box */}
          <div className="grid grid-cols-1 gap-4 rounded-card border border-border bg-surface p-6 md:grid-cols-3">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                <Icon name="shield" size="sm" className="text-brand-orange" />
                <span>Data Rights Requests</span>
              </p>
              <p className="text-xs text-ink-muted">
                Review how access, correction, and deletion requests are processed.
              </p>
              <Link
                to="/legal/data-rights"
                className="inline-block pt-1 text-xs font-semibold text-ink underline"
              >
                Open Data Rights Guide
              </Link>
            </div>

            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                <Icon name="cookie" size="sm" className="text-brand-orange" />
                <span>Cookie &amp; Storage Choices</span>
              </p>
              <p className="text-xs text-ink-muted">
                Inspect active browser keys and update consent preferences anytime.
              </p>
              <button
                type="button"
                onClick={openPreferences}
                className="pt-1 text-xs font-semibold text-ink underline"
              >
                Manage Preferences
              </button>
            </div>

            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                <Icon name="message" size="sm" className="text-brand-orange" />
                <span>Verified Legal Inquiries</span>
              </p>
              <p className="text-xs text-ink-muted">
                Pending verified corporate contact publishing, direct inquiries through our form.
              </p>
              <Link
                to="/partnerships"
                className="inline-block pt-1 text-xs font-semibold text-ink underline"
              >
                Open Inquiry Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
