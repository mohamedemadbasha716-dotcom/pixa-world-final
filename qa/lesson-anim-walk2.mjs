import {chromium} from 'playwright';
const BASE = 'https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY = BASE + '/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';

function auditSrc() {
  const chain = (el) => {
    const out = []; let n = el;
    while (n && n.nodeType === 1) { const cs = getComputedStyle(n); out.push({ el: n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (typeof n.className === 'string' && n.className.trim() ? '.' + n.className.trim().split(/\s+/).join('.') : ''), op: cs.opacity, disp: cs.display, vis: cs.visibility }); n = n.parentElement; }
    return out;
  };
  const eff = (el) => { let o = 1, n = el; while (n && n.nodeType === 1) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= parseFloat(cs.opacity); n = n.parentElement; } return o; };
  const path = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; if (typeof el.className === 'string' && el.className.trim()) s += '.' + el.className.trim().split(/\s+/).join('.'); return s; };
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
  const all = [...document.querySelectorAll('body *')];

  const animRules = [];
  const walkRules = (rules) => {
    for (const rule of rules) {
      if (rule.cssRules && !rule.selectorText) { walkRules(rule.cssRules); continue; }
      if (rule.selectorText && /animation/.test(rule.cssText)) {
        let n = -1; try { n = document.querySelectorAll(rule.selectorText).length; } catch (e) {}
        if (n > 0) animRules.push({ sel: rule.selectorText.slice(0, 100), matched: n, css: rule.cssText.replace(/\s+/g, ' ').slice(0, 150) });
      }
    }
  };
  for (const sh of document.styleSheets) { try { walkRules(sh.cssRules); } catch (e) {} }

  // invisible text, with the reason
  const invisibleText = all.filter((el) => {
    if (el.children.length) return false;
    const t = (el.textContent || '').trim(); if (t.length < 2) return false;
    return eff(el) < 0.05;
  }).map((el) => {
    const ch = chain(el);
    const hidden = ch.find((c) => c.disp === 'none' || c.vis === 'hidden');
    const zero = ch.find((c) => parseFloat(c.op) === 0);
    return { text: (el.textContent || '').trim().slice(0, 30), why: hidden ? 'hidden:' + hidden.el : zero ? 'opacity0:' + zero.el : '?', rect: rectOf(el) };
  });

  // two visible positioned siblings on the same box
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
      if (small > 0 && inter / small > 0.85) pairs.push([path(vis[i]), path(vis[j]), getComputedStyle(vis[i]).opacity, getComputedStyle(vis[j]).opacity]);
    }
    if (pairs.length) stacked.push({ parent: path(p), pairs });
  }

  const frames = [...document.querySelectorAll('.c4-boy img')].map((i) => ({ src: (i.getAttribute('src') || '').split('/').pop(), cls: i.className, op: getComputedStyle(i).opacity }));
  const stage = document.querySelector('[data-card]')?.getAttribute('data-card') || [...document.querySelectorAll('.c4')].map((c) => c.getAttribute('data-card') || c.className).join('|');
  return { reduce: matchMedia('(prefers-reduced-motion: reduce)').matches, running: document.getAnimations().filter((a) => a.playState === 'running').length, stage, frames, stacked, invisibleText, animRules };
}

const br = await chromium.launch();
const report = [];
for (const [w, h, tag] of [[1280, 720, '1280x720'], [390, 844, '390x844']]) {
  for (const motion of ['reduce', 'no-preference']) {
    const ctx = await br.newContext({ viewport: { width: w, height: h }, reducedMotion: motion, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await pg.goto(PLAY, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await pg.waitForSelector('.c4', { timeout: 120000 });
    await pg.waitForTimeout(2500);
    const stages = [];
    const shot = async (name) => { await pg.screenshot({ path: `/downloads/walk-${tag}-${motion}-${name}.png` }); const a = await pg.evaluate(auditSrc); stages.push({ name, ...a }); };

    await shot('s1-word');
    await pg.evaluate(() => document.querySelector('#tw-snd')?.click());
    await pg.waitForSelector('[data-card="write"]', { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900); await shot('s2-write');
    await pg.evaluate(() => { const i = document.querySelector('#tw-in'); if (i) { const s = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set; s.call(i, 'Hello!'); i.dispatchEvent(new Event('input', { bubbles: true })); } });
    await pg.waitForTimeout(300);
    await pg.evaluate(() => document.querySelector('#tw-check')?.click());
    await pg.waitForSelector('[data-card="choose"]', { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900); await shot('s3-choose');
    await pg.evaluate(() => document.querySelector('.c4-opt')?.click());
    await pg.waitForSelector('[data-card="say"]', { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900); await shot('s4-say');

    // does the mic's "on" state read with the animation off?
    const mic = await pg.evaluate(() => {
      const m = document.querySelector('#tw-mic'); if (!m) return null;
      const before = getComputedStyle(m).boxShadow + ' | ' + getComputedStyle(m).outline + ' | ' + getComputedStyle(m).backgroundColor;
      m.classList.add('on');
      const after = getComputedStyle(m).boxShadow + ' | ' + getComputedStyle(m).outline + ' | ' + getComputedStyle(m).backgroundColor;
      const anims = m.getAnimations().map((a) => a.playState + ':' + (a.animationName || ''));
      m.classList.remove('on');
      return { before, after, anims };
    });

    // walk on: skip/next until the stage stops changing
    for (let i = 5; i <= 12; i++) {
      const before = await pg.evaluate(() => document.querySelector('[data-card]')?.getAttribute('data-card') || document.body.dataset.stage || '');
      const clicked = await pg.evaluate(() => {
        const cands = ['#tw-skip', '#tw-next', '#tw-continue', '.tw-next', '.tw-continue', '#tw-check', '.c4-check'];
        for (const c of cands) { const el = document.querySelector(c); if (el && !el.disabled) { el.click(); return c; } }
        const btns = [...document.querySelectorAll('button')].filter((b) => !b.disabled && b.offsetParent && /التالي|كمّل|تمام|متابعة|واصل|Next|Continue/.test(b.textContent || ''));
        if (btns.length) { btns[0].click(); return 'text:' + (btns[0].textContent || '').trim().slice(0, 20); }
        return null;
      });
      await pg.waitForTimeout(1400);
      const after = await pg.evaluate(() => document.querySelector('[data-card]')?.getAttribute('data-card') || document.body.dataset.stage || '');
      const name = `s${i}-${(after || 'none').replace(/[^\w-]/g, '')}`;
      await shot(name);
      if (!clicked || after === before) { stages.push({ name: name + '-stop', clicked, same: after === before }); break; }
    }
    report.push({ tag, motion, errs, mic, stages });
    await ctx.close();
  }
}
await br.close();
console.log(JSON.stringify(report));
