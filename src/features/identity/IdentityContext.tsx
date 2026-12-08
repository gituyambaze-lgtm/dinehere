import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSupabaseClient } from '@/services/supabase';
import type { IdentityLevel } from '@/types/domain';

interface IdentityContextValue {
  identityLevel: IdentityLevel;
  customerLabel: string | null;
  isRestoringSession: boolean;
  /**
   * Establishes a scoped guest identity only when needed for protected customer actions.
   * Never invoked automatically on public page loads.
   */
  establishGuestIdentity: () => void;
  clearGuestIdentity: () => void;
  authNotice: string | null;
  dismissAuthNotice: () => void;
}

const GUEST_STORAGE_KEY = 'dinehere-guest-session-flag';

const IdentityContext = createContext<IdentityContextValue | undefined>(undefined);

export function IdentityProvider({ children }: { children: React.ReactNode }) {
  const [identityLevel, setIdentityLevel] = useState<IdentityLevel>('public_visitor');
  const [customerLabel, setCustomerLabel] = useState<string | null>(null);
  const [isRestoringSession, setIsRestoringSession] = useState<boolean>(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseClient();

    // Only restore an already-existing valid session; never create anonymous records on load.
    if (supabase) {
      setIsRestoringSession(true);
      supabase.auth
        .getSession()
        .then(({ data }) => {
          if (!active) return;
          if (data.session?.user) {
            setIdentityLevel('registered_customer');
            setCustomerLabel(data.session.user.email ?? 'Signed-in diner');
          }
        })
        .catch(() => {
          // Safe fallback to public_visitor
        })
        .finally(() => {
          if (active) setIsRestoringSession(false);
        });
    } else {
      try {
        if (window.sessionStorage.getItem(GUEST_STORAGE_KEY) === 'active') {
          setIdentityLevel('authenticated_guest');
          setCustomerLabel('Guest session');
        }
      } catch {
        // Ignore storage restrictions
      }
    }

    return () => {
      active = false;
    };
  }, []);

  const establishGuestIdentity = useCallback(() => {
    setIdentityLevel((prev) => (prev === 'registered_customer' ? prev : 'authenticated_guest'));
    setCustomerLabel((prev) => prev ?? 'Guest session');
    try {
      window.sessionStorage.setItem(GUEST_STORAGE_KEY, 'active');
    } catch {
      // Ignore storage restrictions
    }
    setAuthNotice('Guest context prepared. No account creation is required to browse or order.');
  }, []);

  const clearGuestIdentity = useCallback(() => {
    setIdentityLevel('public_visitor');
    setCustomerLabel(null);
    try {
      window.sessionStorage.removeItem(GUEST_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const value = useMemo<IdentityContextValue>(
    () => ({
      identityLevel,
      customerLabel,
      isRestoringSession,
      establishGuestIdentity,
      clearGuestIdentity,
      authNotice,
      dismissAuthNotice: () => setAuthNotice(null),
    }),
    [identityLevel, customerLabel, isRestoringSession, establishGuestIdentity, clearGuestIdentity, authNotice],
  );

  return <IdentityContext.Provider value={value}>{children}</IdentityContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useIdentity(): IdentityContextValue {
  const ctx = useContext(IdentityContext);
  if (!ctx) {
    throw new Error('useIdentity must be used within an IdentityProvider');
  }
  return ctx;
}
