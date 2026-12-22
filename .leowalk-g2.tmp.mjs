import {chromium} from 'playwright';
import fs from 'node:fs';
const LESSON=JSON.parse(fs.readFileSync('/tmp/l2.json','utf8'));
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const ctx=await b.newContext({viewport:{width:390,height:844}});
const p=await ctx.addCookies([{name:"pixa-qa",value:"localdevtoken",domain:"localhost",path:"/"}]);await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
await p.goto('http://localhost:3144/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'load'});
await p.waitForSelector('.u-pin',{timeout:30000});
await p.waitForTimeout(3500);
await p.evaluate(()=>{
  window.__leo=[];
  const d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'src');
  Object.defineProperty(HTMLMediaElement.prototype,'src',{set(v){try{if(window.__leo&&String(v).indexOf('data:')!==0)window.__leo.push({t:Date.now(),src:String(v)})}catch(e){} return d.set.call(this,v)},get(){return d.get.call(this)},configurable:true});
  document.querySelectorAll('.u-pin')[0].click();
});
await p.waitForTimeout(3000);
for(let i=0;i<20;i++){const has=await p.evaluate(()=>document.body.innerText.includes('يلا نبدأ')).catch(()=>false);
  if(has){await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].find(x=>/يلا نبدأ/.test(x.textContent||''));if(bt)bt.click()});break}
  await p.waitForTimeout(800)}
await p.waitForTimeout(2500);
const fr=()=>p.frames().find(f=>/\/play/.test(f.url()))||p.frames().find(f=>f!==p.mainFrame());
{let ok=false;for(let i=0;i<50;i++){if(fr()){ok=true;break}await p.waitForTimeout(400)}if(!ok)console.log('NO FRAME',p.frames().map(f=>f.url()))}
const ev=(fn,a)=>fr().evaluate(fn,a).catch(()=>null);
const cnt=async()=>p.evaluate(()=>{const el=document.querySelector('nav span[dir="ltr"]');const t=el?el.textContent:'';const m=t.match(/(\d+)\s*\/\s*(\d+)/);return m?+m[1]:0}).catch(()=>0);
const waitAdv=async(ms,cur)=>{const t0=Date.now();while(Date.now()-t0<ms){const c=await cnt();if(c>cur||c===0)return true;await p.waitForTimeout(120)}return false};
for(let stage=1;stage<=40;stage++){
  await p.waitForTimeout(400);
  const cur=await cnt();
  const info=await ev(()=>{const g=s=>{const e=document.querySelector(s);return e?e.textContent.trim():''};
    return {next:!!document.querySelector('#tw-next'),inp:!!document.querySelector('#tw-in'),say:!!document.querySelector('.tw-say'),opts:[...document.querySelectorAll('.tw-opt')].map(o=>o.textContent.trim()),bank:[...document.querySelectorAll('[data-w]')].map(o=>o.textContent.trim()),badge:g('.tw-badge')}})||{};
  const task=LESSON.tasks[stage-1]||{};
  const kind=info.say?'say':info.inp?'write':(info.opts&&info.opts.length)?'choose':(info.bank&&info.bank.length)?'order':info.next?'teach':'end';
  if(kind==='end')break;
  // let Leo finish the whole card line before the child answers
  {const startN=await p.evaluate(()=>window.__leo.length).catch(()=>0);
   let last=startN,quiet=Date.now(),seen=false;
   for(let i=0;i<70;i++){
     const n=await p.evaluate(()=>window.__leo.length).catch(()=>0);
     if(n>startN)seen=true;
     if(n!==last){last=n;quiet=Date.now()}
     if(seen&&Date.now()-quiet>1000)break;
     await p.waitForTimeout(120);
   }}
  let ok=false;
  if(kind==='teach'){for(let r=0;r<6&&!ok;r++){await ev(()=>document.querySelector('#tw-next')?.click());ok=await waitAdv(1400,cur)}}
  else if(kind==='write'){for(let r=0;r<6&&!ok;r++){await ev(()=>{const i=document.querySelector('#tw-in');if(i&&!i.value){i.value=String(document.querySelector('.wc-word')?.textContent||'').trim();i.dispatchEvent(new Event('input',{bubbles:true}))}});await p.waitForTimeout(150);await ev(()=>document.querySelector('#tw-check')?.click());ok=await waitAdv(1400,cur)}}
  else if(kind==='say'){for(let r=0;r<5&&!ok;r++){await ev(()=>document.querySelector('#tw-mic')?.click());await p.waitForTimeout(400);await ev(()=>{const s=[...document.querySelectorAll('button')].find(x=>/تخط/.test(x.textContent||''));if(s)s.click()});ok=await waitAdv(1400,cur)}}
  else if(kind==='choose'){const want=String(task.answer||'').trim().toLowerCase();
    for(let r=0;r<5&&!ok;r++){const hit=await ev(w=>{const o=[...document.querySelectorAll('.tw-opt')].find(x=>x.textContent.trim().toLowerCase()===w);if(o){o.click();return true}return false},want);
      if(!hit)await ev(()=>document.querySelectorAll('.tw-opt')[0]?.click());
      await p.waitForTimeout(200);await ev(()=>document.querySelector('#tw-check')?.click());ok=await waitAdv(1400,cur)}}
  else if(kind==='order'){const target=String(task.answer||'').replace(/[.!?]+$/,'').trim().split(/\s+/).map(w=>w.replace(/[.,!?؛]+$/,'').toLowerCase());
    for(let r=0;r<6&&!ok;r++){
      await ev(()=>{for(let c=0;c<8;c++){const x=document.querySelector('[data-rm]');if(!x)break;x.click()}});await p.waitForTimeout(200);
      for(const w of target){for(let t=0;t<4;t++){const done=await ev(w=>{const bt=[...document.querySelectorAll('[data-w]')].filter(x=>!x.disabled&&x.textContent.trim().replace(/[.,!?؛]+$/,'').toLowerCase()===w);if(!bt.length)return false;bt[0].click();return true},w);await p.waitForTimeout(200);if(done)break}}
      await p.waitForTimeout(250);
      const ready=await ev(()=>{const x=document.querySelector('#tw-ord');return !!(x&&!x.disabled)});
      if(ready)await ev(()=>document.querySelector('#tw-ord').click());
      ok=await waitAdv(1800,cur);}
  }
  const dump=await p.evaluate(()=>({teach:window.__pixaTeach||[],leo:window.__leo||[]})).catch(()=>({teach:[],leo:[]}));
  fs.writeFileSync('/tmp/leowalk.json',JSON.stringify({...dump,errs,stageReached:stage},null,1));
  if(!ok){console.log('STUCK',stage);break}
}
const d=JSON.parse(fs.readFileSync('/tmp/leowalk.json','utf8'));
const T=d.teach||[], L=d.leo||[];
console.log('teach entries',T.length,'leo srcs',L.length);
T.forEach((e,i)=>{
  const from=e.t||0, to=(T[i+1]&&T[i+1].t)||from+60000;
  const heard=L.filter(x=>x.t>=from&&x.t<to).map(x=>x.src.replace('http://localhost:3144','').split('/').pop());
  console.log(String(i+1).padStart(2),'|',(e.stage||'').padEnd(12),'| plan:',(e.plan||[]).join(' > '),'| heard:',heard.join(' > '));
});
console.log('errors',errs.slice(0,3));
await b.close();
