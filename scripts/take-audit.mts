/**
 * The set of lines the lessons can ask for, built from the lesson data itself rather than from
 * any exported list, then compared with what has a take on disk or in the map. A take list that
 * came from an export is one snapshot of the lines; this is the set.
 *
 * Usage: npx tsx scripts/take-audit.mts [--write /tmp/take-gap.tsv]
 */
import fs from 'node:fs';
import path from 'node:path';
import {teachingLessonIds, teachingItemsFor} from '../src/lib/englishAdventure/teaching-data';
import {GENERATED_TAKES} from '../src/lib/guide/takes.generated';

const root = process.cwd();
const OUT_DIR = path.join(root, 'public/guide/en/teaching/words');
const MANIFEST = path.join(root, 'public/guide/en/teaching/manifest.tsv');

const norm = (s: string) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim().replace(/[\s.,!?;:\u060C\u061F]+$/, '');
const slugOf = (t: string) => String(t).toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);

// everything that can already answer a line: the map's lines, and the manifest's lines
const known = new Set<string>();
const files = new Set<string>(fs.existsSync(OUT_DIR) ? fs.readdirSync(OUT_DIR).map(f => f.replace(/\.(mp3|wav)$/i, '')) : []);
for (const g of Object.values(GENERATED_TAKES)) {
  known.add(norm(g.line));
  const word = String(g.line).split('، معناها ')[0];
  known.add(norm(word));
}
if (fs.existsSync(MANIFEST)) {
  for (const row of fs.readFileSync(MANIFEST, 'utf8').split('\n').slice(1)) {
    const c = row.split('\t');
    if (c[1]) files.add(c[1]);
    if (c[2]) { known.add(norm(c[2])); known.add(norm(String(c[2]).split('، معناها ')[0])); }
  }
}

type Gap = {lesson: string; slug: string; line: string; text: string; ar: string};
const seen = new Set<string>();
const gaps: Gap[] = [];
let total = 0, have = 0;
for (const lesson of teachingLessonIds as readonly string[]) {
  for (const item of teachingItemsFor(lesson)) {
    const text = String(item.text || '').trim();
    const ar = String(item.ar || '').trim();
    if (!text) continue;
    const tail = /[.!?،؛:]$/.test(ar) ? '' : '.';
    const line = ar ? `${text}، معناها ${ar}${tail}` : text;
    const key = norm(line);
    if (seen.has(key)) continue;
    seen.add(key);
    total++;
    if (known.has(key) || known.has(norm(text))) { have++; continue; }
    const slug = slugOf(text);
    if (files.has(slug)) { have++; continue; }
    gaps.push({lesson, slug, line, text, ar});
  }
}

console.log(JSON.stringify({lessonIds: (teachingLessonIds as readonly string[]).length, linesTotal: total, linesCovered: have, gaps: gaps.length}, null, 1));
for (const g of gaps.slice(0, 25)) console.log('GAP ' + g.lesson + ' | ' + g.slug + ' | ' + g.line);

const wi = process.argv.indexOf('--write');
if (wi > 0) {
  const out = process.argv[wi + 1];
  const rows = ['folder\tslug\texact_arabic_line\tword\tsentence\tarabic_meaning\tkind\tlesson_count\tfirst_lesson'];
  for (const g of gaps) {
    const isSentence = /\s/.test(g.text.trim());
    rows.push(['words', g.slug, g.line, isSentence ? '' : g.text, isSentence ? g.text : '', g.ar, isSentence ? 'sentence' : 'word', '1', g.lesson].join('\t'));
  }
  fs.writeFileSync(out, rows.join('\n') + '\n');
  console.log('wrote ' + out + ' rows=' + gaps.length);
}
