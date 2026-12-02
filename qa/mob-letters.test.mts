import {chromium,devices} from 'playwright';import {makeFake,serveArt} from './react-fake.mts';
const f=makeFake();const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
await ctx.addInitScript(`window.__heard=null;
 class R{constructor(){this.lang='';}
  start(){const h=window.__heard;if(h===null){setTimeout(()=>this.onerror&&this.onerror({error:'service-not-allowed'}),50);return}
   setTimeout(()=>{this.onstart&&this.onstart();setTimeout(()=>{const alt=[{transcript:h,confidence:.9}];alt.isFinal=true;this.onresult&&this.onresult({resultIndex:0,results:[alt]});},100)},50)}
  abort(){}stop(){}}
 window.SpeechRecognition=R;window.webkitSpeechRecognition=R;`);
const pg=await ctx.newPage();await pg.route('**/api/english-adventure/attempt',f.handle);await serveArt(pg);
pg.on('pageerror',e=>console.log('PAGEERR',e.message));
let pass=0,fail=0;const ok=(c:boolean,m:string)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++};
const last=()=>f.log[f.log.length-1];
const open=async()=>{await pg.goto('http://localhost:3114/qa-flow?flow=letters');await pg.waitForSelector('button',{timeout:20000});await pg.waitForTimeout(2000);await pg.getByText('لاحقاً').click({timeout:6000}).catch(()=>{});await pg.waitForTimeout(600)};
const tapBtn=async(t:string)=>{await pg.locator('button',{hasText:new RegExp('^\\s*'+t+'\\s*$','i')}).first().tap();await pg.waitForTimeout(1600)};
const tapWord=async(w:string)=>{for(const ch of w){const l=pg.locator('button:not([disabled])',{hasText:new RegExp('^\\s*'+ch+'\\s*$','i')});await l.last().tap();await pg.waitForTimeout(450)}await pg.waitForTimeout(1800)};
const texts=()=>pg.evaluate(()=>[...document.querySelectorAll('button,input')].filter(e=>(e as HTMLElement).offsetParent).map(e=>((e as any).placeholder||e.textContent||'').trim().slice(0,14)).join(' | '));
const speechSkip=async()=>{await pg.locator('input[type=checkbox]').check({timeout:4000}).catch(()=>{});await pg.getByText('ابدأ المايك').tap().catch(()=>{});await pg.waitForTimeout(1000);await pg.getByRole('button',{name:/تخطّ|تخطي/}).first().tap();await pg.waitForTimeout(1500)};
await open();
// wrong letter tap: choose any option that is not A
const opts=await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>(e as HTMLElement).offsetParent&&/^\s*[A-Z]\s*$/.test(e.textContent||'')).map(e=>e.textContent!.trim()));
const bad=opts.find(o=>o!=='A')!;await tapBtn(bad);
const n0=f.log.length;ok(f.log.filter(x=>x.answer).length===0,'mobile: wrong letter tap is local (original UX), no server write, no advance');
await tapBtn('A');ok(last().correct===true&&last().advanced===true,'mobile: correct letter tap advances on server reply');
await tapWord('apple');ok(last().answer==='en-alpha:A:word'&&last().correct===true,'mobile: word tiles graded by server');
console.log(await texts());await pg.screenshot({path:'/tmp/mob-after-word.png'});
await speechSkip();
ok(last().answer==='en-alpha:A:speech'&&last().outcome==='technical-skip'&&last().advanced===true,'mobile: speech skip -> technical-skip, advances');
// resume after reload: stage must be B:letter (cannot skip ahead)
await open();
const o2=await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>(e as HTMLElement).offsetParent&&/^\s*[A-Z]\s*$/.test(e.textContent||'')).map(e=>e.textContent!.trim()));
await tapBtn(o2.find(o=>o!=='B')!);ok(f.log.filter(x=>x.answer==='en-alpha:B:letter').length===0,'mobile: after reload wrong tap on B stage does nothing server-side');
await tapBtn('B');ok(last().answer==='en-alpha:B:letter'&&last().correct===true&&last().advanced===true,'mobile: reload resumes at server cursor B:letter (A not replayed), correct B advances');
await pg.screenshot({path:'/tmp/mob-resume.png'});
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
