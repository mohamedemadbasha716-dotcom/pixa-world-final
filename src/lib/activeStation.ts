// Where a child was, remembered per language.
//
// Progress inside a lesson is saved on the account; this only remembers *which
// station was open*, so a reload, a network blip or a pull-to-refresh puts the
// child back in that lesson instead of dropping them on the map to find the
// station again. Leaving a lesson on purpose forgets it, so the map stays the
// map.
//
// The value is stored as JSON but read leniently: older builds stored the bare
// lesson id string, and a child mid-lesson across a deploy must not lose their
// place because the shape changed.

export type ActiveStation = { lessonId: string; map?: number };

const PREFIX = 'pixa-active-lesson-';

export function stationKey(language: string): string {
  return PREFIX + language;
}

export function rememberActiveStation(language: string, station: ActiveStation): void {
  if (typeof window === 'undefined' || !language || !station?.lessonId) return;
  try {
    const value = Number.isInteger(station.map) ? { id: station.lessonId, map: station.map } : { id: station.lessonId };
    localStorage.setItem(stationKey(language), JSON.stringify(value));
  } catch {
    // Storage off or full: the lesson still works, it just will not survive a reload.
  }
}

export function forgetActiveStation(language: string): void {
  if (typeof window === 'undefined' || !language) return;
  try {
    localStorage.removeItem(stationKey(language));
  } catch {
    // Nothing to do: the next read simply finds nothing.
  }
}

export function readActiveStation(language: string): ActiveStation | null {
  if (typeof window === 'undefined' || !language) return null;
  try {
    const raw = localStorage.getItem(stationKey(language));
    if (!raw) return null;
    if (raw.charAt(0) !== '{') return { lessonId: raw };
    const value = JSON.parse(raw);
    const lessonId =
      typeof value?.id === 'string' ? value.id : typeof value?.lessonId === 'string' ? value.lessonId : '';
    if (!lessonId) return null;
    const map = Number.isInteger(value?.map) && value.map > 0 ? (value.map as number) : undefined;
    return { lessonId, map };
  } catch {
    return null;
  }
}

// Where the remembered station sits in the course, or null when it is gone or
// the account may not open it. A remembered map number is only a hint: the
// lesson is looked up across the course so a station that moved maps is still
// found.
export function locateStation(
  station: ActiveStation | null,
  maps: { lessons: { id: string; locked?: boolean }[] }[],
  open: { member: boolean; allowed: string[] },
): { mapIndex: number; lessonIndex: number } | null {
  if (!station) return null;
  const order = station.map
    ? [station.map - 1, ...maps.map((_, i) => i)]
    : maps.map((_, i) => i);
  for (const mapIndex of order) {
    const map = maps[mapIndex];
    if (!map) continue;
    const lessonIndex = map.lessons.findIndex((lesson) => lesson.id === station.lessonId);
    if (lessonIndex < 0) continue;
    if (open.member && (!open.allowed.includes(station.lessonId) || map.lessons[lessonIndex].locked)) return null;
    return { mapIndex, lessonIndex };
  }
  return null;
}
