#!/usr/bin/env node
// One command for the browser QA scripts in qa/.
//
//   npm run qa                 start the app on a free port and run every script
//   npm run qa -- --only mob   only scripts whose path contains "mob"
//   npm run qa -- --list       list the scripts and exit
//   npm run qa -- --url http://127.0.0.1:3114   run against an app that is already up
//
// Every script is a standalone Node program that drives Playwright against the
// app. The runner starts `next dev` on QA_PORT (3114 by default), waits for it,
// runs the scripts one at a time with a timeout, and prints a summary.
// Exit code is 1 if any script failed.

import {spawn} from 'node:child_process';
import {createConnection} from 'node:net';
import {readdirSync, readFileSync, writeFileSync, existsSync} from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const flag = (name) => {const i = args.indexOf(name); return i === -1 ? null : (args[i + 1] ?? true);};
const only = flag('--only');
const urlArg = flag('--url');
const port = Number(flag('--port') || process.env.QA_PORT || 3114);
// localhost, not 127.0.0.1: Next's dev server only hydrates the client for the origin it
// considers its own, and at 127.0.0.1 the page renders its server HTML and never runs a line
// of React - no effects, no timers, no auth call. Every "environment" failure tonight was
// this: at 127.0.0.1 the Chinese world spins on «بنتحقق» forever, at localhost it resolves in
// nine seconds to its own message and a login link.
const baseUrl = typeof urlArg === 'string' ? urlArg : `http://localhost:${port}`;
const perScriptTimeoutMs = Number(process.env.QA_TIMEOUT_MS || 240_000);
const bootTimeoutMs = Number(process.env.QA_BOOT_TIMEOUT_MS || 240_000);

// The two audit scripts take screenshots and assert nothing; they are still run
// so a crash in them shows up, but they are labelled so nobody reads their exit
// code as a pass/fail of the product.
const AUDITS = new Set(['qa/audit-iframe.mts', 'qa/fam-audit.mts']);
// Audits take screenshots and assert nothing, so they cannot pass or fail a gate. They are
// left out of the default run and are run on purpose with --shots. A screenshot script that
// crashes must never be the reason the suite is red, and must never be counted as a pass.
const shotsOnly = args.includes('--shots');

// Scripts that fail today for a reason we have recorded. A failure here does not
// break the gate, but a pass does: the entry has to be removed so the file keeps
// telling the truth. See qa/known-failures.json.
let knownFailures = {};
try {
  knownFailures = JSON.parse(readFileSync(path.join(root, 'qa/known-failures.json'), 'utf8')).scripts || {};
} catch { knownFailures = {}; }

const scriptDirs = ['qa', 'qa/coverage'];
const scripts = scriptDirs
  .flatMap((dir) => {
    try { return readdirSync(path.join(root, dir)).map((f) => dir + '/' + f); } catch { return []; }
  })
  .filter((f) => f.endsWith('.mts') || f.endsWith('.cjs'))
  .filter((f) => {
    const src = readFileSync(path.join(root, f), 'utf8');
    return /from ['"]playwright['"]|require\(['"]playwright['"]\)/.test(src);
  })
  .filter((f) => (shotsOnly ? AUDITS.has(f) : !AUDITS.has(f)))
  .filter((f) => !only || typeof only !== 'string' || only.split(',').some((p) => f.includes(p.trim())))
  .sort();

if (args.includes('--list')) {
  for (const s of scripts) console.log(s);
  console.log(`${scripts.length} scripts`);
  process.exit(0);
}

if (!scripts.length) {
  console.error('no scripts matched');
  process.exit(2);
}

// The pages build a Supabase browser client at import time, so the app will not
// render at all without these two. The scripts mock every API call they need, so
// placeholder values are enough and nothing reaches a real project.
const qaEnv = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'qa-anon-key',
};

