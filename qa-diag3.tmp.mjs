import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
const p=await c.newPage();
await p.goto(process.argv[2],{waitUntil:'domcontentloaded'});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().click({force:true}).catch(()=>{});
await p.waitForTimeout(3500);
for(let i=0;i<14;i++){
  const s=await f.evaluate(()=>({next:!!document.querySelector('#tw-next'),nl:!!document.querySelector('#next'),w:!!document.querySelector('#tw-in'),m:!!document.querySelector('#tw-mic'),o:document.querySelectorAll('.tw-opt').length,a:document.querySelectorAll('.answer[data-value]').length,t:document.querySelectorAll('[data-w]').length,ord:!!document.querySelector('#tw-ord'),dlg:!!document.querySelector('#dialog[open]'),txt:(document.querySelector('.tw-word')||{}).innerText||''}));
  console.log(i, JSON.stringify(s));
  if(s.dlg){ await f.locator('#close-dialog').click({force:true}).catch(()=>{}); }
  else if(s.next||s.nl){ await f.locator('#tw-next, #next').first().click({force:true}).catch(()=>{}); }
  else if(s.a){ await f.locator('.answer[data-value]').first().click({force:true}).catch(()=>{}); }
  else if(s.o){ await f.locator('.tw-opt').first().click({force:true}).catch(()=>{}); }
  else if(s.w){ await f.locator('#tw-in').fill('lion').catch(()=>{}); await f.locator('#tw-check').click({force:true}).catch(()=>{}); }
  else if(s.m){ await f.locator('#tw-mic').click({force:true}).catch(()=>{}); await p.waitForTimeout(600); const sk=f.locator('button:has-text("تخطّي")'); if(await sk.count()) await sk.first().click({force:true}).catch(()=>{}); }
  await p.waitForTimeout(700);
}
await b.close();
