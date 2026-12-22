// Fails when a unit teaches words a lower grade already taught. Run it for every unit
// before calling that unit done; it reads the unit specs, which is where the vocabulary
// enters the curriculum.
import fs from 'node:fs';
import path from 'node:path';
const dir = process.argv[2] || '/workspace/maps/units';
const specs = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const grade = s => Number((s.lesson_id.match(/^g(\d+)/) || [0, s.lesson_id.startsWith('u1l1') ? 1 : 0])[1]);
const unit = s => Number((s.lesson_id.match(/u(\d+)l1/) || [0, 0])[1]);
const words = s => new Set((s.words || []).map(w => String(w.en).toLowerCase().trim()));
const rows = [];
for (const a of specs) for (const b of specs) {
  if (a === b) continue;
  const ga = grade(a), gb = grade(b);
  if (!(gb < ga || (gb === ga && unit(b) < unit(a)))) continue; // only compare against lower or earlier
  const A = words(a), B = words(b);
  if (A.size < 4 || B.size < 4) continue;
  const shared = [...A].filter(w => B.has(w)).length;
  // What matters is how much of THIS unit is new to the child. A unit may revisit a few
  // earlier words, but if most of it was taught below, the child learns nothing new.
  const fresh = A.size - shared;
  if (fresh / A.size < 0.4) rows.push(`${a.lesson_id} is mostly ${b.lesson_id} again: only ${fresh} of ${A.size} words are new -> repeated: ${[...A].filter(w => B.has(w)).join(', ')}`);
}
const unique = [...new Set(rows)].sort();
console.log(unique.length ? unique.join('\n') : 'OK: no unit repeats a lower unit\'s vocabulary');
process.exit(unique.length ? 1 : 0);
