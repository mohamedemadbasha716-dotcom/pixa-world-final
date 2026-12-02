import {chromium} from 'playwright';import {makeFake,serveArt} from './react-fake.mts';
const f=makeFake();const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1100,height:800}});
let heardWord='';
await ctx.addInitScript(`window.__heard=null;
 class R{constructor(){this.lang='';}
  start(){const h=window.__heard;if(h===null){setTimeout(()=>this.onerror&&this.onerror({error:'service-not-allowed'}),50);return}
   setTimeout(()=>{this.onstart&&this.onstart();setTimeout(()=>{const alt=[{transcript:h,confidence:.9}];alt.isFinal=true;this.onresult&&this.onresult({resultIndex:0,results:[alt]});},100)},50)}
  abort(){}stop(){}}
 window.SpeechRecognition=R;window.webkitSpeechRecognition=R;`);
const pg=await ctx.newPage();await pg.route('**/api/english-adventure/attempt',f.handle);await serveArt(pg);
pg.on('pageerror',e=>console.log('PAGEERR',e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))console.log('CONSOLE',m.text().slice(0,300))});
let pass=0,fail=0;const ok=(c:boolean,m:string)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++};
const last=()=>f.log[f.log.length-1];
const open=async()=>{await pg.goto('http://localhost:3114/qa-flow?flow=numbers');await pg.waitForSelector('input,button',{timeout:20000});await pg.waitForTimeout(1500);await pg.getByText('لاحقاً').click({timeout:1500}).catch(()=>{})};
const typeAndCheck=async(v:string)=>{await pg.locator('input').first().fill(v);await pg.getByText('تحقق').click();await pg.waitForTimeout(1800)};
await open();
const click=async(t:string)=>{await pg.locator('button',{hasText:new RegExp('^\\s*'+t+'\\s*$')}).first().click();await pg.waitForTimeout(400)};
// listen 1
const btns=await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>(b as HTMLElement).offsetParent&&/^\d$/.test((b.textContent||'').trim())).map(b=>b.textContent!.trim()));
const wrong=btns.find(x=>x!=='1')!;
await click(wrong);await pg.waitForTimeout(800);
ok(last().answer==='en-number:1:listen'&&last().a===wrong&&last().correct===false&&!last().advanced,'wrong digit server-rejected, no advance');
await click('1');await pg.waitForTimeout(4500);
ok(last().correct===true&&last().advanced===true,'correct digit advances on server reply');
// write One
console.log(await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>(b as HTMLElement).offsetParent).map(b=>(b.textContent||'').trim().slice(0,12)).join('|')));await pg.screenshot({path:'/tmp/shot-write.png'});for(const ch of ['O','N','E']){await click(ch)}
await pg.waitForTimeout(2200);
ok(last().answer==='en-number:1:write'&&last().a==='ONE'&&last().correct===true,'spelled word graded by server (case-insensitive)');
// speech: mic unavailable -> skip
await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(1000);
await pg.getByRole('button',{name:/تخطّ|تخطي/}).first().click();await pg.waitForTimeout(1500);
ok(last().answer==='en-number:1:speech'&&last().outcome==='technical-skip'&&last().advanced===true,'numbers speech skip -> technical-skip, advances');
// number 2 listen: genuine speech success later; reload resume
await pg.screenshot({path:'/tmp/shot-numbers-2.png'});
await open();
const b2=await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>(b as HTMLElement).offsetParent&&/^\d$/.test((b.textContent||'').trim())).map(b=>b.textContent!.trim()));
const w2=b2.find(x=>x!=='2')!;await click(w2);await pg.waitForTimeout(800);
ok(last().answer==='en-number:2:listen'&&last().correct===false,'after reload resumes at 2:listen (server cursor)');
console.log(JSON.stringify(f.log.slice(-5)));
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
