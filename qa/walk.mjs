import {chromium} from 'playwright';
import {readFileSync,writeFileSync} from 'fs';
const plan=JSON.parse(readFileSync('qa/walk-plan.json','utf8'));
const code=process.env.LANG, lessonId=process.env.LESSON, tag=process.env.TAG||'desktop';
const L=plan[code].lessons.find(l=>l.id===lessonId);
if(!L)throw Error('unknown lesson '+lessonId);
const base='https://pixa-world.vercel.app';
const vp = tag==='phone'?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900}};
const log=[]; const api=[]; let attemptResponses=0; const prof={snap:0,snaps:0,wait:0,waits:0,timeouts:0,timeoutMs:0};
const t0=Date.now();
const say=(...a)=>{const line=a.join(' ');log.push(line);console.log(((Date.now()-t0)/1000).toFixed(1)+'s '+line)};
const br=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
const ctx=await br.newContext(vp);
await ctx.addInitScript(([c,id])=>{try{localStorage.setItem('pixa-hero-'+c,JSON.stringify({hero:'boy',name:'تست',age:'8-9'}));localStorage.setItem('pixa-active-lesson-'+c,id)}catch{}}, [code,lessonId]);
const pg=await ctx.newPage();{const _wt=pg.waitForTimeout.bind(pg);pg.waitForTimeout=async(ms)=>{prof.timeoutMs+=ms;prof.timeouts++;return _wt(ms)}};pg.setDefaultTimeout(12000);
pg.on('response',r=>{const u=r.url();if(u.includes('/api/adventure/attempt')){const st=r.status();attemptResponses++;api.push({u:'POST attempt',s:st,t:Date.now()});r.text().then(t=>{api.push({u:st>=400?'BODY':'OKBODY',s:st,b:t.slice(0,400)});try{const j=JSON.parse(t);if(j&&typeof j.stage==='string')globalThis.__stage=j.stage}catch{}}).catch(()=>{});};
 if(u.includes('/api/adventure/')||u.includes('/api/language-adventure/'))api.push({u:u.replace(base,''),s:r.status()})});
