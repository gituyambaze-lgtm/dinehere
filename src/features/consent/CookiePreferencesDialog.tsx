import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useConsent } from '@/features/consent/ConsentContext';

interface CategoryRow {
  key: 'functional' | 'analytics' | 'marketing';
  title: string;
  description: string;
  icon: 'settings' | 'analytics' | 'bell';
}

const OPTIONAL_CATEGORIES: CategoryRow[] = [
  {
    key: 'functional',
    title: 'Functional Storage',
    description:
      'Remembers your recently viewed venues, local favorite list, and selected branch context across visits.',
    icon: 'settings',
  },
  {
    key: 'analytics',
    title: 'Analytics Cookies',
    description:
      'Helps measure page performance and aggregated navigation patterns. Disabled by default until enabled.',
    icon: 'analytics',
  },
  {
    key: 'marketing',
    title: 'Marketing Cookies',
    description:
      'Supports campaign attribution and promotional measurement. Currently inactive and disabled by default.',
    icon: 'bell',
  },
];

export function CookiePreferencesDialog() {
  const {
    preferences,
    isPreferencesOpen,
    closePreferences,
    acceptAllOptional,
    rejectAllOptional,
    savePreferences,
  } = useConsent();

  const [functional, setFunctional] = useState(preferences.functional);
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [marketing, setMarketing] = useState(preferences.marketing);

  useEffect(() => {
    if (isPreferencesOpen) {
      setFunctional(preferences.functional);
      setAnalytics(preferences.analytics);
      setMarketing(preferences.marketing);
    }
  }, [isPreferencesOpen, preferences]);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreferences();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPreferencesOpen, closePreferences]);

  if (!isPreferencesOpen) return null;

  const stateMap = { functional, analytics, marketing };
  const setterMap = {
    functional: setFunctional,
    analytics: setAnalytics,
    marketing: setMarketing,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-dialog border border-border-strong bg-surface p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Icon name="cookie" size="lg" className="text-brand-orange" />
            <div>
              <h2 id="cookie-prefs-title" className="dh-h4">
                Manage Cookie Preferences
              </h2>
              <p className="text-xs text-ink-muted">
                Policy version {preferences.policyVersion}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closePreferences}
            aria-label="Close cookie preferences"
            className="inline-flex h-10 w-10 items-center justify-center rounded-control text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <Icon name="close" size="md" />
          </button>
        </div>

        <p className="mt-3 text-sm text-ink-muted">
          Choose which optional storage categories you allow. Strictly necessary storage cannot be
          disabled because it protects core site security and remembers your choices.{' '}
          <Link
            to="/legal/cookie-policy"
            onClick={closePreferences}
            className="font-medium text-ink underline underline-offset-2"
          >
            View Cookie Policy
          </Link>
        </p>

        <div className="mt-5 space-y-3">
          <div className="flex items-start justify-between gap-4 rounded-card border border-border bg-surface-elevated p-4">
            <div className="flex items-start gap-3">
              <Icon name="lock" size="md" className="mt-0.5 text-ink" />
              <div>
                <p className="text-sm font-semibold text-ink">Strictly Necessary (Always Active)</p>
                <p className="mt-1 text-xs text-ink-muted">
                  Theme preference, language selection, consent record, and session integrity.
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-compact border border-border bg-surface px-2 py-1 text-xs font-semibold text-ink">
              Required
            </span>
          </div>

          {OPTIONAL_CATEGORIES.map((cat) => {
            const checked = stateMap[cat.key];
            return (
              <label
                key={cat.key}
                className="flex cursor-pointer items-start justify-between gap-4 rounded-card border border-border bg-surface p-4 hover:border-border-strong"
              >
                <div className="flex items-start gap-3">
                  <Icon name={cat.icon} size="md" className="mt-0.5 text-brand-orange" />
                  <div>
                    <span className="block text-sm font-semibold text-ink">{cat.title}</span>
                    <span className="mt-1 block text-xs text-ink-muted">{cat.description}</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => setterMap[cat.key](e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#F4511E]"
                />
              </label>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={rejectAllOptional}>
              Reject Optional
            </Button>
            <Button variant="secondary" size="sm" onClick={acceptAllOptional}>
              Accept All
            </Button>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => savePreferences({ functional, analytics, marketing })}
          >
            Save My Choices
          </Button>
        </div>
      </div>
    </div>
  );
}
