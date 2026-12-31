import {chromium} from 'playwright';
const BASE='http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const pg=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();
const tts=[]; pg.on('request',r=>{if(r.url().includes('/api/tts')) tts.push(r.url().split('text=')[1]?.slice(0,40));});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.tw-leo-bar',{timeout:120000});
await pg.waitForTimeout(1500);
const res=await pg.evaluate(async()=>{
  const V=window.__pixaVoice;
  const a=await V.tts('teacher، معناها معلّم.');
  const b=await V.tts('teacher، معناها معلّم.');
  return {first:!!a, second:!!b, same:a===b, cached:Object.keys(V.ttsCache)};
});
console.log(JSON.stringify({res, ttsRequests:tts}));
await br.close();