pg.on('request',r=>{if(r.method()==='POST'&&r.url().includes('/api/adventure/attempt')){let b='';try{b=(r.postData()||'').slice(0,160)}catch{};api.push({u:'REQ attempt',b,t:Date.now()})}});
pg.on('pageerror',e=>say('PAGEERROR '+String(e.message).slice(0,160)));
// login
await pg.goto(base+'/login',{waitUntil:'domcontentloaded',timeout:60000});await pg.waitForTimeout(1200);
await pg.locator('input[type=email]').fill(process.env.QA_EMAIL);
await pg.locator('input[type=password]').fill(process.env.QA_PASSWORD);
await pg.getByRole('button',{name:/تسجيل دخول/}).first().click();await pg.waitForTimeout(4000);
await pg.goto(base+plan[code].route,{waitUntil:'domcontentloaded',timeout:60000});
const _snap=()=>pg.evaluate(()=>{
 const q=s=>document.querySelector(s), t=s=>(q(s)?.textContent||'').trim();
 const vis=e=>!!e&&e.offsetParent!==null;
 const btns=[...document.querySelectorAll('button')].filter(vis).map(b=>({t:(b.textContent||'').trim().slice(0,40),a:b.getAttribute('aria-label'),d:b.disabled}));
 const inp=[...document.querySelectorAll('input[type=text]')].filter(vis).length;
 return {url:location.pathname+location.search,
  gate:!!q('.gate'),mapView:!!q('.lesson-path'),
  alpha:q('[data-alphabet-stage]')?q('[data-alphabet-stage]').getAttribute('data-alphabet-stage'):'',
  alphaFin:!!q('.alphabet-finished'),
  word:q('.word-practice')?q('.word-practice').getAttribute('data-word-stage'):'',
  sentence:!!q('.sentence-practice'),
  activity:t('.activity-count'),
  finished:!!q('.finished'),finH1:t('.finished h1'),finP:[...document.querySelectorAll('.finished p')].map(p=>p.textContent.trim()).join(' | '),
  prompt:t('.task-prompt'),h1:t('.activity h1'),
  ghost:(q('[data-ghost-guide]')?.textContent||'').trim(),
  letterPair:(q('.letter-pair')?.textContent||'').trim(),
  status:t('[role=status]'),alert:t('[role=alert]'),notice:t('.identity-notice'),
  inputs:inp,btns:btns.slice(0,14),
  numListen:!!q('[data-typed-answer="listen"]'),
  numSpeech:!!q('[data-number-stage="speech"]'),
  numSlots:[...document.querySelectorAll('.border-dashed')].map(e=>(e.textContent||'').trim()).join(''),
  numPlaced:[...document.querySelectorAll('.border-dashed')].filter(e=>{const sp=e.querySelector('span');return !!sp&&/drop-shadow-md/.test(sp.className)}).length,
  wheel:((document.body.innerText||'').match(/ابحث عن الرقم:\s*\S+\s*\((\d+)\)/)||[])[1]||'',
  numNext:/المجموعة التالية/.test(document.body.innerText||''),
  numFinal:/كمّل كلمات الأعداد والألعاب/.test(document.body.innerText||''),
  curMap:Number((document.querySelector('.current-map-number')?.textContent||'').replace(/\D/g,''))||0};
});
const snap=async()=>{const t=Date.now();const r=await _snap();prof.snap+=Date.now()-t;prof.snaps++;return r};
const waitChange=async(before,ms=6000)=>{const _t=Date.now();prof.waits++;try{return await _waitChange(before,ms)}finally{prof.wait+=Date.now()-_t}};
const _waitChange=async(before,ms=6000)=>{const end=Date.now()+ms;let s;while(Date.now()<end){await pg.waitForTimeout(70);s=await snap();
 if(s.finished)return s;
 if(s.activity&&s.activity!==before.activity)return s;
 if(s.word&&s.word!==before.word)return s;
 if(s.alpha&&s.alpha!==before.alpha)return s;
 if(!!s.sentence!==!!before.sentence)return s;
 if(!s.gate&&before.gate)return s;
 if(s.status&&/صحيح|أحسنت|جرّب تاني/.test(s.status)&&s.status!==before.status)return s;
}return s};
const liveTask=async()=>pg.evaluate(()=>{
 const els=[...document.querySelectorAll('.activity *')];
 for(const e of els){const k=Object.keys(e).find(x=>x.startsWith('__reactFiber'));if(!k)continue;let f=e[k],d=0;
  while(f&&d++<90){const p=f.memoizedProps;
   if(p&&typeof p==='object'){const t=p.task||p.currentTask||p.activity;
    if(t&&typeof t==='object'&&t.answer!==undefined)return {type:t.type,answer:t.answer,options:t.options,words:t.words}}
   f=f.return}}
 return null});
