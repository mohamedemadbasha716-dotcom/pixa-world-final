import 'server-only';
import {cookies} from 'next/headers';
import {database} from './englishAdventure/server';

/**
 * Which child of the account is playing on this device.
 * The browser keeps the chosen child in the `pixa_child` cookie. The database decides what it means
 * (pixa_child_key): the primary child, an unknown id or no cookie all map to the zero key, which is the
 * account's original progress, so a parent with one child sees exactly what they saw before.
 * Off unless PIXA_CHILD_PROFILES=on (set only after migrations/child-profiles.sql is applied).
 */
export const ZERO_CHILD = '00000000-0000-0000-0000-000000000000';
export const childProfilesOn = () => process.env.PIXA_CHILD_PROFILES === 'on';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ActiveChild = {child: string | null; key: string};

export async function activeChild(userId: string): Promise<ActiveChild> {
  if (!childProfilesOn()) return {child: null, key: ZERO_CHILD};
  const id = (await cookies()).get('pixa_child')?.value || '';
  if (!UUID.test(id)) return {child: null, key: ZERO_CHILD};
  const {data, error} = await database().rpc('pixa_child_key', {p_user: userId, p_child: id});
  if (error || typeof data !== 'string') return {child: null, key: ZERO_CHILD};
  return data === ZERO_CHILD ? {child: null, key: ZERO_CHILD} : {child: id, key: data};
}

/** Extra RPC argument: only sent for a non-primary child, so the old function signatures keep serving everyone else. */
export const childArg = (c: ActiveChild) => (c.child ? {p_child: c.child} : {});
