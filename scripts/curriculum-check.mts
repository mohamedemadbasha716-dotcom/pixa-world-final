// No English unit may lose its teaching items without somebody saying so.
//
// On 23 Dec, commit c138d06 rebuilt teaching-data.ts from a stale list and took all twelve of
// Grade 6's item blocks and Grade 4 unit 12 with it. Nothing failed: those lessons still had
// their game stages, so every check that existed passed, and the loss reached the owner as a
// wrong answer instead of a red build. This is the check that would have caught it.
//
// Three sources decide what must teach something: the lesson list the app declares
// (teachingLessonIds), the lessons the curriculum defines (parsed out of curriculum.server.js,
// which cannot be imported here because it is server-only), and every id already in the lock.
// Each of them must return items from the app's own teachingItemsFor, and none may return fewer
// items, words or pictures than qa/curriculum-lock.json records.
//
// Adding items passes. Removing one fails until the lock is deliberately updated:
//
//   npx tsx scripts/curriculum-check.mts --write-lock
//
// which prints the new totals, so the change is named in the commit that makes it.
import {readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {teachingItemsFor, teachingLessonIds} from '../src/lib/englishAdventure/teaching-data';

const root = path.resolve(import.meta.dirname, '..');
const lockPath = path.join(root, 'qa/curriculum-lock.json');
const writeLock = process.argv.includes('--write-lock');

const curriculum = readFileSync(path.join(root, 'src/lib/englishAdventure/curriculum.server.js'), 'utf8');
const curriculumIds = [...new Set([...curriculum.matchAll(/id:"(g\d+u\d+l1)"/g)].map((m) => m[1]))];

let lock: Record<string, {items: number; words: number; pictures: number}> = {};
try { lock = JSON.parse(readFileSync(lockPath, 'utf8')); } catch { lock = {}; }

const universe = [...new Set([...teachingLessonIds as readonly string[], ...curriculumIds, ...Object.keys(lock)])].sort();

type Row = {items: number; words: number; pictures: number};
const now: Record<string, Row> = {};
for (const id of universe) {
  const items = teachingItemsFor(id);
  now[id] = {
    items: items.length,
    words: items.filter((i) => i.kind === 'word').length,
    pictures: items.filter((i) => i.art && i.art.img).length,
  };
}

const declared = new Set<string>(teachingLessonIds as readonly string[]);
const inCurriculum = new Set(curriculumIds);
const isUnit = (id: string) => /^g\d+u\d+l1$/.test(id);
const units = universe.filter(isUnit);
const totals = Object.values(now).reduce(
  (a, r) => ({items: a.items + r.items, words: a.words + r.words, pictures: a.pictures + r.pictures}),
  {items: 0, words: 0, pictures: 0},
);
console.log(`lessons checked: ${universe.length} (${units.length} graded units), items ${totals.items}, words ${totals.words}, pictures ${totals.pictures}`);

if (writeLock) {
  writeFileSync(lockPath, JSON.stringify(now, null, 1) + '\n');
  console.log(`wrote ${path.relative(root, lockPath)}`);
  process.exit(0);
}

const bad: string[] = [];
for (const id of universe) {
  const r = now[id];
  const expected = inCurriculum.has(id) || (id in lock && lock[id].items > 0);
  if (expected && !r.items) { bad.push(`${id}: 0 teaching items - it is declared or in the curriculum and teaches nothing`); continue; }
  const was = lock[id];
  if (!was) { if (r.items) console.log(`new lesson ${id} (${r.items} items, ${r.pictures} pictures)`); continue; }
  if (r.items < was.items) bad.push(`${id}: items ${was.items} -> ${r.items}`);
  if (r.words < was.words) bad.push(`${id}: words ${was.words} -> ${r.words}`);
  if (r.pictures < was.pictures) bad.push(`${id}: pictures ${was.pictures} -> ${r.pictures}`);
}
for (const g of [1, 2, 3, 4, 5, 6]) {
  const mine = units.filter((id) => id.startsWith(`g${g}u`));
  console.log(`grade ${g}: ${mine.filter((id) => now[id].items > 0).length} of ${mine.length} units teach something`);
}

if (bad.length) {
  for (const b of bad.slice(0, 40)) console.log('BAD ' + b);
  console.log(`FAIL ${bad.length} problems. If a loss is intended, say so in the commit and run: npx tsx scripts/curriculum-check.mts --write-lock`);
  process.exit(1);
}
console.log(`PASS all ${universe.length} lessons return their teaching items; no unit lost items, words or pictures`);
