import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { ThemeProvider } from '@/design-system/themes/theme';
import { ConsentProvider } from '@/features/consent/ConsentContext';
import { SmartContextProvider } from '@/features/context/SmartContext';
import { IdentityProvider } from '@/features/identity/IdentityContext';
import { I18nProvider } from '@/locales/i18n';
import { GlobalErrorBoundary } from '@/pages/public/SystemStatusPages';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <GlobalErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <I18nProvider>
            <ConsentProvider>
              <IdentityProvider>
                <SmartContextProvider>{children}</SmartContextProvider>
              </IdentityProvider>
            </ConsentProvider>
          </I18nProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </GlobalErrorBoundary>
  );
}
