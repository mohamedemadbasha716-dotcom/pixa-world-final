/**
 * The child playing on this device (browser side). Stored in localStorage and mirrored to the
 * `pixa_child` cookie so the server routes (French and the other adventure languages, the lesson gate)
 * read the same child. The primary child is the account's original progress, so for it nothing changes:
 * no extra RPC argument, and German/Spanish reads skip only the rows of the other children.
 * Off unless NEXT_PUBLIC_PIXA_CHILD_PROFILES=on.
 */
export type ChildPick = {id: string; name: string; primary: boolean};
const KEY = 'pixa_child';
export const childProfilesOnClient = () => process.env.NEXT_PUBLIC_PIXA_CHILD_PROFILES === 'on';

export function activeChild(): ChildPick | null {
  if (typeof window === 'undefined' || !childProfilesOnClient()) return null;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    return v && typeof v.id === 'string' && typeof v.name === 'string' ? {id: v.id, name: v.name, primary: v.primary === true} : null;
  } catch { return null; }
}

export function setActiveChild(c: ChildPick | null) {
  if (typeof window === 'undefined') return;
  try {
    if (c) localStorage.setItem(KEY, JSON.stringify(c)); else localStorage.removeItem(KEY);
  } catch { /* private mode: the cookie still carries the choice for this visit */ }
  document.cookie = c
    ? `pixa_child=${encodeURIComponent(c.id)}; path=/; max-age=31536000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`
    : 'pixa_child=; path=/; max-age=0';
  window.dispatchEvent(new Event('pixa-child-changed'));
}

/** Extra argument for pixa_save_lesson_progress: only for a non-primary child. */
export function childRpcArg(): {p_child?: string} {
  const c = activeChild();
  return c && !c.primary ? {p_child: c.id} : {};
}

type Filterable<T> = {eq(column: string, value: string): T; not(column: string, operator: string, value: string): T};
/** German/Spanish progress rows of the active child only. */
export function scopeToChild<T extends Filterable<T>>(q: T): T {
  if (!childProfilesOnClient()) return q;
  const c = activeChild();
  return c && !c.primary ? q.eq('device_id', 'child_' + c.id) : q.not('device_id', 'like', 'child\\_%');
}
