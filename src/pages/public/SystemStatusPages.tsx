import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SeoHead } from '@/components/ui/SeoHead';
import { PublicLayout } from '@/layouts/PublicLayout';

export function NotFoundPage() {
  return (
    <PublicLayout breadcrumbs={[{ label: 'Page Not Found' }]}>
      <SeoHead
        title="Page Not Found (404)"
        description="The requested DineHere page could not be found."
        canonicalPath="/404"
        noIndex
      />
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center sm:py-24">
        <span className="rounded-compact border border-border bg-surface-elevated px-3 py-1 text-xs font-bold text-accent-text tabular-nums">
          404 · Not Found
        </span>
        <h1 className="dh-h1 mt-4">We couldn&apos;t find that page</h1>
        <p className="mt-3 text-base text-ink-muted">
          The link may have changed, or the restaurant profile has not been published yet.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/">
            <Button variant="primary">Return Home</Button>
          </Link>
          <Link to="/discover">
            <Button variant="secondary">Discover Restaurants</Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}

export function UnexpectedErrorPage({ onReset }: { onReset?: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-16 text-center text-ink">
      <BrandLogo size="md" />
      <div className="mt-8 max-w-md rounded-card border border-border-strong bg-surface p-8 shadow-md">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-warm">
          <Icon name="warning" size="lg" className="text-brand-orange" />
        </div>
        <h1 className="dh-h2">Something unexpected happened</h1>
        <p className="mt-2 text-sm text-ink-muted">
          We ran into an unexpected display error. Your browser storage and preferences remain safe.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            variant="primary"
            onClick={() => {
              onReset?.();
              window.location.assign('/');
            }}
          >
            Reload DineHere
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-16 text-center text-ink">
      <SeoHead
        title="Scheduled Maintenance"
        description="DineHere is undergoing temporary maintenance."
        canonicalPath="/maintenance"
        noIndex
      />
      <BrandLogo size="lg" showSlogan />
      <div className="mt-8 max-w-md rounded-card border border-border bg-surface p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-warm">
          <Icon name="settings" size="lg" className="text-brand-orange" />
        </div>
        <h1 className="dh-h2">Temporary Maintenance</h1>
        <p className="mt-2 text-sm text-ink-muted">
          DineHere is performing scheduled platform updates. Public pages will be back online
          shortly.
        </p>
      </div>
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class GlobalErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // Log sanitized error message without exposing personal data
    console.error('Unhandled UI boundary error:', error.name);
  }

  render() {
    if (this.state.hasError) {
      return <UnexpectedErrorPage onReset={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}
