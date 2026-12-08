import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { SeoHead } from '@/components/ui/SeoHead';
import { PolicyReader } from '@/features/legal/PolicyReader';
import { PublicLayout } from '@/layouts/PublicLayout';
import { getActivePolicyBySlug, getPolicyArchiveVersion } from '@/services/legalService';

export function PolicyReaderPage({ isArchive = false }: { isArchive?: boolean }) {
  const { policySlug = '', version = '' } = useParams();

  const policy = isArchive
    ? getPolicyArchiveVersion(policySlug, version)
    : getActivePolicyBySlug(policySlug);

  if (!policy) {
    return (
      <PublicLayout
        breadcrumbs={[
          { label: 'Legal Center', to: '/legal' },
          { label: 'Document Unavailable' },
        ]}
      >
        <SeoHead
          title="Policy Document Unavailable"
          description="The requested legal policy version is unavailable or has not been published."
          canonicalPath={`/legal/${policySlug}`}
          noIndex
        />
        <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
          <EmptyState
            icon="legal"
            title="Policy document unavailable"
            description="Only published policies and archived superseded versions are accessible publicly. Draft policies are not served."
            action={
              <Link to="/legal">
                <Button variant="primary">Return to Legal Center</Button>
              </Link>
            }
          />
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout
      breadcrumbs={[
        { label: 'Legal Center', to: '/legal' },
        ...(isArchive
          ? [
              { label: policy.shortTitle, to: `/legal/${policy.policySlug}` },
              { label: `Archive v${policy.version}` },
            ]
          : [{ label: policy.shortTitle }]),
      ]}
    >
      <SeoHead
        title={`${policy.title} — DineHere Legal Center`}
        description={policy.description}
        canonicalPath={
          isArchive
            ? `/legal/archive/${policy.policySlug}/${policy.version}`
            : `/legal/${policy.policySlug}`
        }
        noIndex={isArchive || policy.isDraftPlaceholder}
      />
      <PolicyReader policy={policy} isArchiveView={isArchive} />
    </PublicLayout>
  );
}
