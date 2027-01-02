// Every lesson, every grade: how many order cards are broken (answer cannot be built from the
// chips) and how many were dropped so no child ever sees an unsolvable card. Both numbers are
// printed for the whole curriculum, not only when they are non-zero.
// BASE=... DEMO=... node qa/sweep-count.mjs
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const DEMO=process.env.DEMO||'g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f';
const EDGE=/^[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026\u2018\u2019\u201C\u201D\u2013\u2014\u2015-]+|[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026\u2018\u2019\u201C\u201D\u2013\u2014\u2015-]+$/g;
const tok=t=>String(t).trim().split(/\s+/).map(w=>w.replace(EDGE,'')).filter(Boolean);
const same=(a,b)=>a.length===b.length&&a.slice().sort().join('\u0001')===b.slice().sort().join('\u0001');
const ids=process.env.LESSONS?process.env.LESSONS.split(','):null;
let broken=0, dropped=0, mism=0, gen=0, lessons=0, bad=[], drop=[], longDrop=[];
const list=[];
for(let g=1;g<=6;g++)for(let u=1;u<=12;u++)list.push(`g${g}u${u}l1`);
for(const id of (ids||list)){
  const g=Number(id[1]);
  const r=await fetch(`${BASE}/api/${DEMO}/lesson?id=${id}&practice=1&map=${g}`);
  if(!r.ok){bad.push(`${id} HTTP ${r.status}`);continue}
  const j=await r.json();
  lessons++;
  for(const t of (j.tasks||[])){
    if(t.type!=='order'&&t.type!=='word-order')continue;
    if(!same(tok(t.answer||''),tok((t.words||[]).join(' ')))){broken++;bad.push(`${id}/${t.id}`)}
  }
  const ids2=(j.droppedCardsDetail||[]).map(d=>`${d.reason}:${d.id}`);
  const mm=ids2.filter(x=>String(x).startsWith('mismatch:'));
  const lg=ids2.filter(x=>String(x).startsWith('long:')).length;
  const gn=ids2.length-mm.length-lg;
  dropped+=lg; mism+=mm.length;
  if(mm.length)drop.push(`${id}: ${mm.join(',')}`);
  if(lg)longDrop.push(`${id}:${lg}`);
  gen+=gn;
}
console.log(`lessons ${lessons}  broken ${broken}  hidden-too-long ${dropped}  hidden-unbuildable ${mism}  generator-skipped ${gen}`);
if(bad.length)console.log('BROKEN '+bad.join(' '));
if(drop.length)console.log('UNBUILDABLE '+drop.join(' '));
if(longDrop.length)console.log('TOOLONG '+longDrop.join(' '));
