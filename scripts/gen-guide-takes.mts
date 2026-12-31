/**
 * Generates the guide's missing teaching takes as files, so a line that has no stored take
 * still arrives as a file rather than through the runtime blob path (which browsers refuse
 * without a gesture).
 *
 * Driven by a TSV: folder, slug, exact_arabic_line (plus optional word/sentence/meaning columns).
 * Reads /api/tts from a running app, writes the mp3s under public/guide/en/teaching/words/,
 * appends the rows to public/guide/en/teaching/manifest.tsv, and rewrites the generated take map
 * (src/lib/guide/takes.generated.ts) so the lookup is a row, not a hand edit.
 *
 * Usage: BASE=http://127.0.0.1:3112 npx tsx scripts/gen-guide-takes.mts /tmp/missing-takes.tsv [--limit N] [--pace 28]
 */
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE || 'http://127.0.0.1:3112';
const tsvPath = process.argv[2];
const arg = (name: string, dflt: number) => {
  const i = process.argv.indexOf('--' + name);
  return i > 0 ? Number(process.argv[i + 1]) : dflt;
};
const LIMIT = arg('limit', 0);
const PACE = arg('pace', 28); // requests per minute; the route caps at 30 per instance

const root = process.cwd();
const OUT_DIR = path.join(root, 'public/guide/en/teaching/words');
const MANIFEST = path.join(root, 'public/guide/en/teaching/manifest.tsv');
const GENERATED = path.join(root, 'src/lib/guide/takes.generated.ts');

type Row = { folder: string; slug: string; line: string };

const raw = fs.readFileSync(tsvPath, 'utf8').split('\n').filter(Boolean);
const header = raw.shift()!.split('\t');
const col = (name: string) => header.indexOf(name);
const rows: Row[] = raw.map((l) => {
  const c = l.split('\t');
  return { folder: c[col('folder')] || 'words', slug: c[col('slug')], line: c[col('exact_arabic_line')] };
}).filter((r) => r.slug && r.line);

/**
 * The openers are not in the TSV: they are built from the curriculum at request time. The generator
 * reads them from the same file the app reads, so a new unit's opener is covered by running it again
 * rather than by somebody remembering a list.
 */
function openerRows(): Row[] {
  const file = path.join(root, 'src/lib/englishAdventure/curriculum.server.js');
  const src = fs.readFileSync(file, 'utf8');
  const out: Row[] = [];
  const seen = new Set<string>();
  const slugOf = (t: string) => String(t).toLowerCase().normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);
  for (const m of src.matchAll(/opener:true/g)) {
    const i = m.index!;
    let depth = 0, start = -1;
    for (let k = i; k >= 0; k--) {
      if (src[k] === '}') depth++;
      else if (src[k] === '{') { if (depth === 0) { start = k; break; } depth--; }
    }
    if (start < 0) continue;
    depth = 0;
    let end = -1;
    for (let k = start; k < src.length; k++) {
      if (src[k] === '{') depth++;
      else if (src[k] === '}') { depth--; if (depth === 0) { end = k + 1; break; } }
    }
    if (end < 0) continue;
    const obj = src.slice(start, end);
    const ans = /choice\(\s*['"][^'"]+['"]\s*,\s*(['"])([^]*?)\1\s*,\s*(['"])([^]*?)\3\s*,\s*(['"])([^]*?)\5/.exec(obj);
    const ar = /ar:\s*'([^']*)'/.exec(obj);
    if (!ans || !ar) continue;
    const answer = ans[6].trim(), arabic = ar[1].trim();
    if (!answer || !arabic) continue;
    const slug = slugOf(answer);
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push({ folder: 'words', slug, line: `${answer}، معناها ${arabic}` });
  }
  return out;
}

const withOpeners = process.argv.includes('--openers');
const todoAll = withOpeners ? [...openerRows(), ...rows] : rows;
const todo = LIMIT > 0 ? todoAll.slice(0, LIMIT) : todoAll;

