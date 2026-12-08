import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { APP_CONFIG } from '@/config/env';

let cachedClient: SupabaseClient | null = null;

/**
 * Returns a browser-safe Supabase client using only public anon credentials.
 * Never embeds or accepts service-role secrets.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!APP_CONFIG.isSupabaseConfigured) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return cachedClient;
}
