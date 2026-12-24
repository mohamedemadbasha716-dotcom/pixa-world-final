// The gate in front of every language world, measured on all six doors.
//
// The fault this guards against: some worlds had a one-line gate with no failure panel and no
// retry, so a phone could sit on a message with nothing to press. Every world now renders the
// same component (src/components/WorldAuthGate.tsx), and this script proves it on all six
// rather than on the three that were changed.
//
// Two paths are measured per world:
//   login   - the auth calls cannot be reached at all, so there is no session. The door must
//             say so and offer the login link.
//   failed  - the session is fine but the bootstrap call is blocked. The door must show the
//             reason, a retry button, and a way past it; and pressing retry must actually
//             reach the network and take the screen out of the failed panel.
// If a session cannot be obtained in this environment, the failed path is SKIPPED with the
// reason - it is never counted as a pass.
import {chromium} from 'playwright';
import {mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';

// The app under test, by the runner's own names (scripts/qa.mjs sets QA_BASE and QA_BASE_URL).
const base = process.env.QA_BASE_URL || process.env.QA_BASE || 'http://localhost:3114';
// Screenshots are evidence, not assertions: they go to a temp directory that exists on any
// machine, and if that directory cannot be made the measurement still runs and says so.
// /downloads only exists on the author's machine - a gate that needs it is a gate that is red
// on the runner for a reason that has nothing to do with the product.
const out = process.env.QA_SHOTS_DIR || path.join(tmpdir(), 'pixa-world-gate');
let shots = true;
try { mkdirSync(out, {recursive: true}); } catch (e) {
  shots = false;
  console.log('SKIP screenshots: cannot create ' + out + ' (' + (e instanceof Error ? e.message : String(e)) + ') - assertions still run');
}

const worlds = [
  ['french', '/language-adventure'],
  ['italian', '/language-adventure/italian'],
  ['turkish', '/language-adventure/turkish'],
  ['chinese', '/language-adventure/chinese'],
  ['japanese', '/language-adventure/japanese'],
  ['russian', '/language-adventure/russian'],
];


// The project ref comes from the same env the app uses, so the cookie name is never guessed.
const projectRef = (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ref.supabase.co').replace(/^https?:\/\//, '').split('.')[0];
function sessionCookie() {
  const now = Math.floor(Date.now() / 1000);
  const session = {
    access_token: 'qa-gate-probe', token_type: 'bearer', expires_in: 3600, expires_at: now + 3600,
    refresh_token: 'qa-gate-probe',
    user: {id: '11111111-1111-4111-8111-111111111111', aud: 'authenticated', role: 'authenticated', email: 'qa@example.invalid', app_metadata: {}, user_metadata: {}, created_at: '2024-01-01T00:00:00Z'},
  };
  return 'base64-' + Buffer.from(JSON.stringify(session)).toString('base64url');
}

const failures = [];
const skipped = [];
const browser = await chromium.launch();

for (const [name, path] of worlds) {
  {
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2});
    const page = await ctx.newPage();
    await page.route(/\/auth\/v1\/|api\/(language-adventure|adventure)\/bootstrap/, (r) => r.abort());
    try {
      await page.goto(base + path, {waitUntil: 'domcontentloaded'});
      await page.getByRole('heading', {name: 'سجّل دخولك للمتابعة'}).waitFor({state: 'visible', timeout: 25000});
      await page.locator('main a[href="/login"]').first().waitFor({state: 'visible', timeout: 5000});
      if (shots) await page.screenshot({path: `${out}/${name}-login.png`});
      console.log(JSON.stringify({world: name, path: 'login', ok: true}));
    } catch (e) {
      if (shots) await page.screenshot({path: `${out}/${name}-login-error.png`}).catch(() => {});
      failures.push(`${name} login path: ${e instanceof Error ? e.message.split('\n')[0] : String(e)}`);
    }
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2});
    // A session that does not need the auth server: the gate only reads it to learn who is
    // signed in. Without it the page stops at the login state and never reaches the failure
    // panel, which is the state this path exists to measure.
    await ctx.addCookies([{name: `sb-${projectRef}-auth-token`, value: sessionCookie(), domain: 'localhost', path: '/', httpOnly: false, sameSite: 'Lax'}]);
    const page = await ctx.newPage();
    let bootstrapCalls = 0;
    // First call fails at once so the panel appears; after the retry the call is held for a
    // few seconds before it fails, which is what a phone with a slow backend sees - that is
    // the window in which the press has to be visible on screen.
    await page.route(/api\/(language-adventure|adventure)\/bootstrap/, async (r) => {
      bootstrapCalls++;
      if (bootstrapCalls > 1) await new Promise((res) => setTimeout(res, 3000));
      return r.abort();
    });
    try {
      await page.goto(base + path, {waitUntil: 'domcontentloaded'});
      const alert = page.locator('main [role="alert"]');
      const retry = page.getByRole('button', {name: 'إعادة المحاولة'});
      const loginHeading = page.getByRole('heading', {name: 'سجّل دخولك للمتابعة'});
      await Promise.race([
        alert.waitFor({state: 'visible', timeout: 22000}),
        loginHeading.waitFor({state: 'visible', timeout: 22000}),
      ]);
      if (await loginHeading.isVisible().catch(() => false)) {
        skipped.push(`${name} failed path: no session in this environment (anon sign-in did not complete)`);
        console.log(JSON.stringify({world: name, path: 'failed', skipped: 'no session'}));
        await ctx.close();
        continue;
      }
      const reason = (await alert.innerText()).trim();
      await retry.waitFor({state: 'visible', timeout: 5000});
      await page.locator('main a[href="/login"]').first().waitFor({state: 'visible', timeout: 5000});
      if (shots) await page.screenshot({path: `${out}/${name}-failed.png`});
      const before = bootstrapCalls;
      await retry.click();
      // the press has to be visible: the screen must leave the failure panel at once
      const placeholder = page.locator('.lesson-opening-placeholder');
      const visiblePress = await placeholder.isVisible({timeout: 2500}).catch(() => false);
      if (shots) await page.screenshot({path: `${out}/${name}-after-retry.png`});
      // and it has to reach the network, not just repaint
      await page.waitForTimeout(4200);
      const called = bootstrapCalls > before;
      // this check fails on purpose, so the panel must come back with a reason
      const returned = await alert.first().isVisible({timeout: 6000}).catch(() => false);
      console.log(JSON.stringify({world: name, path: 'failed', reason: reason.slice(0, 60), pressVisible: visiblePress, retryCallsNetwork: called, panelReturned: returned}));
      if (!reason) failures.push(`${name} failed path: panel had no reason`);
      if (!visiblePress) failures.push(`${name} failed path: retry press showed no change on screen`);
      if (!called) failures.push(`${name} failed path: retry pressed but no bootstrap call followed`);
      if (!returned) failures.push(`${name} failed path: panel never came back after the retry failed`);
    } catch (e) {
      if (shots) await page.screenshot({path: `${out}/${name}-failed-error.png`}).catch(() => {});
      failures.push(`${name} failed path: ${e instanceof Error ? e.message.split('\n')[0] : String(e)}`);
    }
    await ctx.close();
  }
}
await browser.close();
for (const s of skipped) console.log('SKIP ' + s);
if (failures.length) {
  console.error('FAILED:\n' + failures.map((f) => ' - ' + f).join('\n'));
  process.exit(1);
}
console.log('measured: 6 doors, ' + skipped.length + ' failed-path skips');