/** A line over the route's 200-character cap is split on a sentence boundary and stitched. */
function splitLine(line: string): string[] {
  if (line.length <= 200) return [line];
  const parts = line.match(/[^.!؟…]+[.!؟…]?/g) || [line];
  const out: string[] = [];
  let cur = '';
  for (const p of parts) {
    if ((cur + p).length > 200 && cur) { out.push(cur.trim()); cur = p; }
    else cur += p;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Rebuild the map from what is on disk, with no network. A killed batch then costs the fetch,
 * not the reachability: every batch ends with this, and the files that exist are the files listed.
 */
function rebuildMap(): { entries: Record<string, { line: string; audio: string }>; orphanFiles: string[] } {
  const manifestLines: Record<string, string> = {};
  if (fs.existsSync(MANIFEST)) {
    for (const l of fs.readFileSync(MANIFEST, 'utf8').split('\n')) {
      const c = l.split('\t');
      if (c.length >= 3 && c[1]) manifestLines[c[1]] = c[2];
    }
  }
  const entries: Record<string, { line: string; audio: string }> = {};
  const orphanFiles: string[] = [];
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (!f.endsWith('.mp3')) continue;
    const slug = f.replace(/\.mp3$/, '');
    if (fs.statSync(path.join(OUT_DIR, f)).size <= 4096) continue;
    const line = manifestLines[slug];
    if (!line) { orphanFiles.push(slug); continue; }
    entries[slug] = { line, audio: `/guide/en/teaching/words/${f}` };
  }
  const body = '// Generated by scripts/gen-guide-takes.mts - do not hand-edit. One row per take.\n'
    + 'export type GeneratedTake = { line: string; audio: string };\n'
    + 'export const GENERATED_TAKES: Record<string, GeneratedTake> = {\n'
    + Object.keys(entries).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(entries[k])},`).join('\n')
    + '\n};\n';
  fs.writeFileSync(GENERATED, body);
  return { entries, orphanFiles };
}

/** The manifest is appended as each file lands: a killed run keeps the rows it already wrote. */
function appendManifest(r: Row) {
  const existing = fs.existsSync(MANIFEST) ? fs.readFileSync(MANIFEST, 'utf8') : '';
  const known = new Set(existing.split('\n').map((l) => l.split('\t')[1]).filter(Boolean));
  if (known.has(r.slug)) return;
  fs.appendFileSync(MANIFEST, `${existing.endsWith('\n') || !existing ? '' : '\n'}words\t${r.slug}\t${r.line}\n`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const map: Record<string, { line: string; audio: string }> = {};
  const manifestRows: string[] = [];
  let done = 0, bytes = 0, split = 0, failed = 0, skipped = 0;
  const gap = Math.ceil(60000 / Math.max(1, PACE));

  for (const r of todo) {
    const pieces = splitLine(r.line);
    if (pieces.length > 1) split++;
    const target = path.join(OUT_DIR, r.slug + '.mp3');
    if (fs.existsSync(target) && fs.statSync(target).size > 4096) {
      // Already generated: a real file, not a truncated fetch. Keep it and move on.
      map[r.slug] = { line: r.line, audio: `/guide/en/teaching/words/${r.slug}.mp3` };
      appendManifest(r);
      skipped++;
      continue;
    }
    const buffers: Buffer[] = [];
    let ok = true;
    for (const piece of pieces) {
      const url = `${BASE}/api/tts?lang=ar&text=${encodeURIComponent(piece)}`;
      const res = await fetch(url);
      if (res.status === 429) {
        console.error(`429 at ${r.slug} - stopping rather than retrying into the cap`);
        ok = false;
        break;
      }
      if (!res.ok) { console.error(`fail ${res.status} ${r.slug}`); ok = false; break; }
      buffers.push(Buffer.from(await res.arrayBuffer()));
      await sleep(gap);
    }
    if (!ok || !buffers.length) { failed++; continue; }
    const file = path.join(OUT_DIR, r.slug + '.mp3');
    const buf = Buffer.concat(buffers);
    fs.writeFileSync(file, buf);
    bytes += buf.byteLength;
    map[r.slug] = { line: r.line, audio: `/guide/en/teaching/words/${r.slug}.mp3` };
    appendManifest(r);
    done++;
    if (done % 25 === 0) console.log(`${done}/${todo.length} lines, ${(bytes / 1024).toFixed(0)} KB`);
  }

  if (manifestRows.length) {
    const existing = fs.readFileSync(MANIFEST, 'utf8');
    const known = new Set(existing.split('\n').map((l) => l.split('\t')[1]).filter(Boolean));
    const add = manifestRows.filter((l) => !known.has(l.split('\t')[1]));
    if (add.length) fs.appendFileSync(MANIFEST, '\n' + add.join('\n') + '\n');
  }

  const priorMap: Record<string, { line: string; audio: string }> = {};
  if (fs.existsSync(GENERATED)) {
    try {
      const raw = fs.readFileSync(GENERATED, 'utf8');
      const body = raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1);
      const parsed = JSON.parse(body) as Record<string, { line: string; audio: string }>;
      for (const k of Object.keys(parsed)) priorMap[k] = parsed[k];
    } catch (e) {
      console.error('could not parse the previous map, refusing to overwrite it:', String(e).slice(0, 120));
      process.exit(1);
    }
  }
  const all = { ...priorMap, ...map };
  // A file nobody can reach is worse than a missing file: the map and the disk must agree.
  const onDisk = new Set(fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('.mp3')).map((f) => f.replace(/\.mp3$/, '')));
  const unreachable = Object.keys(all).filter((k) => !onDisk.has(k));
  const unlisted = [...onDisk].filter((k) => !all[k]);
  if (unreachable.length) { console.error('map entries with no file:', unreachable.slice(0, 5)); process.exit(1); }
  if (unlisted.length) console.error('files with no map entry (kept on disk, not listed):', unlisted.length);
  const body = '// Generated by scripts/gen-guide-takes.mts - do not hand-edit. One row per take.\n'
    + 'export type GeneratedTake = { line: string; audio: string };\n'
    + 'export const GENERATED_TAKES: Record<string, GeneratedTake> = {\n'
    + Object.keys(all).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(all[k])},`).join('\n')
    + '\n};\n';
  fs.writeFileSync(GENERATED, body);

  console.log(JSON.stringify({ wrote: done, skipped, failed, split, bytes, kb: Math.round(bytes / 1024), totalInMap: Object.keys(all).length, unlistedFiles: unlisted.length }));
}

if (process.argv.includes('--rebuild')) {
  const { entries, orphanFiles } = rebuildMap();
  console.log(JSON.stringify({ rebuilt: Object.keys(entries).length, orphanFiles: orphanFiles.length, sample: orphanFiles.slice(0, 5) }));
} else {
  await main();
}
