// A scripted walk of the first lesson, end to end, at both widths.
//
// Why this exists: the QA harness could not reach past the speech card, because a headless browser
// has no microphone and the card waits for one. That meant nothing could prove the lesson finishes -
// the same class of blind spot as a harness that answered 404 for the lesson's own art. The browser
// is now told it has no microphone, which is what a browser without one does, and the player must
// offer its own no-credit skip from there. If it does not, this fails rather than hanging.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {makeFake,start,stagesOf} from './iframe-harness.mts';
const LESSON='u1l1';
const results:string[]=[];const ok=(m:string)=>{results.push(m);console.log('PASS',m)};
const same=(a:unknown,b:unknown)=>String(a??'').trim().toLowerCase()===String(b??'').trim().toLowerCase();

async function walk(width:number,height:number,label:string){
 const fake=makeFake(true);
 const {server,port}=await start(fake);
 const browser=await chromium.launch();
 const page=await browser.newPage({viewport:{width,height}});
 // A browser with no microphone at all.
 // The cards advance when a take ends, so the walk must not wait for audio it cannot hear:
 // every audio element reports its end almost at once. The walk times the flow; the real
 // timing comes from the recording, which the browser plays for a child.
 await page.addInitScript(()=>{
  const proto=(window as any).HTMLMediaElement.prototype;const realPlay=proto.play;
  proto.play=function(this:any){const el=this;let fired=false;const fire=()=>{if(fired)return;fired=true;try{el.dispatchEvent(new Event('ended'))}catch{}};setTimeout(fire,60);return Promise.resolve()};
  proto.pause=function(){};
  const md=(navigator as any).mediaDevices;
  if(md)md.getUserMedia=()=>Promise.reject(new Error('no microphone'));
 });
 const failed:any[]=[];page.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url().slice(-50))});
 // QA_AUDIO=1: record every play() the lesson makes, with the card it was made on, so the voice
 // can be proven from what the browser did rather than from what the markup says it should do.
 if(process.env.QA_AUDIO){
  await page.addInitScript(()=>{
   (window as any).__audio=[];
   const rec=(o:any)=>{(window as any).__audio.push(o)};
   const origPlay=HTMLMediaElement.prototype.play;
   HTMLMediaElement.prototype.play=function(this:HTMLMediaElement){
    const badge=document.querySelector('.tw-badge');const bar=document.querySelector('.tw-leo-bar');
    const o:any={src:(this.currentSrc||this.src||'').split('/').slice(-2).join('/'),at:Date.now(),
     badge:badge?badge.textContent:'',bar:bar?bar.textContent:'',dur:this.duration,ended:false};
    rec(o);
    this.addEventListener('ended',()=>{o.ended=true;o.dur=this.duration},{once:true});
    this.addEventListener('error',()=>{o.err=this.error?this.error.code:'?'},{once:true});
    const p=origPlay.apply(this,arguments as any);
    if(p&&p.catch)p.catch((e:any)=>{o.rejected=String(e&&e.name||e)});
    return p;
   } as any;
   // An element can also start on its own (autoplay attribute, or a source swap), which never
   // calls play(). Listen on the document so every media start is recorded however it began.
   document.addEventListener('play',(e:any)=>{
    const el=e.target;if(!el||!el.tagName||!/AUDIO|VIDEO/.test(el.tagName))return;
    if((window as any).__audio.some((o:any)=>o.el===el))return;
    const badge=document.querySelector('.tw-badge');const bar=document.querySelector('.tw-leo-bar');
    const o:any={src:(el.currentSrc||el.src||'').split('/').slice(-2).join('/'),at:Date.now(),
     badge:badge?badge.textContent:'',bar:bar?bar.textContent:'',dur:el.duration,ended:false,el};
    (window as any).__audio.push(o);
    el.addEventListener('ended',()=>{o.ended=true;o.dur=el.duration},{once:true});
    el.addEventListener('error',()=>{o.err=el.error?el.error.code:'?'},{once:true});
   },true);
  });
  page.on('response',async r=>{if(/\.mp3|\.wav/.test(r.url()))console.log('AUDIO-URL',r.status(),r.url().split('/').slice(-2).join('/'),r.headers()['content-length']||'')});
  page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,160))});
 }
 // QA_IDENTITY=1 walks the member variant the owner runs (the route serves it on ?identity=1 with
 // the lesson id, and the page opens that lesson itself), instead of the practice variant.
 const identity=process.env.QA_IDENTITY==='1';
 if(identity){
  await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1&identity=1&lesson=${LESSON}`);
  // The member variant opens the lesson on its own intro screen; the child taps the one button.
  await page.waitForSelector('#start, .tw');
  if(await page.locator('#start').count())await page.click('#start');
 }else{
  await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
  await page.waitForSelector('[data-unit]');
  await page.click('[data-unit="1"]');
 }
 await page.waitForSelector('.tw');
 // What the page itself says it is showing, stage by stage: the identity build posts
 // {type:'pixa-stage', index, total, kind} on every render. This is the rendered sequence,
 // not the plan.
 await page.evaluate(()=>{const w=window as any;w.__stages=[];addEventListener('message',e=>{const d=e&&e.data;if(d&&d.type==='pixa-stage')w.__stages.push({index:d.index,total:d.total,kind:d.kind})})});

 const stages=stagesOf(LESSON).stages;
 let stageIndex=0;
 const cursor=()=>{const a=[...fake.attempts.values()].find((x:any)=>x.lessonId===LESSON);return a?a.index:0};
 let cards=0;
 const seq:any[]=[];
 let lastSig='';let stuck=0;
 for(let guard=0;guard<400;guard++){
  if(await page.locator('.result').count())break;
  await page.waitForTimeout(60);
  const s=await page.evaluate(()=>({
   teach:!!document.querySelector('[data-card="word"]')&&!document.querySelector('[data-card="write"]')&&!document.querySelector('[data-card="choose"]')&&!document.querySelector('[data-card="say"]'),
   write:!!document.querySelector('#tw-in'),
   tiles:(()=>{const t=document.querySelector('#tw-tiles');return t&&(t as HTMLElement).offsetParent!==null?document.querySelectorAll('.wc-tile').length:0})(),
   opts:[...document.querySelectorAll('.tw-opt,.c4-opt')].map(b=>b.getAttribute('data-opt')),
   values:[...document.querySelectorAll('[data-value]')].map(b=>b.getAttribute('data-value')),
   mic:!!document.querySelector('.tw-mic,.c4-mic'),
   skip:!!document.querySelector('#tw-skip'),
   play:document.querySelectorAll('.play-area button').length,
   words:[...document.querySelectorAll('[data-w]')].map(b=>(b.textContent||'').trim()),
   track:!!document.querySelector('#tw-track'),
  }));
  const sig=[s.teach,s.tiles,s.write,s.opts.join('|'),s.values.join('|'),s.mic,s.skip].join(',');
  if(sig===lastSig){stuck++;if(stuck>12){const html=await page.evaluate(()=>(document.querySelector('.tw')?.innerHTML||document.querySelector('main')?.innerHTML||'').replace(/<svg[\s\S]*?<\/svg>/g,'<svg/>').slice(0,700));throw new Error(`${label}: stuck on the same card: ${sig} :: ${html}`)}}else{stuck=0;lastSig=sig}
  const expected=String(stages[cursor()]?.expected??'');
  const look=await page.evaluate(()=>{
   const pick=[...document.querySelectorAll('.tw-badge, .tw-word, .wc-word, .tw-ar, .wc-gloss, .c4-word, .c4-gloss')].map(e=>(e.textContent||'').trim());
   const inp=document.querySelector('#tw-in') as HTMLInputElement|null;
   return {text:pick.join(' | '),ghost:inp?inp.placeholder:'',mic:!!document.querySelector('.tw-mic,.c4-mic'),next:!!document.querySelector('#tw-next'),ord:!!document.querySelector('#tw-ord'),tiles:!!document.querySelector('#tw-tiles')};
  });
  const sig2=JSON.stringify(look);
  if(sig2!==(globalThis as any).__lastLook){(globalThis as any).__lastLook=sig2;seq.push(look);
   if(seq.length<=6)await page.screenshot({path:`/downloads/u1l1-${label}-card${seq.length}.png`})}
  /* The word card's only button is its speaker: pressing it is what moves the child on, so that
     is what the walk presses. A card with neither the speaker nor a next button fails here. */
  if(s.teach){const advanced=await page.evaluate(()=>{const b=document.querySelector('[data-card="word"] #tw-snd') as HTMLElement|null;if(b){b.click();return true}const n=document.querySelector('#tw-next') as HTMLElement|null;if(n){n.click();return true}return false});
   assert.equal(advanced,true,`${label}: the word card had nothing to press`);cards++;continue}
  if(s.tiles){
   if(width<900){
    // the tile builder: the child types the word the card shows, so read it from the card
    const target=String((await page.evaluate(()=>{
     const t=document.querySelector('#tw-tiles') as any;
     return (t&&t.getAttribute('data-word'))||(document.querySelector('.wc-word')?.textContent||'');
    }))||expected).trim();
    for(const ch of target){
     await page.evaluate((c)=>{
      const b=[...document.querySelectorAll('.wc-tile')].find(x=>x.getAttribute('data-ch')===c&&!(x as HTMLButtonElement).disabled) as HTMLElement;
      if(b)b.click();
     },ch);
     await page.waitForTimeout(150);
    }
    await page.waitForTimeout(150);
    // the card may submit and advance as soon as the word is complete
    const still=await page.evaluate(()=>document.querySelectorAll('.wc-tile[data-ch]').length);
    if(!still){cards++;stageIndex++;await page.waitForTimeout(320);continue}
    const built=await page.evaluate(()=>{
     const inp=document.querySelector('.wc-input, #tw-in') as HTMLInputElement|null;
     if(inp&&inp.value)return inp.value;
     const t=document.querySelector('#tw-track, #wc-track, .wc-track') as HTMLElement|null;
     return t?(t.textContent||''):'';
    });
    const seen=await page.evaluate(()=>({tiles:document.querySelectorAll('.wc-tile').length,ch:[...document.querySelectorAll('.wc-tile')].map((b:any)=>b.getAttribute('data-ch')).join(''),inp:!!document.querySelector('.wc-input, #tw-in'),trk:!!document.querySelector('#tw-track, #wc-track, .wc-track')}));
    assert.equal(String(built).trim().toLowerCase(),target.toLowerCase(),`${label}: the tiles built the wrong word :: ${JSON.stringify({...seen,expected,target})}`);
    await page.evaluate(()=>{(document.querySelector('#tw-tile-check') as HTMLElement)?.click()});
   }
   cards++;stageIndex++;await page.waitForTimeout(320);continue;
  }
  if(s.write){
   // The ghost text is the word, so the walk types what a child reads under their fingers.
   const typed=await page.evaluate(()=>{const i=document.querySelector('#tw-in') as HTMLInputElement;return i?i.placeholder:''});
   await page.evaluate((v)=>{
    const i=document.querySelector('#tw-in') as HTMLInputElement;
    if(i){i.value=String(v);i.dispatchEvent(new Event('input',{bubbles:true}))}
   },typed||expected);
   await page.evaluate(()=>{(document.querySelector('#tw-check') as HTMLElement)?.click()});
   cards++;stageIndex++;await page.waitForTimeout(320);continue;
  }
  if(s.opts.length){
   // Answer with the plan's expected value when it is one of the options; otherwise try them until
   // the card moves, which is what a child does. A wrong answer does not advance, by design.
   const order=s.opts.includes(expected)?[expected,...s.opts.filter(o=>o!==expected)]:s.opts;
   for(const pick of order){
    await page.evaluate((v)=>{const b=[...document.querySelectorAll('.tw-opt')].find(x=>x.getAttribute('data-opt')===v) as HTMLElement;b?.click()},pick);
    await page.waitForTimeout(420);
    const moved=await page.evaluate((sig)=>[...document.querySelectorAll('.tw-opt')].map(b=>b.getAttribute('data-opt')).join('|')!==sig,s.opts.join('|'));
    if(moved)break;
   }
   cards++;stageIndex++;await page.waitForTimeout(200);continue;
  }
  if(s.values.length){
   const pick=s.values.find(o=>same(o,expected))??s.values[0];
   await page.evaluate((v)=>{const b=[...document.querySelectorAll('[data-value]')].find(x=>x.getAttribute('data-value')===v) as HTMLElement;b?.click()},pick);
   cards++;stageIndex++;await page.waitForTimeout(320);continue;
  }
  if(s.track){
   // word order: press the sentence's words in order, then check
   // The bank is shuffled: data-w is the bank position, not the sentence order, so tiles
   // are matched by their text to the expected sentence and placed one at a time (the card
   // re-renders after every placement). Punctuation tiles render empty and go last; the
   // check button stays disabled until every tile is placed.
   const strip=(w:string)=>w.replace(/[.,!?;:]+$/,'').trim().toLowerCase();
   for(let r=0;r<6;r++){
    const left=await page.evaluate(()=>document.querySelectorAll('[data-rm]').length);
    if(!left)break;
    await page.evaluate(()=>{(document.querySelector('[data-rm]') as HTMLElement)?.click()});
    await page.waitForTimeout(120);
   }
   const tokens=String(expected).split(/\s+/).map(strip).filter(Boolean);
   let placed=0;
   for(const tok of tokens){
    const hit=await page.evaluate((t)=>{
     const bs=[...document.querySelectorAll('[data-w]')] as HTMLElement[];
     const b=bs.find(x=>!x.disabled&&(x.textContent||'').replace(/[.,!?;:]+$/,'').trim().toLowerCase()===t);
     if(!b)return 'miss';b.click();return 'click';
    },tok);
    if(hit!=='click')break;
    placed++;await page.waitForTimeout(160);
   }
   for(let k=0;k<6;k++){
    const hit=await page.evaluate(()=>{
     const bs=[...document.querySelectorAll('[data-w]')] as HTMLElement[];
     const b=bs.find(x=>!x.disabled&&!(x.textContent||'').trim());
     if(!b)return 'none';b.click();return 'click';
    });
    if(hit!=='click')break;
    placed++;await page.waitForTimeout(160);
   }
   // the poll and the click are a frame apart; a card that advanced in between is not an error
   if(placed===0){await page.waitForTimeout(150);continue}
   const ready=await page.evaluate(()=>!(document.querySelector('#tw-ord') as any)?.disabled);
   if(!ready)throw new Error(`${label}: word-order check stayed disabled after ${placed} placements`);
   await page.evaluate(()=>{(document.querySelector('#tw-ord') as HTMLElement)?.click()});
   cards++;stageIndex++;await page.waitForTimeout(420);continue;
  }
  if(s.skip){await page.evaluate(()=>{(document.querySelector('#tw-skip') as HTMLElement)?.click()});cards++;stageIndex++;await page.waitForTimeout(320);continue}
  if(s.mic){await page.evaluate(()=>{(document.querySelector('#tw-mic') as HTMLElement)?.click()});await page.waitForTimeout(4500);continue}
  if(s.play){await page.waitForTimeout(300);continue}
 }
 const reached=await page.locator('.result').count();
 assert.equal(reached,1,`${label}: the lesson did not reach its result screen`);
 ok(`${label}: the walk reached the end of the lesson (${cards} cards, ${stageIndex} graded stages)`);
 console.log('CARDS '+JSON.stringify(seq.slice(0,8)));
 console.log('SUBMITS '+JSON.stringify(((fake as any).submits||[]).map((x:any)=>x.sent)));
 try{const st=await page.evaluate(()=>{const w=window as any;const seen:string[]=[];for(const x of (w.__stages||[])){const k=x.index+'/'+x.total+':'+x.kind;if(seen[seen.length-1]!==k)seen.push(k)}return seen});console.log('RENDERED '+JSON.stringify(st))}catch(e){console.log('RENDERED []')}
 console.log('PLAN_STAGES '+stages.length+' '+JSON.stringify(stages.map((s:any)=>s.id)));
 assert.ok(fake.completed.has(LESSON),`${label}: the server never marked the lesson complete`);
 ok(`${label}: the server marked the lesson complete`);
 await page.screenshot({path:`/downloads/u1l1-${label}-end.png`});
 assert.deepEqual(failed,[],`${label}: failed responses ${JSON.stringify(failed)}`);
  if(process.env.QA_AUDIO){
  const log:any[]=[];
  for(const f of page.frames()){try{const l=await f.evaluate(()=>(window as any).__audio||[]);log.push(...l)}catch{}}
  log.sort((a,b)=>a.at-b.at);
  console.log('AUDIO-LOG '+JSON.stringify(log.map((o:any)=>[o.src,o.badge,o.bar.slice(0,24),Math.round((o.dur||0)*10)/10,o.ended?'ended':(o.err?'err'+o.err:(o.rejected||'n/a'))])));
 }
 server.close();await browser.close();
}

// One width per invocation when QA_WIDTH says so, so a single run fits inside a tool timeout.
const which=process.env.QA_WIDTH||'both';
if(which==='desktop'||which==='both')await walk(1440,900,'desktop');
if(which==='phone'||which==='both')await walk(390,844,'phone');
console.log(results.length,'checks passed');