// What a script is told about the app it is testing. Sixteen scripts read QA_BASE and the
// runner used to set only QA_BASE_URL, so they fell back to their own default - a deployed
// host - and fifteen of them spent a run testing a nine-day-old deployment instead of the
// code in the job. Both names are set here, and every name a script reads is listed, so this
// cannot silently drift again: grep the scripts for process.env before adding one.
const targetEnv = (url) => ({
  QA_BASE: url,
  QA_BASE_URL: url,
  // same value under the older name, so a script that reads QA_URL is never handed nothing
  QA_URL: url,
  QA_EMAIL: process.env.QA_EMAIL || '',
  QA_PASSWORD: process.env.QA_PASSWORD || '',
  QA_ENTRY_ROUTING: process.env.QA_ENTRY_ROUTING || '',
  // where a script may write screenshots; empty means it picks its own temp directory
  QA_SHOTS_DIR: process.env.QA_SHOTS_DIR || '',
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function portFree(p) {
  return new Promise((resolve) => {
    const probe = createConnection({host: '127.0.0.1', port: p});
    probe.once('connect', () => { probe.destroy(); resolve(false); });
    probe.once('error', () => resolve(true));
    setTimeout(() => { probe.destroy(); resolve(true); }, 1000);
  });
}

function killServer() {
  if (!server || server.killed) return;
  try { process.kill(-server.pid, 'SIGKILL'); } catch { try { server.kill('SIGKILL'); } catch {} }
  server = null;
}

async function reachable(url) {
  try {
    const res = await fetch(url, {redirect: 'manual'});
    return res.status > 0;
  } catch { return false; }
}

async function waitForApp(deadline) {
  while (Date.now() < deadline) {
    if (await reachable(baseUrl + '/english-entry')) return true;
    await sleep(1000);
  }
  return false;
}

function run(cmd, argv, opts = {}) {
  return new Promise((resolve) => {
    // detached: the script gets its own process group, so the kill below takes its children
    // with it. A script that spawns its own browser used to survive the ceiling and run for
    // 1,906 seconds against a 240-second limit while the runner waited for a pipe to close.
    const child = spawn(cmd, argv, {cwd: root, stdio: ['ignore', 'pipe', 'pipe'], detached: true, env: {...process.env, ...opts.env}});
    let out = '';
    let settled = false;
    let timer = null, backstop = null;
    const killGroup = () => {
      try { process.kill(-child.pid, 'SIGKILL'); } catch { try { child.kill('SIGKILL'); } catch {} }
    };
    const finish = (res) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (backstop) clearTimeout(backstop);
      resolve(res);
    };
    child.stdout.on('data', (d) => { out += d; if (opts.echo) process.stdout.write(d); });
    child.stderr.on('data', (d) => { out += d; if (opts.echo) process.stderr.write(d); });
    if (opts.timeoutMs) {
      timer = setTimeout(killGroup, opts.timeoutMs);
      // Two independent mechanisms on purpose: even if the group survives or a pipe stays open
      // and 'close' never fires, the runner stops waiting and reports the ceiling as a failure.
      // A limit that does not limit is worse than no limit, because it says the suite is bounded.
      backstop = setTimeout(() => { killGroup(); finish({code: null, signal: 'SIGKILL', out, hardTimeout: true}); }, opts.timeoutMs + 5000);
    }
    child.on('close', (code, signal) => finish({code, signal, out}));
  });
}

function tally(out) {
  const m = out.match(/(\d+)\s+passed,\s*(\d+)\s+failed/);
  if (m) return {passed: Number(m[1]), failed: Number(m[2])};
  const c = out.match(/(\d+)\s+checks passed/);
  if (c) return {passed: Number(c[1]), failed: 0};
  const p = (out.match(/^PASS /gm) || []).length;
  const f = (out.match(/^FAIL /gm) || []).length;
  if (p || f) return {passed: p, failed: f};
  return null;
}

let server = null;
if (typeof urlArg !== 'string') {
  console.log(`starting the app on port ${port} ...`);
  if (!(await portFree(port))) {
    console.error(`port ${port} is already in use; stop the process on it or pass --port`);
    process.exit(2);
  }
  server = spawn('npx', ['next', 'dev', '-p', String(port)], {
    cwd: root, stdio: ['ignore', 'pipe', 'pipe'], detached: true,
    env: {...process.env, ...qaEnv, NEXT_TELEMETRY_DISABLED: '1'},
  });
  let serverLog = '';
  server.stdout.on('data', (d) => { serverLog += d; });
  server.stderr.on('data', (d) => { serverLog += d; });
  const up = await waitForApp(Date.now() + bootTimeoutMs);
  if (!up) {
    console.error('the app did not come up on ' + baseUrl + ' within ' + bootTimeoutMs / 1000 + 's');
    console.error(serverLog.slice(-4000));
    server.kill('SIGKILL');
    process.exit(2);
  }
  console.log('app is up on ' + baseUrl);
} else {
  console.log('using the app already running on ' + baseUrl);
}

const results = [];
for (const script of scripts) {
  const started = Date.now();
  process.stdout.write(`\n=== ${script}\n`);
  const {code, signal, out} = await run('npx', ['tsx', '--import', './qa/register-hooks.mjs', script], {timeoutMs: perScriptTimeoutMs, env: {...qaEnv, ...targetEnv(baseUrl)}});
  const seconds = Math.round((Date.now() - started) / 1000);
  process.stdout.write(out.endsWith('\n') || !out ? out : out + '\n');
  const counts = tally(out);
  const audit = AUDITS.has(script);
  // A script that cannot run here (no credentials, for example) says so by printing a line
  // that begins with "SKIP ". That is a skip, not a pass and not a failure: it is reported
  // and counted separately, and it is never green. The marker is read rather than the exit
  // code alone, because a script that printed SKIP and then exited 0 used to be counted as
  // a pass - the worst of the two false lights, since a false green gets trusted.
  // A non-zero exit that is not 2 still fails: printing SKIP must not hide a crash.
  const skipLines = (out.match(/^SKIP /gm) || []).length;
  const passLines = (out.match(/^PASS /gm) || []).length;
  const countMatch = out.match(/(\d+)\s+passed,\s*(\d+)\s+failed/);
  const anyPassed = passLines > 0 || (countMatch ? Number(countMatch[1]) > 0 : false);
  // A script that ran and passed checks is a PASS with skipped checks, never a SKIP:
  // readiness opens the map on a desktop viewport and then skips its locked-station
  // check, and calling that "skipped" hides a real pass.
  const skipped = skipLines > 0 && !anyPassed && (code === 0 || code === 2);
  const failed = !skipped && (signal === 'SIGKILL' || code !== 0);
  const known = knownFailures[script];
  let status = skipped ? 'SKIP' : failed ? 'FAIL' : 'PASS';
  if (failed && known) status = 'KNOWN-FAIL';
  // A recorded failure that now SKIPS has not been fixed - it has stopped running. Calling that
  // "FIXED" would tell the next person to delete the ledger entry for the one script that proves
  // a lesson completes, which is the opposite of what happened.
  if (!failed && known && !skipped) status = 'FIXED';
  if (signal === 'SIGKILL') console.log(`TIMEOUT after ${perScriptTimeoutMs / 1000}s`);
  results.push({
    script, kind: audit ? 'audit' : 'test', exitCode: code, signal, seconds,
    passed: counts?.passed ?? null, failed: counts?.failed ?? null,
    status, knownFailure: known || null, skipLines,
    tail: out.split('\n').filter(Boolean).slice(-6).join('\n'),
  });
  const skipNote = skipLines && status !== 'SKIP' ? ` [${skipLines} check(s) skipped]` : '';
  console.log(`${script}: ${status} in ${seconds}s` + (counts ? ` (${counts.passed} passed, ${counts.failed} failed)` : '') + skipNote + (known && failed ? ` - known: ${known}` : ''));
}

for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(sig, () => { killServer(); process.exit(130); });
process.on('exit', () => killServer());
killServer();

const skippedScripts = results.filter((r) => r.status === 'SKIP');
const failedTests = results.filter((r) => r.kind === 'test' && r.status === 'FAIL');
const failedAudits = results.filter((r) => r.kind === 'audit' && r.status === 'FAIL');
const fixed = results.filter((r) => r.status === 'FIXED');
const knownFails = results.filter((r) => r.status === 'KNOWN-FAIL');
const passed = results.filter((r) => r.status === 'PASS');

console.log('\n================ summary ================');
for (const r of results) {
  const counts = r.passed === null ? '' : ` ${r.passed}p/${r.failed}f`;
  console.log(`${r.status.padEnd(10)} ${r.kind.padEnd(5)} ${r.seconds}s${counts}  ${r.script}`);
}
const unexpected = failedTests.length + failedAudits.length + fixed.length;
console.log(`\n${passed.length} passed, ${skippedScripts.length} skipped, ${knownFails.length} known failures, ${failedTests.length + failedAudits.length} unexpected failures, ${fixed.length} newly passing, ${results.length} total`);
for (const r of skippedScripts) console.log(`  skipped: ${r.script} - ${r.tail.split('\n')[0]}`);
for (const r of knownFails) console.log(`  known failure: ${r.script} - ${r.knownFailure}`);
for (const r of fixed) console.log(`  now passing, remove it from qa/known-failures.json: ${r.script}`);

writeFileSync(path.join(root, 'qa', 'last-run.json'), JSON.stringify({
  ranAt: new Date().toISOString(), baseUrl, results,
}, null, 2) + '\n');

// The run page must carry the result without anyone opening a log: a failing job whose
// output needs admin rights to read is half a gate.
const stepSummary = process.env.GITHUB_STEP_SUMMARY;
if (stepSummary) {
  const icon = (st) => st === 'PASS' ? '✅' : st === 'SKIP' ? '⏭️' : st === 'KNOWN-FAIL' ? '⚠️' : st === 'FIXED' ? '🎉' : '❌';
  const lines = [];
  lines.push('## Browser suite');
  lines.push('');
  lines.push(`Target: \`${baseUrl}\`  `);
  lines.push(`${passed.length} passed · ${skippedScripts.length} skipped · ${knownFails.length} known failures · ${failedTests.length + failedAudits.length} unexpected failures · ${fixed.length} newly passing · ${results.length} total`);
  lines.push('');
  lines.push('| | script | result | seconds | checks | note |');
  lines.push('|---|---|---|---:|---|---|');
  for (const r of results) {
    const checks = r.passed === null ? '' : `${r.passed}p/${r.failed}f`;
    const note = r.status === 'SKIP' ? (r.tail.split('\n')[0] || '').replace(/\|/g, '/')
      : r.status === 'KNOWN-FAIL' ? 'recorded in qa/known-failures.json'
      : r.skipLines ? `${r.skipLines} check(s) skipped` : '';
    lines.push(`| ${icon(r.status)} | \`${r.script}\` | ${r.status} | ${r.seconds} | ${checks} | ${note} |`);
  }
  if (fixed.length) {
    lines.push('');
    lines.push('Newly passing, remove from `qa/known-failures.json`: ' + fixed.map((r) => '`' + r.script + '`').join(', '));
  }
  try { writeFileSync(stepSummary, lines.join('\n') + '\n', {flag: 'a'}); } catch {}
}

process.exit(unexpected ? 1 : 0);
