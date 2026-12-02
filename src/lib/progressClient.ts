import { PostgrestClient } from '@supabase/postgrest-js';
import { supabase } from './supabase';
import type { ProgressScope } from './progressScope';

// The operation's bearer never follows the shared browser client's later identity.
export async function progressClient(scope: ProgressScope) {
  if (!scope.isCurrent() || !scope.actorId) return null;
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error || !session || session.user.id !== scope.actorId || !scope.isCurrent()) return null;
  const token = session.access_token;
  // Explicit-token verification does not use whichever session is current later.
  const { data: { user }, error: userError } = await supabase.auth.getUser(token);
  if (userError || !user || user.id !== scope.actorId || user.is_anonymous || !user.email_confirmed_at || !scope.isCurrent()) return null;
  // Only the HTTP database client is needed, no auth/realtime listeners per save.
  const client = new PostgrestClient(`${process.env.NEXT_PUBLIC_SUPABASE_URL!}/rest/v1`, {
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, Authorization: `Bearer ${token}` },
  });
  return { client, userId: user.id };
}
