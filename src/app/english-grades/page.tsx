import Link from 'next/link';
import {lessons} from '@/lib/englishAdventure/curriculum.server';
import {teachingLessonIds} from '@/lib/englishAdventure/teaching-data';

/**
 * The English book's front door: six grades of the ministry's English series, one
 * card each. Tapping a grade opens that grade's map, and the map is where a child
 * starts.
 *
 * A card opens only when the build really has that grade's twelve units: the check
 * reads the lesson registry and the teaching data, so the page cannot claim a grade
 * the build does not have. Grade 1's first unit is the older "u1l1" id; every other
 * grade runs g<grade>u<unit>l1.
 */
const GRADES = [
  {n: 1, ar: 'الصف الأول', map: '/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e'},
  {n: 2, ar: 'الصف التاني', map: '/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6'},
  {n: 3, ar: 'الصف التالت', map: '/g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1'},
  {n: 4, ar: 'الصف الرابع', map: '/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos'},
  {n: 5, ar: 'الصف الخامس', map: '/g5demo-p9x2wq7rt4ns6hv1dk8cm3jbae5yfgzu'},
  {n: 6, ar: 'الصف السادس', map: ''},
];

const lessonIds = new Set(lessons.map((l) => l.id));
const itemIds = new Set<string>(teachingLessonIds as readonly string[]);

function unitIds(n: number): string[] {
  return Array.from({length: 12}, (_, i) => (n === 1 && i === 0 ? 'g1u1l1' : `g${n}u${i + 1}l1`));
}

/**
 * A preview build opens a grade as soon as its map exists and it has at least one
 * unit, so the owner can walk what is finished. A production build still refuses
 * unless all twelve are there - that rule is enforced at build time below.
 */
function gradeIsOpen(n: number): boolean {
  const map = GRADES.find((g) => g.n === n)?.map;
  if (!map) return false;
  if (process.env.VERCEL_ENV === 'production') return gradeIsBuilt(n);
  return unitIds(n).some((id) => lessonIds.has(id) && (itemIds.has(id) || id === 'u1l1'));
}

function gradeIsBuilt(n: number): boolean {
  const ids = unitIds(n);
  const map = GRADES.find((g) => g.n === n)?.map;
  // Grade 1's first unit is the older lesson, which carries its words in its own data
  // rather than in the teaching-data map, so it is checked against the registry only.
  return !!map && ids.every((id) => lessonIds.has(id) && (itemIds.has(id) || id === 'u1l1'));
}

// What the card says has to match the map behind it: the book has twelve units, and a
// grade whose twelfth is still being built says so instead of claiming twelve.
function countLine(n: number): string {
  const ready = unitIds(n).filter((id) => lessonIds.has(id) && (itemIds.has(id) || id === 'u1l1')).length;
  if (ready >= 12) return openCount(n) + ' وحدة · افتح الخريطة';
  return openCount(n) + ' من ١٢ وحدة جاهزة · افتح الخريطة';
}

function openCount(n: number): string {
  const ar = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const n2 = unitIds(n).filter((id) => lessonIds.has(id) && (itemIds.has(id) || id === 'u1l1')).length;
  return String(n2).split('').map((d) => ar[Number(d)] ?? d).join('');
}

// A production build must never ship a card for a grade whose twelve units are not
// there: the build fails instead, so the placeholder cannot reach a child.
if (process.env.VERCEL_ENV === 'production' && GRADES.some((g) => !gradeIsBuilt(g.n))) {
  throw new Error('english-grades: a grade card would open without its twelve units; refusing to build.');
}

export const metadata = {title: 'كتاب الإنجليزي · ست صفوف'};

export default function EnglishGrades() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#102e36] text-[#fff0ce] px-5 py-8">
      <header className="mx-auto max-w-3xl">
        <Link href="/books" className="text-sm text-[#edc27a] underline">رجوع للكتب</Link>
        <h1 className="mt-4 text-3xl font-bold">كتاب الإنجليزي</h1>
        <p className="mt-2 text-[#fff0ce]/70">اختار صفك، وهتلاقي خريطة السنه كلها قدامك.</p>
      </header>
      <ul className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
        {GRADES.map((g) => {
          const open = gradeIsOpen(g.n);
          return (
            <li key={g.n}>
              {open ? (
                <Link
                  href={g.map}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#edc27a]/40 bg-[#0b232a] p-4 transition-colors hover:border-[#edc27a]"
                >
                  <span className="text-4xl font-bold text-[#edc27a]">{g.n}</span>
                  <span className="mt-6 block font-bold">{g.ar}</span>
                  <span className="mt-1 block text-xs text-[#fff0ce]/60">{countLine(g.n)}</span>
                </Link>
              ) : (
                <div aria-disabled="true" className="flex h-full flex-col justify-between rounded-2xl border border-[#fff0ce]/15 bg-[#0b232a]/50 p-4 text-[#fff0ce]/45">
                  <span className="text-4xl font-bold">{g.n}</span>
                  <span className="mt-6 block font-bold">{g.ar}</span>
                  <span className="mt-1 block text-xs">الخريطة لسه بتترسم</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
