// مجموعات مسارات الدروس المعروفة: أي مسار يبدأ بهذه البادئات ولا يوجد في
// lessonRouteMap يُعتبر درساً غير معروف ويُمنع (fail-closed)، باستثناء
// الصفحات العامة المصرّح بها صراحة (صفحات الخرائط مثلاً).
export const LESSON_ROUTE_PREFIXES = ['/german-', '/spanish-', '/english-phonics-lesson', '/english-numbers-lesson'];

// صفحات عامة تحت بادئات الدروس لكنها ليست دروساً (تبقى مفتوحة دائماً)
export const PUBLIC_ROUTES_UNDER_LESSON_PREFIXES = [
  '/spanish-character-and-map',
];

export function isLessonGroupRoute(pathname: string): boolean {
  const clean = pathname.replace(/\/$/, '');
  if (PUBLIC_ROUTES_UNDER_LESSON_PREFIXES.includes(clean)) return false;
  return LESSON_ROUTE_PREFIXES.some(p => clean.startsWith(p));
}
