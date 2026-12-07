'use client';
import {useEffect} from 'react';

/* A page whose HTML came from one deploy and whose JS chunk came from another shows a
   dead screen: the chunk 404s and nothing recovers it. One hard reload picks up the
   matching build. The flag stops a reload loop if the chunk is really gone. */
const FLAG='pixa-chunk-heal';

function isChunkError(value: unknown): boolean {
  const text = typeof value === 'string' ? value
    : value instanceof Error ? (value.name + ' ' + value.message)
    : (() => { try { return JSON.stringify(value); } catch { return ''; } })();
  return /ChunkLoadError|Loading chunk|Loading CSS chunk|dynamically imported module|Importing a module script failed|Failed to fetch dynamically imported module/i.test(text);
}

function heal(): void {
  try {
    if (sessionStorage.getItem(FLAG) === '1') return;
    sessionStorage.setItem(FLAG, '1');
  } catch { /* storage blocked: reload once anyway */ }
  location.reload();
}

export default function ChunkHeal() {
  useEffect(() => {
    const onError = (event: Event) => {
      const target = event.target as (HTMLElement & { src?: string }) | null;
      if (target && target.tagName === 'SCRIPT') { heal(); return; }
      const error = (event as ErrorEvent).error;
      if (isChunkError(error) || isChunkError((event as ErrorEvent).message)) heal();
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      if (isChunkError(event.reason)) heal();
    };
    window.addEventListener('error', onError, true);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError, true);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);
  return null;
}
