import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useConsent } from '@/features/consent/ConsentContext';
import { PolicyTableOfContents } from '@/features/legal/PolicyTableOfContents';
import { getActiveLegalDocuments, getArchivedVersionsForPolicy } from '@/services/legalService';
import type { LegalDocumentVersion } from '@/types/domain';

export function PolicyReader({
  policy,
  isArchiveView = false,
}: {
  policy: LegalDocumentVersion;
  isArchiveView?: boolean;
}) {
  const { openPreferences } = useConsent();
  const [searchQuery, setSearchQuery] = useState('');
  const [readingProgress, setReadingProgress] = useState(0);

  const allVersions = useMemo(
    () => getArchivedVersionsForPolicy(policy.policySlug),
    [policy.policySlug],
  );
  const relatedPolicies = useMemo(
    () =>
      getActiveLegalDocuments().filter((doc) => policy.relatedSlugs.includes(doc.policySlug)),
    [policy.relatedSlugs],
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return policy.sections;
    return policy.sections.filter((sec) => {
      const text = [
        sec.title,
        ...sec.paragraphs,
        ...(sec.bullets ?? []),
        ...(sec.table ? sec.table.rows.flat() : []),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [policy.sections, searchQuery]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadingProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setReadingProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="mx-auto max-w-content px-4 py-8 sm:px-6 lg:px-8">
      {/* Reading progress bar */}
      <div
        aria-label="Reading progress"
        role="progressbar"
        aria-valuenow={readingProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="no-print fixed left-0 right-0 top-16 z-20 h-1 bg-surface-muted"
      >
        <div
          className="h-full bg-brand-orange transition-[width] duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Top back link and metadata */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/legal"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-orange"
        >
          <Icon name="arrowLeft" size="sm" />
          <span>Back to Legal Center</span>
        </Link>

        <div className="no-print flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            <Icon name="print" size="sm" />
            <span>Print</span>
          </Button>
          {policy.policySlug === 'cookie-policy' && (
            <Button variant="primary" size="sm" onClick={openPreferences}>
              <Icon name="cookie" size="sm" />
              <span>Manage Cookie Preferences</span>
            </Button>
          )}
        </div>
      </div>

      {policy.isDraftPlaceholder && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-card border border-brand-orange bg-surface-warm p-4 text-sm text-ink"
        >
          <Icon name="info" size="md" className="mt-0.5 shrink-0 text-brand-orange" />
          <div>
            <p className="font-semibold">
              {isArchiveView ? 'Superseded Preview Version' : 'Stage 01 Development Preview Policy'}
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              Per DH-14, legal entity registration details, effective dates, and qualified local
              counsel sign-off are pending prior to commercial launch.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="mb-8 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-control border border-border bg-surface-warm">
            <Icon name={policy.iconName} size="lg" className="text-brand-orange" />
          </div>
          <div>
            <h1 className="dh-h1">{policy.title}</h1>
            <p className="mt-1 text-base text-ink-muted">{policy.description}</p>
          </div>
        </div>

        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
          <div>
            <dt className="inline font-semibold text-ink">Version: </dt>
            <dd className="inline tabular-nums">{policy.version}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Status: </dt>
            <dd className="inline capitalize">{policy.status}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Effective date: </dt>
            <dd className="inline">{policy.effectiveDate ?? 'Pending legal approval'}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Last updated: </dt>
            <dd className="inline tabular-nums">{policy.lastUpdatedAt}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">Estimated reading: </dt>
            <dd className="inline tabular-nums">{policy.readingTimeMinutes} min</dd>
          </div>
        </dl>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky sidebar TOC + search + versions */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <div className="no-print relative">
            <Icon
              name="search"
              size="sm"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search within this policy..."
              aria-label="Search within this policy"
              className="min-h-[42px] w-full rounded-control border border-border bg-surface pl-9 pr-3 text-sm text-ink"
            />
          </div>

          <PolicyTableOfContents
            sections={filteredSections}
            activeSectionId={filteredSections[0]?.id}
          />

          {allVersions.length > 1 && (
            <div className="no-print rounded-card border border-border bg-surface p-4">
              <h2 className="font-heading text-sm font-bold text-ink">Document Versions</h2>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {allVersions.map((ver) => {
                  const isCurrent = ver.version === policy.version;
                  const target =
                    ver.status === 'published'
                      ? `/legal/${ver.policySlug}`
                      : `/legal/archive/${ver.policySlug}/${ver.version}`;
                  return (
                    <li key={ver.id}>
                      <Link
                        to={target}
                        className={
                          isCurrent
                            ? 'font-semibold text-brand-orange'
                            : 'text-ink-muted hover:text-ink hover:underline'
                        }
                      >
                        v{ver.version} ({ver.status}) · {ver.lastUpdatedAt}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {relatedPolicies.length > 0 && (
            <div className="no-print rounded-card border border-border bg-surface p-4">
              <h2 className="font-heading text-sm font-bold text-ink">Related Policies</h2>
              <ul className="mt-2.5 space-y-2 text-xs">
                {relatedPolicies.map((rel) => (
                  <li key={rel.id}>
                    <Link
                      to={`/legal/${rel.policySlug}`}
                      className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink hover:underline"
                    >
                      <Icon name={rel.iconName} size="xs" className="text-brand-orange" />
                      <span>{rel.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Main policy body */}
        <article className="space-y-8 lg:col-span-8">
          {filteredSections.length === 0 ? (
            <div className="rounded-card border border-border bg-surface-elevated p-8 text-center">
              <p className="text-sm font-semibold text-ink">
                No sections match &ldquo;{searchQuery}&rdquo;.
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="mt-4"
              >
                Clear search
              </Button>
            </div>
          ) : (
            filteredSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-3 rounded-card border border-border bg-surface p-6"
              >
                <h2 className="dh-h3">
                  {section.number}. {section.title}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto pt-2">
                    <table className="w-full border-collapse rounded-control border border-border text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-border bg-surface-elevated">
                          {section.table.headers.map((h) => (
                            <th key={h} scope="col" className="px-3 py-2.5 font-semibold text-ink">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-2.5 text-ink-muted">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))
          )}
        </article>
      </div>
    </div>
  );
}
