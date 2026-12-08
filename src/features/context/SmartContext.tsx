import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { APP_CONFIG } from '@/config/env';
import { useIdentity } from '@/features/identity/IdentityContext';
import type { OrderingMode, SmartContextState } from '@/types/domain';

const CONTEXT_STORAGE_KEY = 'dinehere-public-context';
const FAVORITES_STORAGE_KEY = 'dinehere-favorites';
const RECENTLY_VIEWED_KEY = 'dinehere-recently-viewed';

interface CartSummaryStub {
  branchId: string | null;
  branchName: string | null;
  itemCount: number;
}

interface PendingBranchSwitch {
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  branchId: string;
  branchSlug: string;
  branchName: string;
  orderingMode?: OrderingMode;
}

interface SmartContextValue {
  context: SmartContextState;
  favorites: string[];
  recentlyViewedSlugs: string[];
  cartStub: CartSummaryStub;
  pendingBranchSwitch: PendingBranchSwitch | null;
  selectRestaurantAndBranch: (params: {
    restaurantId: string;
    restaurantSlug: string;
    restaurantName: string;
    branchId: string;
    branchSlug: string;
    branchName: string;
    orderingMode?: OrderingMode;
    source?: SmartContextState['resolutionSource'];
  }) => { switched: boolean; requiresConfirmation: boolean };
  confirmPendingBranchSwitch: () => void;
  cancelPendingBranchSwitch: () => void;
  setOrderingMode: (mode: OrderingMode) => void;
  clearContext: () => void;
  toggleFavorite: (restaurantId: string) => void;
  isFavorite: (restaurantId: string) => boolean;
  recordRecentlyViewed: (restaurantSlug: string) => void;
  setSimulatedCartCount: (branchId: string, branchName: string, count: number) => void;
}

const SmartContext = createContext<SmartContextValue | undefined>(undefined);

function readStoredContext(): Partial<SmartContextState> {
  try {
    const raw = window.localStorage.getItem(CONTEXT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<SmartContextState>) : {};
  } catch {
    return {};
  }
}

function readStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function SmartContextProvider({ children }: { children: React.ReactNode }) {
  const { identityLevel } = useIdentity();

  const [stored, setStored] = useState<Partial<SmartContextState>>(() => readStoredContext());
  const [favorites, setFavorites] = useState<string[]>(() => readStringArray(FAVORITES_STORAGE_KEY));
  const [recentlyViewedSlugs, setRecentlyViewedSlugs] = useState<string[]>(() =>
    readStringArray(RECENTLY_VIEWED_KEY),
  );
  const [cartStub, setCartStub] = useState<CartSummaryStub>({
    branchId: null,
    branchName: null,
    itemCount: 0,
  });
  const [pendingBranchSwitch, setPendingBranchSwitch] = useState<PendingBranchSwitch | null>(null);

  const persistContext = useCallback((next: Partial<SmartContextState>) => {
    setStored(next);
    try {
      window.localStorage.setItem(CONTEXT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const applyBranchSelection = useCallback(
    (
      params: PendingBranchSwitch,
      source: SmartContextState['resolutionSource'] = 'manual',
    ) => {
      persistContext({
        restaurantId: params.restaurantId,
        restaurantSlug: params.restaurantSlug,
        restaurantName: params.restaurantName,
        branchId: params.branchId,
        branchSlug: params.branchSlug,
        branchName: params.branchName,
        orderingMode: params.orderingMode ?? 'dine_in',
        resolutionSource: source,
        lastResolvedAt: new Date().toISOString(),
      });
    },
    [persistContext],
  );

  const selectRestaurantAndBranch = useCallback(
    (params: {
      restaurantId: string;
      restaurantSlug: string;
      restaurantName: string;
      branchId: string;
      branchSlug: string;
      branchName: string;
      orderingMode?: OrderingMode;
      source?: SmartContextState['resolutionSource'];
    }) => {
      if (
        cartStub.itemCount > 0 &&
        cartStub.branchId &&
        cartStub.branchId !== params.branchId
      ) {
        setPendingBranchSwitch({
          restaurantId: params.restaurantId,
          restaurantSlug: params.restaurantSlug,
          restaurantName: params.restaurantName,
          branchId: params.branchId,
          branchSlug: params.branchSlug,
          branchName: params.branchName,
          orderingMode: params.orderingMode,
        });
        return { switched: false, requiresConfirmation: true };
      }

      applyBranchSelection(params, params.source ?? 'manual');
      return { switched: true, requiresConfirmation: false };
    },
    [applyBranchSelection, cartStub],
  );

  const confirmPendingBranchSwitch = useCallback(() => {
    if (!pendingBranchSwitch) return;
    setCartStub({ branchId: null, branchName: null, itemCount: 0 });
    applyBranchSelection(pendingBranchSwitch, 'manual');
    setPendingBranchSwitch(null);
  }, [applyBranchSelection, pendingBranchSwitch]);

  const cancelPendingBranchSwitch = useCallback(() => {
    setPendingBranchSwitch(null);
  }, []);

  const setOrderingMode = useCallback(
    (mode: OrderingMode) => {
      persistContext({
        ...stored,
        orderingMode: mode,
        lastResolvedAt: new Date().toISOString(),
      });
    },
    [persistContext, stored],
  );

  const clearContext = useCallback(() => {
    setStored({});
    try {
      window.localStorage.removeItem(CONTEXT_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }, []);

  const toggleFavorite = useCallback((restaurantId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(restaurantId)
        ? prev.filter((id) => id !== restaurantId)
        : [...prev, restaurantId];
      try {
        window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (restaurantId: string) => favorites.includes(restaurantId),
    [favorites],
  );

  const recordRecentlyViewed = useCallback((restaurantSlug: string) => {
    setRecentlyViewedSlugs((prev) => {
      const next = [restaurantSlug, ...prev.filter((s) => s !== restaurantSlug)].slice(0, 6);
      try {
        window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const setSimulatedCartCount = useCallback(
    (branchId: string, branchName: string, count: number) => {
      setCartStub({ branchId, branchName, itemCount: Math.max(0, count) });
    },
    [],
  );

  const context: SmartContextState = useMemo(
    () => ({
      restaurantId: stored.restaurantId ?? null,
      restaurantSlug: stored.restaurantSlug ?? null,
      restaurantName: stored.restaurantName ?? null,
      branchId: stored.branchId ?? null,
      branchSlug: stored.branchSlug ?? null,
      branchName: stored.branchName ?? null,
      tableId: stored.tableId ?? null,
      tableLabel: stored.tableLabel ?? null,
      orderingMode: stored.orderingMode ?? null,
      identityLevel,
      guestSessionActive: identityLevel === 'authenticated_guest',
      diningSessionAuthorized: false, // Public pages never grant session authorization automatically
      currency: APP_CONFIG.defaultCurrency,
      resolutionSource: stored.resolutionSource ?? 'default',
      lastResolvedAt: stored.lastResolvedAt ?? '',
    }),
    [identityLevel, stored],
  );

  const value = useMemo<SmartContextValue>(
    () => ({
      context,
      favorites,
      recentlyViewedSlugs,
      cartStub,
      pendingBranchSwitch,
      selectRestaurantAndBranch,
      confirmPendingBranchSwitch,
      cancelPendingBranchSwitch,
      setOrderingMode,
      clearContext,
      toggleFavorite,
      isFavorite,
      recordRecentlyViewed,
      setSimulatedCartCount,
    }),
    [
      context,
      favorites,
      recentlyViewedSlugs,
      cartStub,
      pendingBranchSwitch,
      selectRestaurantAndBranch,
      confirmPendingBranchSwitch,
      cancelPendingBranchSwitch,
      setOrderingMode,
      clearContext,
      toggleFavorite,
      isFavorite,
      recordRecentlyViewed,
      setSimulatedCartCount,
    ],
  );

  return <SmartContext.Provider value={value}>{children}</SmartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSmartContext(): SmartContextValue {
  const ctx = useContext(SmartContext);
  if (!ctx) {
    throw new Error('useSmartContext must be used within a SmartContextProvider');
  }
  return ctx;
}
