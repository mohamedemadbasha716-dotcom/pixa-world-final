import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(process.argv[2],{waitUntil:'domcontentloaded'});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().click({force:true}).catch(()=>{});
await p.waitForTimeout(3500);
const L=JSON.parse((await import('fs')).readFileSync('/tmp/l.json','utf8')).tasks;
let i=0;
for(let k=0;k<40;k++){
  const s=await f.evaluate(()=>({next:!!document.querySelector('#tw-next'),write:!!document.querySelector('#tw-in'),mic:!!document.querySelector('#tw-mic'),opts:document.querySelectorAll('.tw-opt').length,ans:document.querySelectorAll('.answer[data-value]').length}));
  if(s.write){ await p.screenshot({path:'/downloads/card-write.png'}); console.log('WRITE card: placeholder=', await f.locator('#tw-in').getAttribute('placeholder'), '| word shown=', JSON.stringify((await f.locator('.wc-word').innerText().catch(()=>''))), '| label=', (await f.locator('.wc-label').innerText().catch(()=>''))); break; }
  if(s.mic){ await p.screenshot({path:'/downloads/card-speech.png'}); break; }
  if(s.next){ await f.locator('#tw-next').click({force:true}).catch(()=>{}); i++; await p.waitForTimeout(400); continue; }
  if(s.ans){ const t=L[Math.min(i,L.length-1)]; const btn=f.locator('.answer[data-value="'+String(t.answer||t.text)+'"]'); if(await btn.count()) await btn.first().click({force:true}); else await f.locator('.answer[data-value]').first().click({force:true}); await p.waitForTimeout(500); if(await f.locator('#next').count()) await f.locator('#next').click({force:true}); await p.waitForTimeout(500); continue; }
  if(s.opts){ const t=L[Math.min(i,L.length-1)]; const btn=f.locator('.tw-opt[data-opt="'+String(t.answer||t.text)+'"]'); if(await btn.count()) await btn.first().click({force:true}); else await f.locator('.tw-opt').first().click({force:true}); await p.waitForTimeout(600); continue; }
  await p.waitForTimeout(400);
}
// now the mic card: click it and capture what it says
if(await f.locator('#tw-mic').count()){
  await f.locator('#tw-mic').click({force:true}).catch(()=>{});
  await p.waitForTimeout(2500);
  await p.screenshot({path:'/downloads/card-speech-after.png'});
  console.log('MIC after click:', (await f.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(-260));
}
await b.close();
