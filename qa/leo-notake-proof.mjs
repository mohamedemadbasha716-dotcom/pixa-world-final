import {chromium} from 'playwright';
const BASE='http://127.0.0.1:3112';
const br=await chromium.launch();
for (const lesson of ['g2u3l1','g4u5l1','g5u6l1','g1u2l1']) {
  const PLAY=BASE+`/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=${lesson}`;
  const pg=await (await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
  const tts=[]; pg.on('request',r=>{if(r.url().includes('/api/tts')) tts.push(decodeURIComponent(r.url().split('text=')[1]||''));});
  await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000}).catch(()=>{});
  const ok=await pg.waitForSelector('.c4',{timeout:60000}).then(()=>true).catch(()=>false);
  if(!ok){ console.log(lesson,'no card'); await pg.context().close(); continue; }
  await pg.waitForTimeout(2500);
  const st=await pg.evaluate(()=>({word:document.querySelector('.c4-word')?.textContent?.trim(),take:document.querySelector('#tw-leo-bar-snd')?.getAttribute('data-take')||null,
     on:document.querySelector('.tw-leo-bar')?.classList.contains('on'), text:document.querySelector('.tw-leo-bar span')?.textContent}));
  console.log(lesson, JSON.stringify({...st,tts}));
  if(!st.take && tts.length){ await pg.screenshot({path:'/downloads/leo-notake.png'});
     const b=await pg.evaluate(()=>{const r=document.querySelector('.tw-leo-bar').getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];});
     await pg.screenshot({path:'/downloads/leo-notake-bar.png', clip:{x:b[0]-10,y:b[1]-10,width:b[2]+20,height:b[3]+20}});
     console.log('CAPTURED',lesson); await pg.context().close(); break; }
  await pg.context().close();
}
await br.close();
