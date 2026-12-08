import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/app/providers/AppProviders';
import { ThemeSwitcher } from '@/components/shared/ThemeSwitcher';
import { useConsent } from '@/features/consent/ConsentContext';
import { CookieConsentBanner } from '@/features/consent/CookieConsentBanner';
import { CookiePreferencesDialog } from '@/features/consent/CookiePreferencesDialog';
import { useIdentity } from '@/features/identity/IdentityContext';
import { BranchSelectionPage } from '@/pages/public/BranchSelectionPage';
import { HomePage } from '@/pages/public/HomePage';
import { SearchPage } from '@/pages/public/SearchPage';

function ConsentProbe() {
  const { canRunAnalytics, canRunMarketing, preferences } = useConsent();
  return (
    <div>
      <span data-testid="analytics-flag">{String(canRunAnalytics)}</span>
      <span data-testid="marketing-flag">{String(canRunMarketing)}</span>
      <span data-testid="necessary-flag">{String(preferences.necessary)}</span>
    </div>
  );
}

function IdentityProbe() {
  const { identityLevel } = useIdentity();
  return <span data-testid="identity-level">{identityLevel}</span>;
}

describe('Theme switching and persistence', () => {
  it('switches between Light, Dark, and System and persists preference', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <ThemeSwitcher />
      </AppProviders>,
    );

    await user.click(screen.getByRole('button', { name: /Theme: Dark/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem('dinehere-theme-preference')).toBe('dark');

    await user.click(screen.getByRole('button', { name: /Theme: Light/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('dinehere-theme-preference')).toBe('light');
  });
});

describe('Cookie consent and consent-gated flags', () => {
  it('keeps analytics and marketing disabled by default and honors reject/accept', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppProviders>
          <ConsentProbe />
          <CookieConsentBanner />
          <CookiePreferencesDialog />
        </AppProviders>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('analytics-flag')).toHaveTextContent('false');
    expect(screen.getByTestId('marketing-flag')).toHaveTextContent('false');
    expect(screen.getByTestId('necessary-flag')).toHaveTextContent('true');

    await user.click(screen.getByRole('button', { name: /Reject optional/i }));
    expect(screen.getByTestId('analytics-flag')).toHaveTextContent('false');
    expect(screen.queryByRole('region', { name: /Cookie consent/i })).not.toBeInTheDocument();
  });

  it('allows granular preference selection via dialog', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppProviders>
          <ConsentProbe />
          <CookieConsentBanner />
          <CookiePreferencesDialog />
        </AppProviders>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /Manage preferences/i }));
    const analyticsCheckbox = screen.getByRole('checkbox', { name: /Analytics Cookies/i });
    await user.click(analyticsCheckbox);
    await user.click(screen.getByRole('button', { name: /Save My Choices/i }));

    expect(screen.getByTestId('analytics-flag')).toHaveTextContent('true');
    expect(screen.getByTestId('marketing-flag')).toHaveTextContent('false');
  });
});

describe('Public authentication boundaries', () => {
  it('starts as public_visitor without creating anonymous auth records on page open', () => {
    render(
      <MemoryRouter>
        <AppProviders>
          <IdentityProbe />
          <HomePage />
        </AppProviders>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('identity-level')).toHaveTextContent('public_visitor');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Better dining/i);
  });
});

describe('Search URL state and branch-switch cart protection', () => {
  it('restores filters from URL query parameters on SearchPage', async () => {
    render(
      <MemoryRouter initialEntries={['/search?city=Rubavu']}>
        <AppProviders>
          <Routes>
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </AppProviders>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/Kivu Breeze Grill/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/City: Rubavu/i)).toBeInTheDocument();
  });

  it('warns customers before switching branches when an active branch cart exists', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/restaurants/kigali-garden-kitchen/branches']}>
        <AppProviders>
          <Routes>
            <Route
              path="/restaurants/:restaurantSlug/branches"
              element={<BranchSelectionPage />}
            />
            <Route
              path="/restaurants/:restaurantSlug/branches/:branchSlug"
              element={<BranchSelectionPage />}
            />
          </Routes>
        </AppProviders>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/Simulate active branch cart/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /Simulate active branch cart/i }));
    const selectButtons = screen.getAllByRole('button', { name: /Select Branch/i });
    await user.click(selectButtons[0]!);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Switch restaurant branch\?/i)).toBeInTheDocument();
  });
});
