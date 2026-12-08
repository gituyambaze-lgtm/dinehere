import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { cookiePreferencesSchema } from '@/schemas/public';
import type { CookiePreferences } from '@/types/domain';

const CONSENT_STORAGE_KEY = 'dinehere-cookie-consent';
export const CURRENT_COOKIE_POLICY_VERSION = '2026-12-04.v1';

interface ConsentContextValue {
  preferences: CookiePreferences;
  hasDecided: boolean;
  isBannerVisible: boolean;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAllOptional: () => void;
  rejectAllOptional: () => void;
  savePreferences: (choices: Pick<CookiePreferences, 'functional' | 'analytics' | 'marketing'>) => void;
  canRunFunctional: boolean;
  canRunAnalytics: boolean;
  canRunMarketing: boolean;
}

const DEFAULT_PREFERENCES: CookiePreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  marketing: false,
  policyVersion: CURRENT_COOKIE_POLICY_VERSION,
  updatedAt: '',
};

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

function readStoredConsent(): { preferences: CookiePreferences; hasDecided: boolean } {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) {
      return { preferences: DEFAULT_PREFERENCES, hasDecided: false };
    }
    const parsed = cookiePreferencesSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return { preferences: DEFAULT_PREFERENCES, hasDecided: false };
    }
    if (parsed.data.policyVersion !== CURRENT_COOKIE_POLICY_VERSION) {
      return { preferences: DEFAULT_PREFERENCES, hasDecided: false };
    }
    return { preferences: parsed.data, hasDecided: true };
  } catch {
    return { preferences: DEFAULT_PREFERENCES, hasDecided: false };
  }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => readStoredConsent(), []);
  const [preferences, setPreferences] = useState<CookiePreferences>(initial.preferences);
  const [hasDecided, setHasDecided] = useState<boolean>(initial.hasDecided);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState<boolean>(false);

  const persistConsent = useCallback((next: CookiePreferences) => {
    setPreferences(next);
    setHasDecided(true);
    setIsPreferencesOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write restrictions
    }
  }, []);

  const acceptAllOptional = useCallback(() => {
    persistConsent({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      policyVersion: CURRENT_COOKIE_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
    });
  }, [persistConsent]);

  const rejectAllOptional = useCallback(() => {
    persistConsent({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
      policyVersion: CURRENT_COOKIE_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
    });
  }, [persistConsent]);

  const savePreferences = useCallback(
    (choices: Pick<CookiePreferences, 'functional' | 'analytics' | 'marketing'>) => {
      persistConsent({
        necessary: true,
        functional: Boolean(choices.functional),
        analytics: Boolean(choices.analytics),
        marketing: Boolean(choices.marketing),
        policyVersion: CURRENT_COOKIE_POLICY_VERSION,
        updatedAt: new Date().toISOString(),
      });
    },
    [persistConsent],
  );

  // Guard consent-dependent script activation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    (window as unknown as { __DINEHERE_CONSENT__?: CookiePreferences }).__DINEHERE_CONSENT__ =
      preferences;
  }, [preferences]);

  const value = useMemo<ConsentContextValue>(
    () => ({
      preferences,
      hasDecided,
      isBannerVisible: !hasDecided,
      isPreferencesOpen,
      openPreferences: () => setIsPreferencesOpen(true),
      closePreferences: () => setIsPreferencesOpen(false),
      acceptAllOptional,
      rejectAllOptional,
      savePreferences,
      canRunFunctional: hasDecided && preferences.functional,
      canRunAnalytics: hasDecided && preferences.analytics,
      canRunMarketing: hasDecided && preferences.marketing,
    }),
    [
      preferences,
      hasDecided,
      isPreferencesOpen,
      acceptAllOptional,
      rejectAllOptional,
      savePreferences,
    ],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return ctx;
}
