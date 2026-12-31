/**
 * The lesson's app bundle is a hand-maintained copy: src/lib/englishAdventure/resources.server.ts
 * imports 1-english-adventure-resources.json at the repo root, and the /api/english-adventure
 * route serves ui.app straight out of it. Nothing generates that file, so a fix applied to a
 * template in src/ reaches the source and not the screen - which is exactly what happened to the
 * closing line's double full stop. This guard fails loudly instead of letting that pass silently.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const resource = JSON.parse(fs.readFileSync(path.join(root, '1-english-adventure-resources.json'), 'utf8')) as {ui: {app: string; style: string; play: string}};
const app = resource.ui.app;
const source = fs.readFileSync(path.join(root, 'src/lib/englishAdventure/teaching.server.ts'), 'utf8');

const problems: string[] = [];

// 1. Known-bad strings must not be in the served bundle.
const banned: [string, string][] = [
  ['كمّلت تدريب ${l.name}.', 'the closing line adds a full stop after a unit name that may already end in one'],
];
for (const [needle, why] of banned) if (app.includes(needle)) problems.push(`ui.app still contains ${JSON.stringify(needle)}: ${why}`);

// 2. No double punctuation anywhere in the closing sentence.
const closing = /كمّلت تدريب ([^`]{0,80})/g;
for (const m of app.matchAll(closing)) {
  if (/[!؟…]\s*\./.test(m[1])) problems.push(`ui.app closing line still ends a punctuated unit name with a second stop: ${m[0]}`);
}

// 3. The resource and the source must carry the same strip. If someone changes one and not the
//    other, the change is invisible on the screen and this is the only thing that says so.
const strip = "String(l.name).replace(/[.!؟…]+$/,'')";
if (!app.includes(strip)) problems.push('ui.app does not strip trailing punctuation from the unit name');
if (!source.includes(strip)) problems.push('teaching.server.ts does not strip trailing punctuation from the unit name');

if (problems.length) {
  console.error('RESOURCE GUARD FAILED\n' + problems.map((p) => ' - ' + p).join('\n'));
  process.exit(1);
}
console.log('RESOURCE GUARD OK: the served app bundle carries the closing-line fix, and the source agrees with it');
