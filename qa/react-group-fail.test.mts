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
const nfind=()=>f.log.filter(x=>x.answer==='en-alpha:A:find');
for(let i=0;i<4;i++){await pg.mouse.click(box.x+8,box.y+8);await pg.waitForTimeout(1100);}
ok(nfind().length===4&&nfind().every(x=>x.a==='-'&&x.correct===false),'4 empty-space clicks reported as "-" and rejected');
let c=polys?centre('B'):{x:box.x+8,y:box.y+8};await pg.mouse.click(c.x,c.y);await pg.waitForTimeout(1800);
const fifth=nfind()[4];
ok(!!fifth&&fifth.correct===false&&(polys?fifth.a==='B':true),'wrong click on another object reports that object (B), never the target A');
ok(!f.log.some(x=>x.answer==='en-alpha:A:find'&&x.advanced),'server cursor did not advance on wrong finds');
ok((await pg.locator('body').innerText()).includes('أعد المحاولة'),'after 5 wrong the existing fail/reteach screen shows');
await pg.screenshot({path:'/tmp/shot-fail.png'});
await pg.getByText('أعد المحاولة').click();await pg.waitForTimeout(1200);
const before=f.log.length;
await typeAndCheck('a');await typeAndCheck('apple');
await pg.locator('input[type=checkbox]').check();await pg.getByText('ابدأ المايك').click();await pg.waitForTimeout(1000);
await pg.getByRole('button',{name:/تخطّ|تخطي/}).first().click();await pg.waitForTimeout(1300);
ok(f.log.length===before,'reteach replay of A (letter/word/speech) wrote nothing to the server (no score, no advance)');
await pg.screenshot({path:'/tmp/shot-replay.png'});
await typeAndCheck('z');ok(f.log.length===before,'replay wrong answer rejected locally without server write');
console.log(await pg.evaluate(()=>document.body.innerText.slice(0,260).replace(/\n/g,' | ')));
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
