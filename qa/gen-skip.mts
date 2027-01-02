// Sentences the card generator drops before they ever reach the counter: a sentence longer than
// fourteen chips gets no word-order card at all, so cleanOrder never sees it. Counted and listed.
import { teachingTasks } from '../src/lib/englishAdventure/teaching.server.ts';
const EDGE=/^[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026\u2018\u2019\u201C\u201D\u2013\u2014\u2015-]+|[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026\u2018\u2019\u201C\u201D\u2013\u2014\u2015-]+$/g;
const tok=(t:string)=>String(t).trim().split(/\s+/).map(w=>w.replace(EDGE,'')).filter(Boolean);
let total=0;
for(let g=1;g<=6;g++)for(let u=1;u<=12;u++){
  const id=`g${g}u${u}l1`;
  let groups:any[][];
  try{ groups=teachingTasks(id); }catch(e){ continue }
  for(const cards of groups){
    const base=cards[0]||{};
    if(base.kind!=='sentence')continue;
    const hasOrder=cards.some((c:any)=>c.type==='word-order');
    if(!hasOrder){
      const n=tok(base.text||'').length;
      total++;
      console.log(`${id}\t${n}\t${String(base.text||'').slice(0,140)}`);
    }
  }
}
console.error('GEN-SKIPPED '+total);
