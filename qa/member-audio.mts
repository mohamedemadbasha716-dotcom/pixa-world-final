import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const p=await b.newPage({viewport:{width:390,height:844}});
await p.addInitScript(()=>{
 const W=window as any;W.__log=[];W.__msgs=[];
 const op=HTMLMediaElement.prototype.play;
 HTMLMediaElement.prototype.play=function(this:HTMLMediaElement){const r:any={kind:'audio',src:(this.currentSrc||this.src||'').split('/').slice(-2).join('/'),start:performance.now(),end:null};W.__log.push(r);
  this.addEventListener('ended',()=>{r.end=performance.now()},{once:true});
  this.addEventListener('error',()=>{r.end=performance.now();r.err=true},{once:true});
  const pr=op.apply(this,arguments as any);if(pr&&pr.catch)pr.catch(()=>{r.end=performance.now();r.err=true});return pr} as any;
 const sp=window.speechSynthesis;
 if(sp){const sk=sp.speak.bind(sp);(sp as any).speak=(u:any)=>{const r:any={kind:'tts',src:'tts:'+u.text,start:performance.now(),end:null};W.__log.push(r);u.addEventListener('end',()=>{r.end=performance.now()});return sk(u)}}
 try{const pm=window.parent.postMessage.bind(window.parent);(window as any).parent.postMessage=(m:any,o:any)=>{try{W.__msgs.push(m&&m.type)}catch(e){};return pm(m,o)}}catch(e){}
});
await p.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1&identity=1&lesson=u1l1`,{waitUntil:'domcontentloaded'});
await p.waitForTimeout(1000);
const err:any[]=[];p.on('pageerror',e=>err.push(String(e).slice(0,120)));p.on('console',m=>{if(m.type()==='error')err.push('C:'+m.text().slice(0,120))});
await p.waitForSelector('[data-unit]',{timeout:20000}).catch(()=>{});
 await p.click('[data-unit="1"]').catch(()=>{});
 await p.waitForSelector('.tw',{timeout:20000}).catch(()=>{});
await p.waitForTimeout(9000);
const out=await p.evaluate(()=>{const W=window as any;return {log:W.__log.map((r:any)=>({k:r.kind,src:r.src,s:Math.round(r.start),e:r.end?Math.round(r.end):null})),msgs:W.__msgs.slice(0,6),badge:(document.querySelector('.tw-badge')||{}).textContent||''}});
console.log('BADGE',out.badge);console.log('MAIN',await p.evaluate(()=>(document.querySelector('#main')||{}).textContent?.slice(0,80)||''));
console.log('MSGS',JSON.stringify(out.msgs));
console.log('AUDIO',JSON.stringify(out.log));
const L=out.log.filter((r:any)=>r.e);let ov=0;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){if(L[i].s<L[j].e&&L[j].s<L[i].e)ov++}
console.log('OVERLAPS',ov);
console.log('PAGEERR',err.slice(0,2).join(' | ')||'none');
server.close();await b.close();
