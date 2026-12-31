import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const out=[];
for(const [w,h,tag] of [[1280,720,'1280x720'],[390,844,'390x844']]){
 for(const motion of ['reduce','no-preference']){
  const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:motion,deviceScaleFactor:1});
  const pg=await ctx.newPage();
  await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
  await pg.waitForSelector('.c4',{timeout:120000}); await pg.waitForTimeout(1800);
  await pg.evaluate(()=>document.querySelector('#tw-snd')?.click());
  await pg.waitForSelector('[data-card="write"]',{timeout:20000}).catch(()=>{});
  await pg.waitForTimeout(1200);
  const d=await pg.evaluate(()=>{
    const R=el=>{if(!el)return null;const r=el.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]};
    const cards=[...document.querySelectorAll('.c4-row>.c4')].map(c=>({cls:c.className,disp:getComputedStyle(c).display,rect:R(c)}));
    const chk=document.querySelector('#tw-check'), cr=R(chk);
    return {cards,check:cr,checkInView:cr?(cr[1]>=0&&cr[1]+cr[3]<=innerHeight):null,
      scrollH:document.documentElement.scrollHeight,innerH:innerHeight,
      canScroll:document.documentElement.scrollHeight>innerHeight+1,
      field:R(document.querySelector('#c4-field'))};
  });
  await pg.screenshot({path:`/downloads/pc-${tag}-${motion}-write.png`});
  // the choice card: what options does the child actually see?
  let opts=null, optsCard=null;
  if(motion==='reduce'){
    await pg.evaluate(()=>{const i=document.querySelector('#tw-in');const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;s.call(i,'Hello!');i.dispatchEvent(new Event('input',{bubbles:true}))});
    await pg.evaluate(()=>document.querySelector('#tw-check')?.click());
    await pg.waitForSelector('[data-card="choose"]',{timeout:20000}).catch(()=>{});
    await pg.waitForTimeout(900);
    const o=await pg.evaluate(()=>({opts:[...document.querySelectorAll('.c4-opt')].map(b=>(b.textContent||'').trim()),cls:document.querySelector('[data-card="choose"]')?.className}));
    opts=o.opts; optsCard=o.cls;
    await pg.screenshot({path:`/downloads/pc-${tag}-choose.png`});
  }
  out.push({tag,motion,...d,opts,optsCard});
  await ctx.close();
 }
}
await br.close();
const html=await (await fetch(PLAY)).text();
console.log(JSON.stringify({out,markers:{closingFix:html.includes("String(l.name).replace"),orderFix:/cardText=.order.\\?..:/.test(html)||html.includes("twKind==='order'?'':"),oldClosing:html.includes("كمّلت تدريب ${l.name}. تقدر"),oldOptions:html.includes("x&&x!==text);"),putWords:html.includes('Put the words in order.')}}));
