import {chromium} from 'playwright';
const BASE='https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const VPS=[[1440,800],[1280,570],[1280,460],[1000,700],[820,600],[390,844]];
for (const mode of ['reduce','no-preference']) {
  for (const [w,h] of VPS) {
    const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:mode,deviceScaleFactor:1});
    const pg=await ctx.newPage();
    await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:90000});
    await pg.waitForSelector('.c4-boy img.w',{timeout:60000});
    await pg.waitForTimeout(3400);
    const d=await pg.evaluate(()=>{
      const img=document.querySelector('.c4-boy img.w'),boy=document.querySelector('.c4-boy'),fig=document.querySelector('.c4-fig');
      const r=img.getBoundingClientRect();
      const bad=[];let n=img;
      while(n&&n!==document.documentElement){const cs=getComputedStyle(n);
        const flags=[];
        if(cs.maskImage&&cs.maskImage!=='none')flags.push('mask:'+cs.maskImage);
        if(cs.webkitMaskImage&&cs.webkitMaskImage!=='none')flags.push('webkit-mask');
        if(cs.clipPath&&cs.clipPath!=='none')flags.push('clip-path:'+cs.clipPath);
        if(cs.filter&&cs.filter!=='none')flags.push('filter:'+cs.filter);
        if(cs.backgroundImage&&cs.backgroundImage!=='none')flags.push('bg:'+cs.backgroundImage.slice(0,60));
        if(flags.length)bad.push((n.tagName+'.'+String(n.className)).slice(0,40)+' -> '+flags.join(' | '));
        n=n.parentElement}
      const chain=[];n=img;while(n&&n!==document.documentElement){const cs=getComputedStyle(n);
        chain.push(n.tagName.toLowerCase()+'.'+String(n.className).split(' ').filter(Boolean).join('.')+' ov='+cs.overflowX+'/'+cs.overflowY+' bg='+(cs.backgroundImage==='none'?'none':'yes'));n=n.parentElement}
      const card=document.querySelector('.c4').getBoundingClientRect();
      return {img:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],raw:[+r.width.toFixed(2),+r.height.toFixed(2)],
        card:[Math.round(card.x),Math.round(card.y),Math.round(card.width),Math.round(card.height)],
        fit:getComputedStyle(img).objectFit,natural:[img.naturalWidth,img.naturalHeight],src:img.getAttribute('src'),
        kids:[...boy.children].map(c=>c.tagName.toLowerCase()+'.'+String(c.className)),boyKids:boy.children.length,
        bad,chain:chain.slice(0,6),imgs:boy.querySelectorAll('img').length,pose:boy.getAttribute('data-pose'),done:boy.hasAttribute('data-done'),st:window.__c4Pose};
    });
    await pg.screenshot({path:`/downloads/b-${w}x${h}-${mode}.png`});
    console.log(`${w}x${h} ${mode} img=${d.img.join(',')} raw=${d.raw.join('x')} card=${d.card.join(',')} fit=${d.fit} nat=${d.natural} src=${d.src} imgs=${d.imgs} pose=${d.pose} done=${d.done}`);
    console.log('   box children:',JSON.stringify(d.kids));
    console.log('   non-plain on chain:',d.bad.length?JSON.stringify(d.bad):'none');
    console.log('   chain:',d.chain.join(' | '));
    await ctx.close();
  }
}
await br.close();
