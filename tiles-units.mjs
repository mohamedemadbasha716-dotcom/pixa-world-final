import {chromium} from 'playwright';
import fs from 'fs';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:700,height:700},deviceScaleFactor:2});
const p=await c.newPage();
for(const [unit,dir] of [['g6u10l1','/downloads/g6u10-cards'],['g6u11l1','/downloads/g6u11-cards'],['g6u12l1','/downloads/g6u12-cards']]){
  const items=JSON.parse(fs.readFileSync('/tmp/render/tiles-'+unit+'.json','utf8'));
  await p.goto('file:///tmp/render/tiles-'+unit+'.html',{waitUntil:'load'});
  await p.waitForTimeout(300);
  for(let i=0;i<items.length;i++){
    const word=items[i][0];
    const slug=word.replace(/[^a-z0-9]+/gi,'-').toLowerCase();
    await p.locator('#t-'+i).screenshot({path:dir+'/'+slug+'.png'});
  }
  console.log(unit,items.length,'tiles ->',dir);
}
await b.close();
