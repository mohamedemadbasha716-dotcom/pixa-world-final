import {chromium} from 'playwright';
const br=await chromium.launch();
for(const size of ['1280x720','390x844']){
  const [w,h]=size.split('x').map(Number);
  const pg=await(await br.newContext({viewport:{width:w,height:h}})).newPage();
  await pg.goto('file:///tmp/order2.html');await pg.waitForTimeout(400);
  const m=await pg.evaluate(()=>{const c=document.getElementById('card');const r=c.getBoundingClientRect();const cs=getComputedStyle(c);
    return {cardH:Math.round(r.height),scrollH:c.scrollHeight,clientH:c.clientHeight,overflowY:cs.overflowY,maxH:cs.maxHeight,
      scrollable:c.scrollHeight>c.clientHeight+1,top:Math.round(r.top),bottom:Math.round(r.bottom),vh:innerHeight,
      chip:Math.round(document.querySelector('.tw-w').getBoundingClientRect().height)};});
  console.log(size,JSON.stringify(m));
  await pg.screenshot({path:`/downloads/order-fix-${size}.png`});
  await pg.close();
}
await br.close();
