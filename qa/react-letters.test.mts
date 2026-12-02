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
pg.on('pageerror',e=>console.log('PAGEERR',e.message));
let pass=0,fail=0;const ok=(c:boolean,m:string)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++};
const last=()=>f.log[f.log.length-1];
const open=async()=>{await pg.goto('http://localhost:3114/qa-flow?flow=letters');await pg.waitForSelector('input,button',{timeout:20000});await pg.waitForTimeout(1500);await pg.getByText('لاحقاً').click({timeout:1500}).catch(()=>{})};
const typeAndCheck=async(v:string)=>{await pg.locator('input').first().fill(v);await pg.getByText('تحقق').click();await pg.waitForTimeout(1800)};
await open();
// letter A: wrong then right
await typeAndCheck('b');ok(last().answer==='en-alpha:A:letter'&&last().correct===false&&last().advanced===false,'wrong letter is server-rejected and does not advance');
await typeAndCheck('a');ok(last().correct===true&&last().advanced===true,'correct letter advances on server reply');
await typeAndCheck('apple');ok(last().answer==='en-alpha:A:word'&&last().correct===true,'word graded by server');
// speech A: skip path (no recognition available)
await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(1200);
await pg.screenshot({path:'/tmp/shot-speech-blocked.png'});
const skipBtn=pg.getByRole('button',{name:/تخطّ|تخطي/}).first();
ok(await skipBtn.count()>0,'skip offered when mic unavailable');
await skipBtn.click();await pg.waitForTimeout(1500);
ok(last().answer==='en-alpha:A:speech'&&last().outcome==='technical-skip'&&last().advanced===true,'speech skip -> technical-skip (no credit) and advances');
// letter B, word B, speech B with genuine recognition
await typeAndCheck('b');await typeAndCheck('ball');
await pg.evaluate(()=>{(window as any).__heard='ball'});
await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(2500);
const sp=f.log.filter(x=>x.answer==='en-alpha:B:speech')[0];
ok(!!sp&&sp.a==='Ball'&&sp.outcome===undefined&&sp.correct===true,'recognised speech success -> target word answer, server-graded correct, no technical-skip');
// reload resumes at server cursor (stage C letter)
await open();
const beginResumed=f.log.filter(x=>x.begin).slice(-1)[0];
await typeAndCheck('d');ok(last().answer==='en-alpha:C:letter'&&last().correct===false,'after reload resume stage is C:letter (cannot skip ahead; wrong D rejected)');
await pg.screenshot({path:'/tmp/shot-letters-resume.png'});
console.log(JSON.stringify(f.log.slice(-6)));
console.log(`${pass} passed, ${fail} failed`);
await br.close();process.exit(fail?1:0);
