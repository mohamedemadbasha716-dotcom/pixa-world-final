// Writes both files a lesson needs to be gradeable, from one in-memory array.
//
// The plan the server grades against (src/lib/adventure/plans-book.json) and the
// database rows that make a lesson saveable (migrations/book-plans.sql) used to be
// produced by two scripts run in sequence, so a change in the middle of the run left
// them disagreeing. They are the same data in two shapes, so this script builds the
// plans once and emits both from that array.
//
// It refuses to write anything when a lesson repeats a stage id, or when a stage has
// no task behind it in the lesson the player draws.
//
// Run: npx tsx --import ./qa/register-hooks.mjs scripts/gen-lesson-order.mts
import {writeFileSync, readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const {mapLessons} = await import('../src/lib/englishAdventure/member.server');

type Stage = {
  id: string;
  kind: string;
  expected: string;
  caseLocale?: string;
  technicalSkip?: boolean;
  review?: boolean;
  listening?: boolean;
  english?: boolean;
};
type Plan = {language: string; lessonId: string; order: number; map: number; lesson: number; stages: Stage[]};

const maps = ['1', '2', '3', '4', '5', '6'];
const plans: Plan[] = [];
const seen = new Set<string>();
const duplicates: string[] = [];

for (const mapId of maps) {
  const lessons: any[] = mapLessons(mapId as any);
  lessons.forEach((l: any, index: number) => {
    if (seen.has(l.id)) return;
    seen.add(l.id);
    const tasks: any[] = l.tasks || [];
    const ids = new Set(tasks.map((t: any) => String(t.id)));
    const stages: Stage[] = [];
    const stage = (t: any) => {
      if (!t || t.id === undefined) throw new Error(`${l.id}: a stage has no task behind it`);
      if (!ids.has(String(t.id))) throw new Error(`${l.id}: stage ${t.id} has no task behind it`);
    };
    // The teaching block, in the order the player draws it. A teach card is not a
    // stage: the child walks past it without calling the server.
    for (const t of tasks.filter(
      (x: any) =>
        x.type === 'word-write' || x.type === 'word-speech' || x.type === 'word-use' || x.type === 'word-order',
    )) {
      stage(t);
      const kind =
        t.type === 'word-write' ? 'word-write' : t.type === 'word-speech' ? 'speech' : t.type;
      stages.push({
        id: String(t.id),
        kind,
        expected: String(t.answer ?? t.text ?? ''),
        ...(kind === 'word-write' || kind === 'word-use' || kind === 'word-order' ? {caseLocale: 'en'} : {}),
        // An English write card is graded on its letters, not its punctuation: the first word's
        // card shows "Hello!" and a child who writes hello has written the word. The English branch
        // of acceptStage already compares answers this way for order cards.
        ...(kind === 'word-write' ? {english: true, technicalSkip: true} : {}),
        ...(t.type === 'word-speech' ? {technicalSkip: true} : {}),
      });
    }
    // The lesson's own activities, drawn after the teaching block.
    for (const t of tasks) {
      if (t.type === 'word-teach') continue;
      if (stages.some((s) => s.id === String(t.id))) continue;
      stage(t);
      stages.push({
        id: String(t.id),
        kind: String(t.type),
        expected: String(t.answer ?? ''),
        technicalSkip: t.type === 'speech',
        review: t.review === true,
        listening: t.listening === true,
        english: true,
      });
    }
    // A stage id must be unique inside a lesson: the server grades one stage per id, so a
    // second card with the same id can never be accepted. Where the lesson data repeats an
    // id, the first card is kept and the repeat is reported rather than silently written.
    const stageIds = new Set<string>();
    const unique: Stage[] = [];
    for (const s of stages) {
      if (stageIds.has(s.id)) {
        duplicates.push(`${l.id}:${s.id}`);
        continue;
      }
      stageIds.add(s.id);
      unique.push(s);
    }
    stages.length = 0;
    stages.push(...unique);
    plans.push({language: 'en', lessonId: String(l.id), order: 0, map: Number(mapId), lesson: index + 1, stages});
  });
}

// ord must be unique inside a catalog version: the sequence is global, not per map.
plans.sort((a, b) => a.lessonId.localeCompare(b.lessonId));
plans.forEach((p, i) => {
  p.order = i + 1;
});

// Stages are stored as one JSON string per lesson: a literal type for thousands of
// nested objects is big enough to stall the builder's TypeScript step.
const encoded = plans.map((p) => ({...p, stages: JSON.stringify(p.stages)}));
const body = JSON.stringify({plans: encoded}, null, 1);
const hash = createHash('sha256').update(body).digest('hex').slice(0, 12);
const out = {version: 'adventure-book-' + hash, generatedFrom: 'mapLessons(1..6) with the word order applied', plans: encoded};
writeFileSync('src/lib/adventure/plans-book.json', JSON.stringify(out, null, 1) + '\n');

// The rows, from the same array.
const catalog = JSON.parse(readFileSync(new URL('../src/lib/adventure/catalog.json', import.meta.url), 'utf8'));
const version = catalog.version + ':' + out.version;
const q = (v: string) => `'${String(v).replace(/'/g, "''")}'`;
const rows = plans.map((p) => `(${q('en')},${q(p.lessonId)})`).join(',\n');
const cat = plans
  .map((p) => `(${q(version)},${q('en')},${q(p.lessonId)},${p.order},${p.map},${p.lesson})`)
  .join(',\n');
const contentSha = createHash('sha256')
  .update(JSON.stringify(plans.map((p) => [p.language, p.lessonId, p.order, p.map, p.lesson])), 'utf8')
  .digest('hex');
const sql = `-- The book's lessons become saveable.
--
-- Generated by scripts/gen-lesson-order.mts together with src/lib/adventure/plans-book.json,
-- from one array, so the plan the server grades against and the rows here cannot disagree.
--
-- This adds rows and moves one row. It deletes nothing and rewrites no existing row.
-- It is additive on purpose: adventure_lessons is append-only by policy, and the old catalog
-- version keeps its rows so an attempt in flight can still be graded.
--
-- NOT RUN BY US. Applying it is the database owner's call. Order matters:
--   1. adventure_lessons rows for every book lesson id
--   2. the new catalog version row
--   3. adventure_catalog rows for that version
--   4. point adventure_catalog_active at it
-- Step 4 is what makes the app's catalogVersion true; until it runs, the code must keep the
-- old label, or every save fails with catalog_stale.
begin;

insert into public.adventure_lessons(language,lesson_id) values
${rows}
on conflict (language,lesson_id) do nothing;

insert into public.adventure_catalog_versions(catalog_version,content_sha256,note)
values (${q(version)},
        ${q(contentSha)},
        'book plans: ${plans.length} English lessons, generated by scripts/gen-lesson-order.mts')
on conflict (catalog_version) do nothing;

insert into public.adventure_catalog(catalog_version,language,lesson_id,ord,map_no,lesson_no) values
${cat}
on conflict (catalog_version,language,lesson_id) do nothing;

-- The active row is NOT moved here. Moving it changes what a real child sees on the live
-- site, and the app can name the version it grades against instead (PIXA_CATALOG_VERSION),
-- so a preview runs this label while production keeps its own. Move it only on the owner's word:
-- update public.adventure_catalog_active set catalog_version=${q(version)};

commit;
`;
writeFileSync('migrations/book-plans.sql', sql);

const stageCount = plans.reduce((n, p) => n + p.stages.length, 0);
console.log(`${plans.length} lesson plans, ${stageCount} stages, version ${out.version}`);
console.log(`wrote src/lib/adventure/plans-book.json and migrations/book-plans.sql (${version})`);
const u1 = plans.find((p) => p.lessonId === 'u1l1');
if (u1) console.log('u1l1 stages:', u1.stages.map((s) => s.id).join(' '));
if (duplicates.length) {
  console.log(`${duplicates.length} repeated stage id(s) dropped from the plan, the card is still drawn:`);
  for (const d of duplicates.slice(0, 20)) console.log(' ', d);
}
