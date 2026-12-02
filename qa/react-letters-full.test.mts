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
const typeAndCheck=async(v:string)=>{await pg.locator('input').first().fill(v);await pg.getByText('تحقق').click({timeout:90000});await pg.waitForTimeout(1800)};
await open();
import {planFor} from '../src/lib/adventure/plan.ts';
const plan=planFor('en','hello');const exp=(id:string)=>String(plan.stages.find((x:any)=>x.id===id)!.expected);
let polys:any=(await import('../src/app/english-identity/Lesson.tsx')).getLondonObjects(false);
const groups=['ABCDE','FGHIJ','KLMNO','PQRST','UVWXYZ'];
const finds=()=>f.log.filter(x=>x.answer&&x.answer.endsWith(':find'));
for(const g of groups){
 for(const L of g){await typeAndCheck(L);await typeAndCheck(exp('en-alpha:'+L+':word'));
  await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(900);
  await pg.getByRole('button',{name:/تخطّ|تخطي/}).first().click();await pg.waitForTimeout(1200);}
 await pg.waitForTimeout(2200);
 const box=await pg.evaluate(()=>{const els=[...document.querySelectorAll('div')].filter(d=>(d as HTMLElement).getBoundingClientRect().width>600&&(d as HTMLElement).getBoundingClientRect().height>400&&(d as HTMLElement).offsetParent);const r=els.slice(-1)[0].getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});
 for(const L of g){const p=polys[L][0];let sx=0,sy=0,n=0;for(let i=0;i+1<p.length;i+=2){sx+=p[i];sy+=p[i+1];n++}await pg.mouse.click(box.x+box.w*sx/n/100,box.y+box.h*sy/n/100);await pg.waitForTimeout(2200)}
 await pg.waitForTimeout(6000);
 if(g!=='UVWXYZ'){await pg.getByRole('button',{name:/المجموعة التالية/}).first().click();await pg.waitForTimeout(1500)}
 console.log('group done',g,finds().length);
}
await pg.waitForTimeout(3000);
// last group success -> next -> all-done
console.log('btns',await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>(e as HTMLElement).offsetParent).map(e=>(e.disabled?'#':'')+(e.textContent||'').trim().slice(0,22)).join(' | ')));const nx=pg.locator('button:not([disabled])',{hasText:/المجموعة التالية|التالية|إنهاء|أنهيت|متابعة/}).first();if(await nx.count()){await nx.click({timeout:5000});await pg.waitForTimeout(1500)}
let txt=await pg.locator('body').innerText();console.log(txt.slice(0,260).replace(/\n/g,' | '));
ok(finds().length===26&&finds().every(x=>x.correct&&x.advanced),'all 26 finds server-accepted');
ok(!f.log.some(x=>x.rejected),'no rejected stage');
const st=[...f.attempts.values()][0];ok(st.state.index===104&&planFor('en','hello').stages[104].id==='alpha-A-shape','server cursor after 104 specialized stages = alpha-A-shape (lesson not complete)');
ok(/خلصت لعبة الحروف/.test(txt)&&!/أكملت درس الحروف/.test(txt),'screen says the letters game is finished, NOT the lesson');
ok(/كمّل الدرس/.test(txt)&&!/العودة للخريطة/.test(txt),'button says continue the lesson');
await pg.screenshot({path:'/tmp/shot-alldone-desktop.png'});
await open();await pg.waitForTimeout(2500);txt=await pg.locator('body').innerText();
ok(/خلصت لعبة الحروف/.test(txt),'reload at cursor 104 shows the truthful continue card (no walk back, no false completion)');
await pg.screenshot({path:'/tmp/shot-alldone-reload.png'});
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
