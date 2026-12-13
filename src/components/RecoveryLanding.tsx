'use client';
import { useEffect } from 'react';

// Supabase's recovery email lands on the Site URL, which is the home page, with
// the session in ?code= or in the #access_token hash. This moves that landing to
// the page that can actually set a new password, before anything else consumes it.
export default function RecoveryLanding() {
  useEffect(() => {
    try {
      const { pathname, search, hash } = window.location;
      if (pathname === '/reset-password' || pathname === '/forgot-password') return;

      const params = new URLSearchParams(search);
      const hashParams = new URLSearchParams(hash.replace(/^#/, ''));
      const hasCode = params.has('code');
      const hasToken = hashParams.has('access_token');
      const isRecovery = params.get('type') === 'recovery' || hashParams.get('type') === 'recovery';
      const hasError = params.has('error') || params.has('error_description');

      if ((hasCode || hasToken) && isRecovery) {
        window.location.replace(`/reset-password${search}${hash}`);
        return;
      }
      if (hasError && params.get('error_code')) {
        // Expired or already-used link: show the reset page's own explanation.
        window.location.replace('/reset-password');
      }
    } catch {
      // Never let this break a page.
    }
  }, []);

  return null;
}
