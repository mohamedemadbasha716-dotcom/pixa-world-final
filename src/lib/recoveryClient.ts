import { createClient } from '@supabase/supabase-js';

// Implicit flow on purpose: the emailed link then carries the session in the URL
// fragment instead of a PKCE code bound to the browser that asked for it. That
// is what lets a link sent from the owner's dashboard, or opened on another
// device, still work. The token is single-use and short-lived either way.
export function recoveryClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error('configuration_unavailable');
  return createClient(url, anonKey, {
    auth: { flowType: 'implicit', persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