const awaitSettle=async(ms=1500)=>{const start=attemptResponses;const end=Date.now()+ms;while(Date.now()<end&&attemptResponses===start){await pg.waitForTimeout(120)}await pg.waitForTimeout(250)};
const nextActivity=async()=>{const b=pg.locator('button[aria-label="النشاط التالي"]').first();if(await b.count()&&!(await b.isDisabled().catch(()=>true))){await b.click().catch(()=>{});await pg.waitForTimeout(500);return true}return false};
const clickText=async(re)=>{const b=pg.locator('button').filter({hasText:re}).first();if(await b.count()){await b.click({timeout:5000}).catch(()=>{});return true}return false};
if(process.env.FORCE409==='1'){
  let forced409=0;
  await pg.route('**/api/adventure/attempt',(r)=>{const b=r.request().postData()||'';
    if(b.includes('"action":"answer"')){forced409++;return r.fulfill({status:409,contentType:'application/json',body:JSON.stringify({error:'out_of_sequence'})})}
    return r.continue()});
  globalThis.__forced=()=>forced409;
}
let steps=0,verdict=null,fail='';let crashed=null;const subCount={};
let s=await snap();
while(steps++<1500){try{
 if(Date.now()-t0>Number(process.env.DEADLINE||85000)){fail='internal deadline';break}
 if(s.finished){verdict='finished';break}
 if(process.env.FORCE409==='1'&&globalThis.__forced&&globalThis.__forced()>0){
  const txt=await pg.locator('body').innerText().catch(()=>'');
  const control=/إعادة الاتصال واسترجاع المرحلة/.test(txt);
  const oldBanner=/المرحلة اتزامنت مع السيرفر/.test(txt);
  verdict=control?'f1-control-present':oldBanner?'f1-old-banner-no-control':'f1-no-control';
  fail='forced409='+globalThis.__forced()+' control='+control+' oldBanner='+oldBanner;
  break}
 say('S'+steps+' '+JSON.stringify({url:s.url,a:s.alpha,w:s.word,sen:s.sentence,act:s.activity,pin:s.mapView,g:s.gate,lp:(s.letterPair||'').slice(0,14),st:(s.status||'').slice(0,26),b:s.btns.slice(0,7).map(x=>(x.t||('['+x.a+']')).slice(0,18))}))
 if(s.alert){
  if(/اتزامنت/.test(s.alert)){globalThis.__sync=(globalThis.__sync||0)+1;
   if(globalThis.__sync>6){try{writeFileSync('/tmp/dom-'+code+'.html',await pg.content())}catch{};fail='alert repeat: '+s.alert;break}
   await pg.waitForTimeout(1600);s=await snap();continue}
  fail='alert: '+s.alert;break}
 if(/المايك|المايك/.test(s.status||'')){
  const skip=pg.locator('button').filter({hasText:/تخطّي/}).first();
  if(await skip.count()&&!(await skip.isDisabled().catch(()=>true))){await skip.click().catch(()=>{});await pg.waitForTimeout(900);s=await snap();continue}
  const mic=pg.locator('button[aria-label*="ابدأ المايك"],button[aria-label*="المايك"]').first();
  if(await mic.count()){await mic.click().catch(()=>{});await pg.waitForTimeout(1400);await mic.click().catch(()=>{});await pg.waitForTimeout(700)}
  const go=pg.locator('button').filter({hasText:/كمّل/}).first();
  if(await go.count()&&!(await go.isDisabled().catch(()=>true)))await go.click().catch(()=>{});
  await pg.waitForTimeout(600);s=await snap();continue
 }
 if(!s.activity&&!s.alpha&&!s.numListen&&!s.numSlots&&!s.wheel&&!s.numSpeech&&s.inputs>0&&(s.ghost||true)){
  const inp3=pg.locator('input[type=text]').first();
  const shown=await pg.evaluate(()=>{const h=document.querySelector('.word-presentation h2');const t=(h?.textContent||'').trim();return t});
  const cands=[shown,s.ghost].filter((v,i,a)=>v&&a.indexOf(v)===i);
  if(!cands.length){const k='emptyinput';subCount[k]=(subCount[k]||0)+1;
   if(subCount[k]>10){try{writeFileSync('/tmp/dom-'+code+'.html',await pg.content())}catch{};fail='unhandled text-input stage';break}
   await pg.waitForTimeout(700);s=await snap();continue}
  for(const cand of cands){
   await inp3.fill('').catch(()=>{});
   await inp3.click({timeout:3000}).catch(()=>{});
   await inp3.pressSequentially(cand,{delay:50}).catch(()=>{});
   await pg.waitForTimeout(900);
   const a3=await snap();s=a3;
   if(!(a3.status&&/جرّب تاني/.test(a3.status)))break
  }
  continue
 }
 if(s.gate){await clickText(/البطل المستكشف/);await pg.waitForTimeout(300);const sb=pg.locator('button[type=submit]');if(await sb.count())await sb.click().catch(()=>{});await pg.waitForTimeout(1500);s=await snap();continue}
 if(s.numFinal){await clickText(/كمّل كلمات الأعداد والألعاب/);await pg.waitForTimeout(2500);s=await snap();continue}
 if(s.numNext){await clickText(/المجموعة التالية/);await pg.waitForTimeout(1200);s=await snap();continue}
 if(s.wheel){
  const n=s.wheel;
  const ok=await pg.evaluate(n=>{const b=[...document.querySelectorAll('button')].find(b=>{const i=b.querySelector('img');return (i&&i.getAttribute('alt')==='Number '+n)||(b.textContent||'').trim()===String(n)});if(b){b.click();return true}return false},n);
  if(!ok){fail='wheel: no cabin for '+n;break}
  await pg.waitForTimeout(1000);s=await snap();continue}
 if(s.numSlots){
  const want=s.numSlots.replace(/\s+/g,'');const ch=want[s.numPlaced];
  if(!ch){await pg.waitForTimeout(600);s=await snap();continue}
  const key='numwrite|'+ch+'|'+s.numPlaced;subCount[key]=(subCount[key]||0)+1;
  if(subCount[key]>4){try{writeFileSync('/tmp/dom-'+code+'.html',await pg.content())}catch{};fail='number write: tile for '+ch+' did not take (placed '+s.numPlaced+')';break}
  const ok=await pg.evaluate(ch=>{const b=[...document.querySelectorAll('button')].find(b=>{const t=(b.textContent||'').trim();return t===ch||t.startsWith(ch)});if(b){b.click();return true}return false},ch);
  if(!ok){fail='number write: no tile for '+ch;break}
  await pg.waitForTimeout(900);s=await snap();continue}
 if(s.numListen){
  const m=(globalThis.__stage||'').match(/^number:(\d+):listen/);
  if(!m){const k='listenwait';subCount[k]=(subCount[k]||0)+1;if(subCount[k]>8){fail='number listen: stage unknown ('+globalThis.__stage+')';break}
   await pg.waitForTimeout(500);s=await snap();continue}
  subCount.listenwait=0;
  const inp=pg.locator('[data-typed-answer=\"listen\"] input').first();
  await inp.fill('').catch(()=>{});
  await inp.click({timeout:4000}).catch(()=>{});
  await inp.pressSequentially(m[1],{delay:70}).catch(()=>{});
  await pg.waitForTimeout(1400);s=await snap();continue}
 if(s.numSpeech){
  const skip=pg.locator('button[aria-label="تخطّي التدريب بدون نقاط"]').first();
  if(await skip.count()&&!(await skip.isDisabled().catch(()=>true))){await skip.click().catch(()=>{});await pg.waitForTimeout(800)}
  const go=pg.locator('[data-number-stage="speech"] button.primary').first();
  if(await go.count()&&!(await go.isDisabled().catch(()=>true))){await go.click().catch(()=>{});await pg.waitForTimeout(1300)}
  else await pg.waitForTimeout(900);
  s=await snap();continue}
 if(s.url.startsWith('/plans')){fail='redirected to /plans (locked)';break}
 if(s.mapView){
  if(s.curMap&&s.curMap<L.map){const nxm=pg.locator('button[aria-label="الخريطة التالية"]').first();
   if(await nxm.count()&&!(await nxm.isDisabled().catch(()=>true))){await nxm.click().catch(()=>{});await pg.waitForTimeout(900);s=await snap();continue}
   fail='cannot reach map '+L.map+' (on map '+s.curMap+')';break}
  const pins=pg.locator('.lesson-path button');
  const n=await pins.count();
  if(n===0){await pg.waitForTimeout(1200);s=await snap();continue}
  if(n<L.lesson){fail='only '+n+' pins on map';break}
  const pin=pins.nth(L.lesson-1);
  let locked=null;try{locked=await pin.getAttribute('data-locked',{timeout:5000})}catch{await pg.waitForTimeout(800);s=await snap();continue}
  if(locked==='1'){fail='lesson pin locked';break}
  await pin.click();await pg.waitForTimeout(1800);s=await snap();continue
 }
 if(s.alpha){
  const stage=s.alpha;
  const inp=pg.locator('input[type=text]').first();
  if(await inp.count()&&s.inputs>0){
   const pair=(s.letterPair||'').replace(/\s+/g,'');
   const first=(pair.match(/[a-zA-ZğışçöüĞİŞÇÖÜ]/)||[''])[0];
   const cands=[s.ghost||'',first?first.toUpperCase():'',first?first.toLowerCase():''].filter((v,i,a)=>v&&a.indexOf(v)===i);
   let ok=false;
   for(const cand of cands){
    const k=stage+'|'+cand;subCount[k]=(subCount[k]||0)+1;if(subCount[k]>2)continue;
    await inp.fill('').catch(()=>{});
    await inp.click({timeout:3000}).catch(()=>{});
    await inp.pressSequentially(cand,{delay:50}).catch(()=>{});
    await pg.waitForTimeout(500);
    const chk=pg.locator('.primary:not([disabled])').first();
    if(await chk.count())await chk.click().catch(()=>{});
    await pg.waitForTimeout(900);const a2=await snap();
    if(a2.alpha!==stage||(a2.status&&!/جرّب تاني/.test(a2.status))){s=a2;ok=true;break}
    s=a2
   }
   if(ok)continue;
   await pg.waitForTimeout(800);s=await snap();continue
  }
  const lc=pg.locator('.letter-choices button');
  if(await lc.count()){
   const target=(s.letterPair||'').replace(/\s+/g,'').charAt(0).toLowerCase();
   let done=false;
   for(let i=0;i<await lc.count();i++){const b=lc.nth(i);const txt=((await b.textContent())||'').trim().toLowerCase();if(txt===target){await b.click().catch(()=>{});done=true;break}}
   if(!done)await lc.first().click().catch(()=>{});
   await pg.waitForTimeout(900);s=await snap();continue
  }
  const tiles=pg.locator('.alpha-tiles button');
  if(await tiles.count()){
   const word=s.ghost||'';
   let tapped=0;
   for(const ch of Array.from(word)){for(let i=0;i<await tiles.count();i++){const b=tiles.nth(i);const txt=((await b.textContent())||'').trim();if(txt===ch&&!(await b.isDisabled().catch(()=>true))){await b.click().catch(()=>{});tapped++;await pg.waitForTimeout(120);break}}}
   const sub=pg.locator('.primary:not([disabled])').first();
   if(await sub.count())await sub.click().catch(()=>{});
   await pg.waitForTimeout(900);s=await snap();continue
  }
  if(stage==='speech'){
   const skip=pg.locator('button[aria-label="تخطّي التدريب بدون نقاط"]');
   if(await skip.count()){await skip.click().catch(()=>{});await pg.waitForTimeout(800)}
   const go=pg.locator('.primary:not([disabled])').first();
   if(await go.count())await go.click().catch(()=>{});
   await pg.waitForTimeout(800);s=await snap();continue
  }
  if(stage==='test'){
   const hot=pg.locator('.alphabet-search button, .alphabet-search [role=button]');
   const n=await hot.count().catch(()=>0);let moved=false;
   for(let i=0;i<n;i++){
    const b=hot.nth(i);
    const lab=await b.getAttribute('aria-label',{timeout:2500}).catch(()=>null);
    if(!lab)continue;
    const cls=await b.getAttribute('class',{timeout:2500}).catch(()=>'')||'';
    if(cls.includes('found'))continue;
    await b.click({timeout:4000}).catch(()=>{});
    await pg.waitForTimeout(260);
    const prim=pg.locator('.primary:not([disabled])').first();
    if(await prim.count()){await prim.click().catch(()=>{});await pg.waitForTimeout(700)}
    const a4=await snap();
    if(a4.alpha!==stage||a4.alpha===stage&&a4.status.includes('أحسنت')){s=a4;moved=true;break}
   }
   if(!moved){const nx=pg.locator('button[aria-label="المرحلة التالية"]:not([disabled])').first();if(await nx.count())await nx.click().catch(()=>{});await pg.waitForTimeout(700);s=await snap();}
   continue
  }
  const prim=pg.locator('.primary:not([disabled])').first();
  if(await prim.count()){await prim.click().catch(()=>{});await pg.waitForTimeout(900);s=await snap();continue}
  await pg.waitForTimeout(600);s=await snap();continue
 }
 if(s.word){
  if(s.word==='write'||s.word==='use'){
   const inp=pg.locator('input[type=text]').first();
   if(await inp.count()){
    const word=s.ghost||(L.items[0]&&L.items[0].text)||'';
    await inp.fill(word).catch(()=>{});await pg.waitForTimeout(900);
    const after=await snap();
    if(after.word!==s.word||after.sentence||after.activity){s=after;continue}
    // try explicit check button
    const chk=pg.locator('button').filter({hasText:/تحقق/}).first();
    if(await chk.count())await chk.click().catch(()=>{});
    await pg.waitForTimeout(700);s=await snap();continue
   }
   const opts=pg.locator('.answers button');
   if(await opts.count()){await opts.first().click().catch(()=>{});await pg.waitForTimeout(800);s=await snap();continue}
  }
  if(s.word==='speech'){
   const skip=pg.locator('button[aria-label="تخطّي التدريب بدون نقاط"]');
   if(await skip.count()){await skip.click().catch(()=>{});await pg.waitForTimeout(900)}
   const go=pg.locator('button').filter({hasText:/كمّل لتدريب الكلمة/}).first();
   if(await go.count()&&!(await go.isDisabled().catch(()=>true)))await go.click().catch(()=>{});
   await pg.waitForTimeout(800);s=await snap();continue
  }
  await pg.waitForTimeout(80);s=await snap();continue
 }
 if(s.sentence){
  const skip=pg.locator('button[aria-label="تخطّي التدريب بدون نقاط"]');
  if(await skip.count()){await skip.click().catch(()=>{});await pg.waitForTimeout(900)}
  const go=pg.locator('button').filter({hasText:/كمّل للتحدي الجامع/}).first();
  if(await go.count()&&!(await go.isDisabled().catch(()=>true))){await go.click().catch(()=>{});await pg.waitForTimeout(1000)}
  s=await snap();continue
 }
 if(s.activity){
  if(s.status&&/^(صحيح|أحسنت|تمام)/.test(s.status.trim())){await nextActivity();s=await snap();continue}
  const m=s.activity.match(/(\d+)\s*\/\s*(\d+)/);const idx=m?Number(m[1])-1:-1;const total=m?Number(m[2]):0;
  if(total&&idx>=total-1&&s.status&&/صحيح|أحسنت/.test(s.status)){
   const nx=pg.locator('button[aria-label="النشاط التالي"]').first();
   const nxDis=await nx.count()?await nx.isDisabled().catch(()=>true):true;
   if(nxDis){
    const key='end|'+s.activity;subCount[key]=(subCount[key]||0)+1;
    if(subCount[key]>3){try{writeFileSync('/tmp/dom-'+code+'.html',await pg.content())}catch{};fail='drill finished at '+s.activity+' with no forward control';break}
    const mapNext=pg.locator('button[aria-label="الخريطة التالية"]').first();
    if(await mapNext.count()&&!(await mapNext.isDisabled().catch(()=>true)))await mapNext.click().catch(()=>{});
    else await clickText(/عودة/);
    await pg.waitForTimeout(900);s=await snap();continue
   }
  }
  if(false){
   const key='end|'+s.activity;subCount[key]=(subCount[key]||0)+1;
   if(subCount[key]>4){try{writeFileSync('/tmp/dom-'+code+'.html',await pg.content())}catch{};fail='stuck after last task '+s.activity;break}
   await nextActivity();
   const stg=pg.locator('button[aria-label="المرحلة التالية"]').first();
   if(await stg.count()&&!(await stg.isDisabled().catch(()=>true)))await stg.click().catch(()=>{});
   const cont=pg.locator('button').filter({hasText:/كمّل|بدء|رجوع للكلمات/}).first();
   if(await cont.count()&&!(await cont.isDisabled().catch(()=>true)))await cont.click({force:true}).catch(()=>{});
   await pg.waitForTimeout(600);s=await snap();continue
  }
  const task=L.tasks[idx];
  if(!task){fail='task index out of plan at '+s.activity;break}
  const before=s;
  if((task.type==='letter'||task.type==='paint')){
   const inp2=pg.locator('.activity input[type=text]').first();
   if(await inp2.count()){
    const pair=(s.letterPair||'').replace(/\s+/g,'');
    const cands=[s.ghost||'',(pair.match(/[a-zA-ZğışçöüĞİŞÇÖÜàâçéèêëîïôûùüÿœæ]/)||[''])[0]].filter((v,i,a)=>v&&a.indexOf(v)===i);
    for(const cand of cands){
     await inp2.fill(cand).catch(()=>{});
     await pg.waitForTimeout(300);
     const chk=pg.locator('.primary:not([disabled])').first();
     if(await chk.count())await chk.click().catch(()=>{});
     await pg.waitForTimeout(800);const a2=await snap();
     s=a2;if(!(a2.status&&/جرّب تاني/.test(a2.status)))break
    }
    continue
   }
  }
  if(task.type==='order'){
   const bank=pg.locator('.word-bank button');
   const bn=await bank.count();const texts=[];
   for(let i=0;i<bn;i++)texts.push(((await bank.nth(i).textContent())||'').trim());
   let seq=[];for(const w of (task.words||[])){if(texts.includes(w))seq.push(w)}
   if(!seq.length){let rest=String(task.answer||'');let guard=0;
    while(rest.length&&guard++<60){const cand=texts.filter(t=>t&&rest.startsWith(t)).sort((a,b)=>b.length-a.length)[0];if(!cand)break;seq.push(cand);rest=rest.slice(cand.length)}}
   for(const w of seq){for(let i=0;i<bn;i++){const b=bank.nth(i);const txt=texts[i];if(txt===w&&!(await b.isDisabled().catch(()=>true))){await b.click().catch(()=>{});await pg.waitForTimeout(120);break}}}
   const sub=pg.locator('button').filter({hasText:/تحقق من الترتيب/}).first();
   if(await sub.count()&&!(await sub.isDisabled().catch(()=>true)))await sub.click().catch(()=>{});
  } else if(task.type==='count'){
   const plus=pg.locator('button[aria-label="أضف نجمة"]');
   const n=Number(task.answer)||0;for(let i=0;i<n;i++){await plus.click().catch(()=>{});await pg.waitForTimeout(80)}
   await pg.locator('button').filter({hasText:/تحقق من العدد/}).first().click().catch(()=>{});
  } else if(task.type==='position'){
   await pg.locator('button[aria-label="'+task.answer+'"]').first().click().catch(()=>{});
  } else if(task.type==='clock'){
   await pg.locator('button[aria-label="الساعة '+task.answer+'"]').first().click().catch(()=>{});
  } else if(task.type==='pack'||task.type==='sequence'){
   const opts=task.options.map(o=>Array.isArray(o)?o[0]:o);const chosen=[...opts].sort().join('|');
   const seq=(task.answer||'').split('|');
   for(const w of seq){const b=pg.locator('.answers button').filter({hasText:w}).first();if(await b.count()&&!(await b.isDisabled())){await b.click().catch(()=>{});await pg.waitForTimeout(120)}}
   await pg.locator('button').filter({hasText:/تحقق من الاختيار/}).first().click().catch(()=>{});
  } else if(task.type==='gallery'){
   await pg.locator('button[aria-label="'+task.answer+'"]').first().click().catch(()=>{});
  } else {
   // meaning/picture/review/letter/paint: click option whose text equals the plan answer,
   // else click options one by one until the stage actually advances (a real learner path)
   const opts=pg.locator('.answers button');
   const n=await opts.count();
   let clicked=false;
   for(let i=0;i<n;i++){const b=opts.nth(i);const txt=((await b.textContent())||'').trim();if(txt===String(task.answer).trim()&&!(await b.isDisabled())){await b.click().catch(()=>{});clicked=true;break}}
   if(!clicked){
    const base2=await snap();let advanced=false;
    for(let i=0;i<n;i++){const b=opts.nth(i);if(await b.isDisabled())continue;await b.click().catch(()=>{});const nx=await waitChange(base2,3500);
     if(!(nx.status&&/جرّب تاني/.test(nx.status))){s=nx;advanced=true;break}}
    if(!advanced){try{writeFileSync('/tmp/dom-'+code+'.html',await pg.content())}catch{};fail='no option advanced task '+idx+' type '+task.type;break}
    continue}

  }
  s=await waitChange(before,7000);
  if(s.status&&!/جرّب تاني/.test(s.status))await awaitSettle();
  if(s.activity===before.activity&&s.status&&!/جرّب تاني/.test(s.status)){await nextActivity();s=await snap()}
  if(s.status&&/جرّب تاني/.test(s.status)){
   const opts2=pg.locator('.answers button');const n2=await opts2.count();let adv=false;const b2=s;
   for(let i=0;i<n2;i++){const b=opts2.nth(i);if(await b.isDisabled())continue;await b.click().catch(()=>{});const nx=await waitChange(b2,3500);if(!(nx.status&&/جرّب تاني/.test(nx.status))){s=nx;adv=true;break}}
   if(!adv){fail='WRONG verdict on task '+idx+' ('+task.type+') plan answer='+task.answer;break}
  }
  continue
 }
 await pg.waitForTimeout(700);s=await snap();
}catch(e){crashed=String(e.message).slice(0,160);fail='crash: '+crashed;break}
}
let visited=null,finText=s.finH1+' | '+s.finP;
if(verdict==='finished'){
 const back=pg.locator('button').filter({hasText:/ارجع للخريطة/}).first();
 if(await back.count()){await back.click().catch(()=>{});await pg.waitForTimeout(2500);
  visited=await pg.evaluate(()=>{const pins=[...document.querySelectorAll('.lesson-path button')];return pins.map(p=>p.className)});
 }
}
const out={visited,code,lesson:lessonId,map:L.map,lessonNo:L.lesson,tag,verdict,fail,steps,seconds:Math.round((Date.now()-t0)/1000),finishedP:finText,api,log:log.slice(-40)};
await pg.screenshot({path:'/tmp/walk-'+code+'-'+lessonId+'-'+tag+'.png'}).catch(()=>{});
writeFileSync('/tmp/walk-'+code+'-'+lessonId+'-'+tag+'.json',JSON.stringify(out,null,1));
console.log('RESULT '+JSON.stringify({verdict,fail,steps,seconds:out.seconds,fin:out.finishedP.slice(0,160),api:api.slice(-6),prof:{snap:prof.snap,snaps:prof.snaps,wait:prof.wait,waits:prof.waits,timeouts:prof.timeouts,timeoutMs:prof.timeoutMs,steps,seconds:out.seconds}}));
await br.close();
