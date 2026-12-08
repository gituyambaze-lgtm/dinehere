export const APP_CONFIG = {
  brandName: 'DineHere',
  slogan: 'Better dining starts here.',
  canonicalOrigin: 'https://dinehere.rw',
  defaultCity: 'Kigali',
  defaultTimezone: 'Africa/Kigali',
  defaultCurrency: 'RWF' as const,
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
  maintenanceMode: import.meta.env.VITE_MAINTENANCE_MODE === 'true',
  enableDevFixtures:
    import.meta.env.VITE_USE_DEV_FIXTURES === 'true' ||
    (import.meta.env.DEV && !import.meta.env.VITE_SUPABASE_URL),
  isSupabaseConfigured: Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
  ),
} as const;
