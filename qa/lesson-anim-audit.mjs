import {chromium} from 'playwright';
const BASE = 'https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY = BASE + '/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';

function auditSrc() {
  const eff = (el) => {
    let o = 1, n = el;
    while (n && n.nodeType === 1) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
      o *= parseFloat(cs.opacity);
      n = n.parentElement;
    }
    return o;
  };
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
  const path = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    if (el.className && typeof el.className === 'string') { const c = el.className.trim().split(/\s+/).filter(Boolean).join('.'); if (c) s += '.' + c; }
    return s;
  };
  const all = [...document.querySelectorAll('body *')];

  // declared animation rules in every reachable stylesheet, and what they match right now
  const animRules = [];
  const walkRules = (rules) => {
    for (const rule of rules) {
      if (rule.cssRules && !rule.selectorText) { walkRules(rule.cssRules); continue; }
      if (rule.selectorText && /animation/.test(rule.cssText)) {
        let n = -1; try { n = document.querySelectorAll(rule.selectorText).length; } catch (e) {}
        animRules.push({ sel: rule.selectorText.slice(0, 120), matched: n, css: rule.cssText.replace(/\s+/g, ' ').slice(0, 200) });
      }
    }
  };
  for (const sh of document.styleSheets) { try { walkRules(sh.cssRules); } catch (e) {} }

  // elements that carry a running animation in this rendering mode
  const animated = all.filter((el) => getComputedStyle(el).animationName !== 'none').map((el) => {
    const cs = getComputedStyle(el);
    return { el: path(el), anim: cs.animationName, dur: cs.animationDuration, base: cs.opacity, rect: rectOf(el), running: el.getAnimations().filter((a) => a.playState === 'running').length };
  });

  // stacked siblings: two positioned children, both visible, occupying (almost) the same box
  const stacked = [];
  const containers = new Set(all.map((el) => el.parentElement).filter(Boolean));
  for (const p of containers) {
    const kids = [...p.children].filter((el) => ['absolute', 'relative', 'fixed'].includes(getComputedStyle(el).position));
    if (kids.length < 2) continue;
    const vis = kids.filter((el) => { const r = el.getBoundingClientRect(); return eff(el) > 0.01 && r.width > 4 && r.height > 4; });
    if (vis.length < 2) continue;
    const pairs = [];
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
      const a = vis[i].getBoundingClientRect(), b = vis[j].getBoundingClientRect();
      const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      const inter = ix * iy, small = Math.min(a.width * a.height, b.width * b.height);
      if (small > 0 && inter / small > 0.85) pairs.push([path(vis[i]), path(vis[j]), Math.round(100 * inter / small)]);
    }
    if (pairs.length) stacked.push({ parent: path(p), pairs });
  }

  // visible text that is invisible (effective opacity near zero) or clipped away
  const invisibleText = all.filter((el) => {
    if (el.children.length) return false;
    const t = (el.textContent || '').trim();
    if (t.length < 2) return false;
    return eff(el) < 0.05;
  }).map((el) => ({ el: path(el), text: (el.textContent || '').trim().slice(0, 40) }));

  // the Hello card's three frames, if present
  const frames = [...document.querySelectorAll('.c4-boy img, .c4-fig img')].map((i) => ({
    src: (i.getAttribute('src') || '').split('/').pop(), cls: i.className, op: getComputedStyle(i).opacity, rect: rectOf(i),
  }));

  return {
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
    runningAnims: document.getAnimations().filter((a) => a.playState === 'running').length,
    cards: [...document.querySelectorAll('.c4')].map((c) => (c.getAttribute('data-card') || '?')),
    animRules, animated, stacked, invisibleText, frames,
  };
}

const br = await chromium.launch();
for (const [w, h, tag] of [[1280, 720, '1280x720'], [390, 844, '390x844']]) {
  for (const motion of ['reduce', 'no-preference']) {
    const ctx = await br.newContext({ viewport: { width: w, height: h }, reducedMotion: motion, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    await pg.goto(PLAY, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await pg.waitForSelector('.c4', { timeout: 120000 });
    await pg.waitForTimeout(2500);

    const seen = [];
    const stage = async (name) => {
      const a = await pg.evaluate(auditSrc);
      const b = await pg.evaluate(auditSrc); // second read a moment later
      const moved = a.animated.map((x) => {
        const y = b.animated.find((z) => z.el === x.el);
        return y ? { el: x.el, anim: x.anim, opA: x.base, opB: y.base } : null;
      }).filter(Boolean).filter((m) => m.opA !== m.opB);
      await pg.screenshot({ path: `/downloads/walk-${tag}-${motion}-${name}.png` });
      seen.push({ name, reduce: a.reduce, running: a.runningAnims, cards: a.cards, frames: a.frames, stacked: a.stacked, invisibleText: a.invisibleText, animated: a.animated, opacityChanges: moved, animRules: a.animRules });
    };

    await stage('1-word');
    await pg.evaluate(() => document.querySelector('#tw-snd')?.click());
    await pg.waitForSelector('[data-card="write"]', { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900); await stage('2-write');
    await pg.evaluate(() => {
      const i = document.querySelector('#tw-in');
      if (i) { const s = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set; s.call(i, 'Hello!'); i.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => document.querySelector('#tw-check')?.click());
    await pg.waitForSelector('[data-card="choose"]', { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900); await stage('3-choose');
    await pg.evaluate(() => document.querySelector('.c4-opt')?.click());
    await pg.waitForSelector('[data-card="say"]', { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900); await stage('4-say');
    const controls = await pg.evaluate(() => [...document.querySelectorAll('button,[role="button"],a')].map((b) => ({ t: (b.textContent || '').trim().slice(0, 30), id: b.id, cls: b.className, dis: b.disabled === true })).filter((x) => x.t || x.id));
    console.log(JSON.stringify({ tag, motion, errs, controls, stages: seen }));
    await ctx.close();
  }
}
await br.close();
