// After a successful sign-in the login page must return the visitor where they came from,
// but only to the two entry points it knows, and never to an arbitrary path.
//
// Real sign-in with the QA member account (QA_EMAIL / QA_PASSWORD), because the point is
// where a real person actually lands. Without those credentials the script says so and exits
// without claiming a pass.
import {chromium} from 'playwright';

const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '';
const password = process.env.QA_PASSWORD || '';
if (!email || !password) {
  console.log('SKIP login-next: needs QA_EMAIL and QA_PASSWORD to sign in for real');
  process.exit(2);
}

let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { console.log((c ? 'PASS ' : 'FAIL ') + m); c ? pass++ : fail++; };
const br = await chromium.launch();

async function signInAt(next: string) {
  const ctx = await br.newContext();
  const pg = await ctx.newPage();
  await pg.goto(`${base}/login?next=${encodeURIComponent(next)}`, {waitUntil: 'domcontentloaded'});
  await pg.waitForTimeout(2000);
  await pg.locator('input[type=email]').fill(email);
  await pg.locator('input[type=password]').fill(password);
  await pg.getByRole('button', {name: /تسجيل دخول/}).last().click();
  await pg.waitForTimeout(6000);
  const url = pg.url();
  await ctx.close();
  return url;
}

const entry = await signInAt('english-entry');
ok(/\/english-entry|\/english-adventure/.test(entry), 'next=english-entry returns the visitor to the English world (' + entry.replace(base, '') + ')');

const preview = await signInAt('english-preview');
ok(/practice=1/.test(preview), 'next=english-preview returns to the owner preview (' + preview.replace(base, '') + ')');

for (const hostile of ['https://evil.example/steal', '//evil.example/steal', '/plans', 'javascript:alert(1)']) {
  const url = await signInAt(hostile);
  const sameOrigin = url.startsWith(base);
  const atHome = new URL(url).pathname === '/';
  ok(sameOrigin && atHome, `next=${hostile} lands on the home page and stays on this site (${url.replace(base, '')})`);
}

await br.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
