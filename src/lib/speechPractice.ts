export type SpeechState = {kind:'idle'|'listening'|'retry'|'skip'|'success'|'blocked';message:string;heard?:string};
export function normalizeSpeech(value:string,locale='en-US') {
 return (/^(ja|ru|tr)(-|$)/i.test(locale)?value.normalize('NFKC'):value.normalize('NFKD').replace(/\p{M}/gu,'')).toLocaleLowerCase(locale).replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
}
function distance(a:string,b:string){const x=Array.from(a),y=Array.from(b);let row=y.map((_,i)=>i+1);row.unshift(0);for(let i=0;i<x.length;i++){const next=[i+1];for(let j=0;j<y.length;j++)next.push(Math.min(next[j]+1,row[j+1]+1,row[j]+(x[i]===y[j]?0:1)));row=next;}return row[y.length];}
// Text recognition tolerance only. Never a pronunciation score or arbitrary sound acceptance.
const numberWords:Record<string,string[][]>={
 en:[['zero'],['one'],['two'],['three'],['four'],['five'],['six'],['seven'],['eight'],['nine'],['ten']],
 de:[['null'],['eins','ein'],['zwei'],['drei'],['vier'],['fünf'],['sechs'],['sieben'],['acht'],['neun'],['zehn']],
 es:[['cero'],['uno','un'],['dos'],['tres'],['cuatro'],['cinco'],['seis'],['siete'],['ocho'],['nueve'],['diez']],
 fr:[['zéro'],['un'],['deux'],['trois'],['quatre'],['cinq'],['six'],['sept'],['huit'],['neuf'],['dix']],
 it:[['zero'],['uno'],['due'],['tre'],['quattro'],['cinque'],['sei'],['sette'],['otto'],['nove'],['dieci']],
 ru:[['ноль'],['один'],['два'],['три'],['четыре'],['пять'],['шесть'],['семь'],['восемь'],['девять'],['десять']],
 tr:[['sıfır'],['bir'],['iki'],['üç'],['dört'],['beş'],['altı'],['yedi'],['sekiz'],['dokuz'],['on']],
 zh:[['零','〇'],['一'],['二','两'],['三'],['四'],['五'],['六'],['七'],['八'],['九'],['十']],
 ja:[['ゼロ','れい','零'],['いち','一'],['に','二'],['さん','三'],['よん','し','四'],['ご','五'],['ろく','六'],['なな','しち','七'],['はち','八'],['きゅう','く','九'],['じゅう','十']]
};
function numberValue(v:string,locale:string){const text=normalizeSpeech(v,locale).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));if(/^\d+$/.test(text)&&Number(text)<=10)return Number(text);return (numberWords[locale.split('-')[0]]||[]).findIndex(words=>words.some(w=>normalizeSpeech(w,locale)===text));}
export function speechMatches(heard:string,target:string,locale:string){const h=normalizeSpeech(heard,locale),t=normalizeSpeech(target,locale);const hn=numberValue(heard,locale),tn=numberValue(target,locale);if(hn>=0&&tn>=0)return hn===tn;if(!h||!t)return false;if(h===t)return true;const hw=h.split(' '),tw=t.split(' ');if(tw.length===1&&hw.includes(t))return true;const limit=Array.from(t).length>=8?2:Array.from(t).length>=4?1:0;return limit>0&&distance(h,t)<=limit;}
export function createSpeechController({Recognition,target,locale,onState,setTimer=setTimeout,clearTimer=clearTimeout}:{Recognition:any;target:string;locale:string;onState:(s:SpeechState)=>void;setTimer?:typeof setTimeout;clearTimer?:typeof clearTimeout}){
 let rec:any=null,serial=0,timer:ReturnType<typeof setTimeout>|null=null,attempts=0;
 const cancel=()=>{serial++;if(timer)clearTimer(timer);timer=null;const r=rec;rec=null;if(r){r.onstart=r.onresult=r.onerror=r.onend=r.onnomatch=r.onspeechstart=null;try{r.abort();}catch{}}};
 function start(){cancel();if(!Recognition){onState({kind:'blocked',message:'المتصفح لا يدعم التعرف على الكلام. جرّب Chrome أو Edge، أو تخطّي لتعذّر المايك.'});return;}const id=serial;let done=false,heard='',started=false,startedAt=0;const r=new Recognition();rec=r;r.lang=locale;r.continuous=false;r.interimResults=true;r.maxAlternatives=5;
 const finish=(kind:SpeechState['kind'],message:string)=>{if(id!==serial||done)return;done=true;cancel();onState({kind,message,heard});};
 const miss=()=>{if(id!==serial||done)return;attempts++;finish(attempts>=2?'skip':'retry',heard?(attempts>=2?'سمعتك، بس مش قادر أتعرّف على الكلمة. جرّب تاني أو اضغط تخطّي.':'سمعتك. اسمع الكلمة وقولها مرّة كمان.'):attempts>=2?'مش قادر أسمعك. اضغط تخطّي، أو جرّب المايك تاني.':'مسمعتش كلام واضح. قولها مرّة كمان.');};
 const arm=(ms:number)=>{if(timer)clearTimer(timer);timer=setTimer(miss,ms);};
 r.onstart=()=>{if(id!==serial)return;started=true;startedAt=Date.now();if(timer)clearTimer(timer);onState({kind:'listening',message:'بسمعك... قول الكلمة دلوقتي.'});timer=setTimer(miss,3000);};
 r.onspeechstart=()=>{if(id!==serial||done||!started)return;arm(Math.max(1,Math.min(3000,8000-(Date.now()-startedAt))));};
 r.onresult=(e:any)=>{if(id!==serial||done)return;const remaining=8000-(Date.now()-startedAt);if(started&&remaining>0)arm(Math.min(3000,remaining));for(let i=0;i<(e.results?.length||0);i++){const result=e.results[i];for(let j=0;j<result.length;j++){const text=String(result[j]?.transcript||'').trim();if(text)heard=text;if(speechMatches(text,target,locale)){finish('success','برافو! المتصفح اتعرّف على الكلمة.');return;}}}if(heard)onState({kind:'listening',message:'سمعتك... جرّب تقول الكلمة بوضوح.',heard});};
 r.onerror=(e:any)=>{if(e.error==='no-speech'){miss();return;}finish('blocked',e.error==='not-allowed'||e.error==='service-not-allowed'?'إذن المايك غير متاح. اسمح به من المتصفح ثم جرّب، أو تخطّي لتعذّر المايك.':e.error==='language-not-supported'?'لغة التدريب غير مدعومة في خدمة التعرف على الكلام بالمتصفح ده. جرّب متصفح تاني أو تخطّي.':e.error==='audio-capture'?'الميكروفون غير متاح أو مستخدم في تطبيق تاني. راجعه ثم جرّب أو تخطّي.':'خدمة التعرف على الكلام توقفت أو الشبكة غير متاحة. ده مش خطأ في نطقك. جرّب أو تخطّي.');};
 r.onend=()=>{if(started)miss();else finish('blocked','التعرف على الكلام لم يبدأ. راجع إذن المايك ثم جرّب أو تخطّي.');};r.onnomatch=miss;
 timer=setTimer(()=>finish('blocked','المايك لم يبدأ. راجع نافذة إذن المتصفح ثم جرّب أو تخطّي.'),15000);try{r.start();}catch{finish('blocked','تعذّر بدء المايك. جرّب تاني أو تخطّي.');}
 }
 return {start,cancel};
}
