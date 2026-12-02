import {chromium} from 'playwright';import {makeFake,serveArt} from './react-fake.mts';
const f=makeFake();const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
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
const open=async()=>{await pg.goto('http://localhost:3114/qa-flow?flow=numbers');await pg.waitForSelector('input,button',{timeout:20000});await pg.waitForTimeout(1500);await pg.getByText('لاحقاً').click({timeout:6000}).catch(()=>{})};
const typeAndCheck=async(v:string)=>{await pg.locator('input').first().fill(v);await pg.getByText('تحقق').click();await pg.waitForTimeout(1800)};
await open();
const click=async(t:string)=>{await pg.locator('button',{hasText:new RegExp('^\\s*'+t+'\\s*$')}).first().click();await pg.waitForTimeout(350)};
const names=['One','Two','Three','Four','Five'];
for(let n=1;n<=5;n++){await click(String(n));await pg.waitForTimeout(2800);
 for(const ch of names[n-1].toUpperCase())await click(ch);await pg.waitForTimeout(2800);
 await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(900);
 await pg.getByRole('button',{name:/تخطّ|تخطي/}).first().click();await pg.waitForTimeout(1500);}
ok(f.log.filter(x=>x.outcome==='technical-skip').length===5,'five speech stages technical-skip');
await pg.waitForTimeout(1500);await pg.screenshot({path:'/tmp/shot-numbers-find.png'});
const cabins=pg.locator('button.cursor-pointer');ok(await cabins.count()===5,'five cabins on the wheel');
const clickCabin=async(i:number)=>{await cabins.nth(i).evaluate((e:any)=>e.click());await pg.waitForTimeout(500)};
const finds=()=>f.log.filter(x=>x.answer&&x.answer.endsWith(':find'));
await clickCabin(3);ok(finds().length===1&&finds()[0].answer==='en-number:1:find'&&finds()[0].a==='4'&&finds()[0].correct===false,'wrong cabin reports the clicked digit (4), never the target (1), server-rejected');
ok(!finds().some(x=>x.advanced),'no advance on wrong find');
for(let i=0;i<5;i++){await clickCabin(i);await pg.waitForTimeout(900)}
await pg.waitForTimeout(2500);
const ok5=finds().filter(x=>x.correct);ok(ok5.length===5&&ok5.map(x=>x.a).join()==='1,2,3,4,5','five correct finds in order graded by server');
const txt=await pg.locator('body').innerText();
ok(/المجموعة|نجحت|ممتاز|أحسنت|Group|Great/i.test(txt),'group success screen shown after server confirmed the finds');
console.log(txt.slice(0,200).replace(/\n/g,' | '));
await pg.screenshot({path:'/tmp/shot-numbers-success.png'});
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
