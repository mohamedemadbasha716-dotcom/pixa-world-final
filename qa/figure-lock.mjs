import {chromium} from 'playwright';
const BASE='https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const VPS=[[1280,460],[1280,570],[1000,700],[1440,800]];
for (const mode of ['reduce','no-preference']) {
  for (const [w,h] of VPS) {
    const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:mode,deviceScaleFactor:1});
    const pg=await ctx.newPage();
    await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:90000});
    await pg.waitForSelector('.c4-boy img.w',{timeout:60000});
    await pg.waitForTimeout(3200);
    const d=await pg.evaluate(()=>{
      const img=document.querySelector('.c4-boy img.w');
      const boy=document.querySelector('.c4-boy');
      const r=img.getBoundingClientRect();
      const chain=[];let n=img;
      while(n&&n!==document.documentElement){const cs=getComputedStyle(n);const b=n.getBoundingClientRect();
        chain.push({el:n.tagName.toLowerCase()+(n.className&&typeof n.className==='string'?'.'+n.className.split(' ').filter(Boolean).join('.'):''),
          ov:cs.overflowX+'/'+cs.overflowY, clip:cs.clipPath, mask:cs.maskImage&&cs.maskImage!=='none'?'yes':'no',
          box:[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]});n=n.parentElement}
      const card=document.querySelector('.c4').getBoundingClientRect();
      return {img:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],imgRaw:[r.x,r.y,r.width,r.height],
        natural:[img.naturalWidth,img.naturalHeight],fit:getComputedStyle(img).objectFit,
        boyMask:getComputedStyle(boy).maskImage.slice(0,80),card:[Math.round(card.x),Math.round(card.y),Math.round(card.width),Math.round(card.height)],
        chain,pose:boy.getAttribute('data-pose'),done:boy.hasAttribute('data-done'),n:boy.querySelectorAll('img').length};
    });
    await pg.screenshot({path:`/downloads/f-${w}x${h}-${mode}.png`});
    console.log(`--- ${w}x${h} ${mode} img=${d.img.join(',')} raw=${d.imgRaw.map(v=>v.toFixed(2)).join(',')} natural=${d.natural} fit=${d.fit} card=${d.card} pose=${d.pose} done=${d.done} imgs=${d.n}`);
    console.log('    mask',d.boyMask);
    for(const c of d.chain) console.log('    ',c.el.slice(0,40),'ov',c.ov,'clip',c.clip,'mask',c.mask,'box',c.box.join(','));
    await ctx.close();
  }
}
await br.close();
