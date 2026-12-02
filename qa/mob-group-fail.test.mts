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

const playLetters=async()=>{const words:any={A:'apple',B:'ball',C:'cat',D:'dog',E:'egg'};
 for(const L of ['A','B','C','D','E']){await tapBtn(L);await tapWord(words[L]);await speechSkip();}
 await pg.waitForTimeout(3500)};
const findBox=async()=>pg.evaluate(()=>{const im=[...document.querySelectorAll('img')].filter(i=>{const q=i.getBoundingClientRect();return (i as HTMLElement).offsetParent&&q.width<380&&q.width>200&&q.height>300}).sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height-a.getBoundingClientRect().width*a.getBoundingClientRect().height)[0];const r=im.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});
const m:any=await import('../src/app/english-identity/Lesson.tsx');const polys=m.getLondonObjects(true);
const centre=(box:any,L:string)=>{const p=polys[L][0];let sx=0,sy=0,n=0;for(let i=0;i+1<p.length;i+=2){sx+=p[i];sy+=p[i+1];n++}return {x:box.x+box.w*sx/n/100,y:box.y+box.h*sy/n/100}};
const finds=()=>f.log.filter(x=>x.answer&&x.answer.endsWith(':find'));
// FAIL path
await open();await playLetters();let box=await findBox();console.log('box',JSON.stringify(box));await pg.screenshot({path:'/tmp/mob-find.png'});
for(let i=0;i<4;i++){await pg.touchscreen.tap(box.x+6,box.y+6);await pg.waitForTimeout(1100)}
ok(finds().length===4&&finds().every(x=>x.a==='-'&&x.correct===false),'mobile: 4 empty-space taps reported as "-" and rejected');
let c=centre(box,'B');await pg.touchscreen.tap(c.x,c.y);await pg.waitForTimeout(1800);
const fifth=finds()[4];ok(!!fifth&&fifth.correct===false&&fifth.a==='B','mobile: wrong tap on object B reports B, never target A');
ok(!f.log.some(x=>x.answer==='en-alpha:A:find'&&x.advanced),'mobile: no advance on wrong finds');
ok((await pg.locator('body').innerText()).includes('أعد المحاولة'),'mobile: fail/reteach screen after 5 wrong');
await pg.screenshot({path:'/tmp/mob-fail.png'});
await pg.getByText('أعد المحاولة').tap();await pg.waitForTimeout(1500);
const before=f.log.length;await tapBtn('A');await tapWord('apple');await speechSkip();
ok(f.log.length===before,'mobile: reteach replay of A wrote nothing to server');
await pg.screenshot({path:'/tmp/mob-replay.png'});
// resume after reload mid-find (server cursor stays A:find): must go through required phases again
await open();console.log('resume buttons',await texts());await pg.screenshot({path:'/tmp/mob-reload-after-fail.png'});
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
