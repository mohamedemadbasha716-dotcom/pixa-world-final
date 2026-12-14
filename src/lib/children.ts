import {supabase} from './supabase';
import {currentAccountId} from './accountAccess';
import {activeChild, setActiveChild, type ChildPick} from './childProfile';

export type Child = {id: string; name: string; is_primary: boolean; created_at: string};

export async function listChildren(): Promise<Child[]> {
  const uid = await currentAccountId();
  if (!uid) return [];
  const {data, error} = await supabase.from('children').select('id,name,is_primary,created_at').eq('user_id', uid).order('created_at');
  return error || !data ? [] : (data as Child[]);
}

/** How many children the account's plan allows (free 1, monthly 2, quarterly 3, yearly 4). */
export async function childrenLimit(): Promise<number> {
  const uid = await currentAccountId();
  if (!uid) return 1;
  const {data, error} = await supabase.rpc('pixa_children_limit', {p_user: uid});
  return !error && typeof data === 'number' ? data : 1;
}

export type AddChildResult = {ok: true; child: Child} | {ok: false; reason: 'limit' | 'name' | 'error'};
export async function addChild(name: string): Promise<AddChildResult> {
  const uid = await currentAccountId();
  const clean = name.trim().slice(0, 30);
  if (!uid) return {ok: false, reason: 'error'};
  if (!clean) return {ok: false, reason: 'name'};
  const {data, error} = await supabase.from('children').insert({user_id: uid, name: clean}).select('id,name,is_primary,created_at').single();
  if (error) return {ok: false, reason: /children_limit/.test(error.message) ? 'limit' : 'error'};
  return {ok: true, child: data as Child};
}

export async function renameChild(id: string, name: string) {
  const clean = name.trim().slice(0, 30);
  if (!clean) return false;
  const {error} = await supabase.from('children').update({name: clean}).eq('id', id);
  if (!error && activeChild()?.id === id) setActiveChild({...activeChild()!, name: clean});
  return !error;
}

export const pick = (c: Child): ChildPick => ({id: c.id, name: c.name, primary: c.is_primary});

/**
 * Makes sure this device has a child chosen. Returns 'pick' when the parent has 2+ children and this
 * device has not chosen yet (the picker shows); otherwise chooses silently and returns 'ready'.
 * An account without children gets its first (primary) child named after the hero or the parent.
 */
export async function ensureChild(defaultName: () => Promise<string>): Promise<{state: 'ready' | 'pick' | 'none'; children: Child[]}> {
  const uid = await currentAccountId();
  if (!uid) return {state: 'none', children: []};
  let kids = await listChildren();
  if (!kids.length) {
    const made = await addChild((await defaultName()) || 'طفلي');
    if (made.ok) kids = [made.child];
  }
  if (!kids.length) return {state: 'none', children: []};
  const current = activeChild();
  const still = current && kids.find(k => k.id === current.id);
  if (still) { if (still.name !== current!.name) setActiveChild(pick(still)); return {state: 'ready', children: kids}; }
  if (kids.length === 1) { setActiveChild(pick(kids[0])); return {state: 'ready', children: kids}; }
  return {state: 'pick', children: kids};
}
