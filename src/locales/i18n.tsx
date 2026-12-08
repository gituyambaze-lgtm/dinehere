import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type SupportedLocale = 'en' | 'rw' | 'fr';

const LOCALE_STORAGE_KEY = 'dinehere-locale';

export interface LocaleInfo {
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
  status: 'complete' | 'preview';
}

// eslint-disable-next-line react-refresh/only-export-components
export const LOCALES: LocaleInfo[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', status: 'complete' },
  { code: 'rw', label: 'Kinyarwanda (Preview)', nativeLabel: 'Ikinyarwanda (Icyitegererezo)', status: 'preview' },
  { code: 'fr', label: 'French (Preview)', nativeLabel: 'Français (Aperçu)', status: 'preview' },
];

const MESSAGES = {
  en: {
    brandSlogan: 'Better dining starts here.',
    skipToContent: 'Skip to main content',
    navHome: 'Home',
    navDiscover: 'Discover',
    navHowItWorks: 'How It Works',
    navForRestaurants: 'For Restaurants',
    navPricing: 'Pricing',
    navAbout: 'About DineHere',
    navPartnerships: 'Partnerships & Demo',
    navLegal: 'Legal Center',
    navLogin: 'Log In',
    navGetStarted: 'Get Started',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    cookieBannerTitle: 'Your privacy & cookie choices',
    cookieBannerBody:
      'DineHere uses strictly necessary storage for theme, language, and session safety. Optional analytics or marketing cookies remain disabled unless you choose to allow them.',
    cookieAcceptAll: 'Accept all optional',
    cookieRejectAll: 'Reject optional',
    cookieManage: 'Manage preferences',
  },
  rw: {
    brandSlogan: 'Better dining starts here.',
    skipToContent: 'Simbukira ku bikubiyemo',
    navHome: 'Ahabanza',
    navDiscover: 'Shakisha',
    navHowItWorks: 'Uko bikora',
    navForRestaurants: 'Ku Maresitora',
    navPricing: 'Ibiciro',
    navAbout: 'Ibyerekeye DineHere',
    navPartnerships: 'Ubufatanye na Demo',
    navLegal: 'Amategeko',
    navLogin: 'Injira',
    navGetStarted: 'Tangira',
    themeLight: 'Urumuri',
    themeDark: 'Umwijima',
    themeSystem: 'Sisitemu',
    cookieBannerTitle: 'Amahitamo y’ibanga na kuki',
    cookieBannerBody:
      'DineHere ikoresha ububiko bukenewe gusa mu kurinda imikorere n’amahitamo yawe. Kuki z’inyongera zifungwa keretse wemeye.',
    cookieAcceptAll: 'Emeza zose',
    cookieRejectAll: 'Hagarika iz’inyongera',
    cookieManage: 'Genzura amahitamo',
  },
  fr: {
    brandSlogan: 'Better dining starts here.',
    skipToContent: 'Aller au contenu principal',
    navHome: 'Accueil',
    navDiscover: 'Découvrir',
    navHowItWorks: 'Comment ça marche',
    navForRestaurants: 'Pour les restaurants',
    navPricing: 'Tarifs',
    navAbout: 'À propos',
    navPartnerships: 'Partenariats & Démo',
    navLegal: 'Centre juridique',
    navLogin: 'Connexion',
    navGetStarted: 'Commencer',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    themeSystem: 'Système',
    cookieBannerTitle: 'Vos choix de confidentialité et cookies',
    cookieBannerBody:
      'DineHere utilise le stockage strictement nécessaire pour le thème, la langue et la sécurité de session. Les cookies optionnels restent désactivés sans votre accord.',
    cookieAcceptAll: 'Tout accepter',
    cookieRejectAll: 'Refuser les optionnels',
    cookieManage: 'Gérer les préférences',
  },
} as const;

export type MessageKey = keyof typeof MESSAGES.en;

interface I18nContextValue {
  locale: SupportedLocale;
  localeInfo: LocaleInfo;
  setLocale: (next: SupportedLocale) => void;
  t: (key: MessageKey) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function readInitialLocale(): SupportedLocale {
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (raw === 'en' || raw === 'rw' || raw === 'fr') return raw;
  } catch {
    // Ignore storage read errors
  }
  return 'en';
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => readInitialLocale());

  const setLocale = (next: SupportedLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const localeInfo = LOCALES.find((item) => item.code === locale) ?? LOCALES[0]!;

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      localeInfo,
      setLocale,
      t: (key) => MESSAGES[locale][key] ?? MESSAGES.en[key],
    }),
    [locale, localeInfo],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
