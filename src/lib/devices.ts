import { supabase } from './supabase';
import { getDeviceId, getDeviceLabel } from './deviceIdentity';

export type PlanId = 'free' | 'monthly' | 'quarterly' | 'yearly';

export interface AccountDevice {
  device_id: string;
  label?: string | null;
  primary: boolean;
  first_seen: string;
  last_seen: string;
}

export interface DeviceState {
  signedIn: boolean;
  allowed: boolean;
  reason?: string;
  plan?: PlanId | null;
  /** عدد الأجهزة المسموح للباقة، شاملًا جهاز الحساب نفسه. null = بلا حد. */
  limit?: number | null;
  primary?: boolean;
  devices: AccountDevice[];
  /** فشل الاتصال أو الدالة نفسها: التطبيق يكمل عمله ولا يقفل أحدًا بسبب عطل عابر. */
  failed?: boolean;
}

const EMPTY: DeviceState = { signedIn: false, allowed: true, devices: [] };

function readState(data: unknown): DeviceState | null {
  if (!data || typeof data !== 'object') return null;
  const d = data as Record<string, unknown>;
  return {
    signedIn: d.signed_in === true,
    allowed: d.allowed !== false,
    reason: typeof d.reason === 'string' ? d.reason : undefined,
    plan: (d.plan as PlanId | null | undefined) ?? null,
    limit: typeof d.limit === 'number' ? d.limit : null,
    primary: d.primary === true,
    devices: Array.isArray(d.devices) ? (d.devices as AccountDevice[]) : [],
    failed: false,
  };
}

/** يسجّل الجهاز الحالي على الحساب ويقول هل يُسمح له بالفتح. */
export async function registerThisDevice(): Promise<DeviceState> {
  try {
    const { data, error } = await supabase.rpc('pixa_device_register', {
      p_device: getDeviceId(),
      p_label: getDeviceLabel() || null,
    });
    if (error) return { ...EMPTY, allowed: true, failed: true };
    return readState(data) ?? { ...EMPTY, allowed: true, failed: true };
  } catch {
    return { ...EMPTY, allowed: true, failed: true };
  }
}

/** أجهزة الحساب كما هي مسجّلة الآن. */
export async function listDevices(): Promise<DeviceState> {
  try {
    const { data, error } = await supabase.rpc('pixa_devices');
    if (error) return { ...EMPTY, allowed: true, failed: true };
    const state = readState(data);
    if (!state) return { ...EMPTY, allowed: true, failed: true };
    return state;
  } catch {
    return { ...EMPTY, allowed: true, failed: true };
  }
}

/** يفصل جهازًا آخر عن الحساب ويسيب مكانه. */
export async function freeDevice(deviceId: string): Promise<AccountDevice[] | null> {
  const { data, error } = await supabase.rpc('pixa_device_free', { p_device: deviceId });
  if (error || !data || typeof data !== 'object') return null;
  const devices = (data as { devices?: AccountDevice[] }).devices;
  return Array.isArray(devices) ? devices : null;
}

/** يستبدل جهازًا مسجّلًا بالجهاز الحالي (دخول من جهاز جديد بلا انتظار). */
export async function swapToThisDevice(freeId: string): Promise<DeviceState | null> {
  const { data, error } = await supabase.rpc('pixa_device_swap', {
    p_free: freeId,
    p_device: getDeviceId(),
    p_label: getDeviceLabel() || null,
  });
  if (error) return null;
  return readState(data);
}

/** يبلّغ بوابة الأجهزة أن القائمة اتغيّرت، فتفحص من جديد بلا إعادة تحميل. */
export function notifyDevicesChanged(): void {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('pixa:device-changed'));
}
