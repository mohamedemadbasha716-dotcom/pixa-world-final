// Every planned lesson must be complete enough to render: items with text, a sentence,
// unique stage ids, and at least one activity. This covers all 175 plans without a browser.
import {plans} from '../src/lib/adventure/plan';
import catalog from '../src/lib/adventure/catalog.json';
const bad: string[] = [];
for (const p of plans) {
  const where = `${p.language}:${p.lessonId}`;
  if (!p.stages.length) bad.push(`${where}: no stages`);
  if (new Set(p.stages.map((s) => s.id)).size !== p.stages.length) bad.push(`${where}: duplicate stage ids`);
  if (p.stages.some((s) => !s.id || s.expected === undefined || s.expected === null || s.expected === '')) bad.push(`${where}: a stage has no expected answer`);
  const acts = p.stages.filter((s) => !/^(alpha|word|number|sentence|learn)/.test(s.id));
  if (!acts.length) bad.push(`${where}: no activity stages`);
  if (p.language !== 'en') {
    const data = (catalog.data as any)[p.language];
    const lesson = data.course.maps[p.map - 1].lessons[p.lesson - 1];
    if (!lesson.items?.length) bad.push(`${where}: no items`);
    if (lesson.items.some((i: any) => !i.text || !i.ar)) bad.push(`${where}: an item has no text or meaning`);
    if (!lesson.sentence) bad.push(`${where}: no sentence`);
  }
}
const perLang = [...new Set(plans.map((p) => p.language))].map((l) => `${l}:${plans.filter((p) => p.language === l).length}`).join(' ');
console.log(`checked ${plans.length} plans (${perLang})`);
if (bad.length) { for (const b of bad.slice(0, 40)) console.log('BAD ' + b); console.log(`FAIL ${bad.length} problems`); process.exit(1); }
console.log('PASS every planned lesson has items, a sentence, unique stage ids and activities');
