import {chromium} from 'playwright';
import fs from 'fs';
const units=process.argv.slice(2);
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:700,height:700},deviceScaleFactor:2});
const p=await c.newPage();
for(const unit of units){
  const items=JSON.parse(fs.readFileSync('/tmp/render/tiles-'+unit+'.json','utf8'));
  await p.goto('file:///tmp/render/tiles-'+unit+'.html',{waitUntil:'load'});
  await p.waitForTimeout(250);
  for(let i=0;i<items.length;i++){
    const slug=items[i][0].replace(/[^a-z0-9]+/gi,'-').toLowerCase();
    await p.locator('#t-'+i).screenshot({path:'/downloads/'+unit+'-cards/'+slug+'.png'});
  }
  console.log(unit,items.length);
}
await b.close();
