// Checks a unit against its own book page, not against other grades.
//
// The ministry's books spiral: a later grade brings the same nouns back and teaches new
// phonics and structures around them. So repeating a lower grade's words is correct, and
// failing a unit for it would be wrong. What IS wrong is a unit that teaches only part of
// its own page. Each unit that has a <id>.book.json (the vocabulary read off that unit's
// scope-and-sequence row) is checked for the words the spec left out.
//
// Usage: node scripts/check-unit-vocabulary.mjs [units-dir]
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || '/workspace/maps/units';
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
const specs = fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.endsWith('.book.json'));
let failures = 0;
for (const file of specs) {
  const id = file.replace(/\.json$/, '');
  const bookPath = path.join(dir, id + '.book.json');
  if (!fs.existsSync(bookPath)) continue;
  const spec = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const book = JSON.parse(fs.readFileSync(bookPath, 'utf8'));
  const taught = new Set((spec.words || []).map((w) => norm(w.en)));
  const missing = (book.words || []).filter((w) => !taught.has(norm(w)));
  const missingPhonics = (book.phonics || []).filter((w) => !taught.has(norm(w)));
  if (missing.length) {
    failures++;
    console.log(`${id} (${book.unit}): missing ${missing.length} of its book's ${book.words.length} words -> ${missing.join(', ')}`);
    if (missingPhonics.length) console.log(`   of those, phonics words the page teaches: ${missingPhonics.join(', ')}`);
  }
}
console.log(failures ? `\n${failures} unit(s) do not yet teach their whole book page` : 'OK: every unit with a book reference teaches its whole page');
process.exit(failures ? 1 : 0);
