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
const words:any={A:'apple',B:'ball',C:'cat',D:'dog',E:'egg'};
for(const L of ['A','B','C','D','E']){await typeAndCheck(L);await typeAndCheck(words[L]);
 await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(1000);
 await pg.getByRole('button',{name:/تخطّ|تخطي/}).first().click();await pg.waitForTimeout(1300);}

await pg.waitForTimeout(2500);
const box=await pg.evaluate(()=>{const els=[...document.querySelectorAll('div')].filter(d=>(d as HTMLElement).getBoundingClientRect().width>600&&(d as HTMLElement).getBoundingClientRect().height>400&&(d as HTMLElement).offsetParent);const r=els.slice(-1)[0].getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});
let polys:any=null;try{const m:any=await import('../src/app/english-identity/Lesson.tsx');polys=m.getLondonObjects(false)}catch(e){console.log('no polygon import',String(e).slice(0,80))}
const centre=(L:string)=>{const p=polys[L][0];let sx=0,sy=0,n=0;for(let i=0;i+1<p.length;i+=2){sx+=p[i];sy+=p[i+1];n++}return {x:box.x+box.w*sx/n/100,y:box.y+box.h*sy/n/100}};
const finds=()=>f.log.filter(x=>x.answer&&x.answer.endsWith(':find'));
for(const L of ['A','B','C','D','E']){const c=centre(L);await pg.mouse.click(c.x,c.y);await pg.waitForTimeout(2200);}
await pg.waitForTimeout(7000);
ok(finds().length===5&&finds().every(x=>x.correct&&x.advanced)&&finds().map(x=>x.a).join()==='A,B,C,D,E','five correct finds graded and advanced by server in order');
const txt=await pg.locator('body').innerText();
ok(/Awesome progress|أحسنت/i.test(txt),'group success screen shown');
console.log(txt.slice(0,220).replace(/\n/g,' | '));
await pg.screenshot({path:'/tmp/shot-letters-success.png'});
const nxt=pg.getByRole('button',{name:/المجموعة التالية/}).first();
if(await nxt.count()){await nxt.click();await pg.waitForTimeout(1500);await typeAndCheck('z');ok(last().answer==='en-alpha:F:letter'&&last().correct===false,'next group starts at F:letter on the server cursor')}
await open();await typeAndCheck('z');ok(last().answer==='en-alpha:F:letter','reload resumes at F:letter');
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
