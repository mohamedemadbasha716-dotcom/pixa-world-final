'use client';
let audio:HTMLAudioElement|null=null,sequence=0;
let inventory:Promise<{files:Record<string,string>;phrases:Record<string,string>}>|null=null;
// Stage audio that has already been fetched and decoded, keyed by the inventory
// key. A stage that opens on a cold element sits in silence while the file
// loads; the stage before it warms the element instead, so the sound starts the
// moment the stage does.
const ready=new Map<string,HTMLAudioElement>();
function inventoryOnce(){inventory??=fetch('/api/english-adventure/identity-audio',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('audio_access');return r.json()});return inventory;}
function keyFor(files:Record<string,string>,text:string){return Object.keys(files).find(k=>k.toLowerCase()===text.toLowerCase());}
export function stopPracticeAudio(){sequence++;audio?.pause();audio=null;if(typeof window!=='undefined')window.speechSynthesis?.cancel();}
/** Fetch the letter's and the word's own takes before their stage opens. */
export async function preloadPracticeAudio(texts:string[]){
  try{
    const {files}=await inventoryOnce();
    for(const text of texts){
      if(!text)continue;
      const key=keyFor(files,text);
      if(!key||ready.has(key))continue;
      const el=new Audio(files[key]);
      el.preload='auto';
      ready.set(key,el);
      el.load();
    }
  }catch{/* warming is best effort: a cold stage still plays, only later */}
}
/**
 * Play a recorded take and nothing else. When the take is missing this returns
 * 'missing' and stays silent: a guide line or a number must sound like the
 * character or not speak at all, never like the device voice.
 */
export async function playPracticeTake(text:string):Promise<'played'|'missing'|'blocked'>{
  stopPracticeAudio();const current=sequence;
  try{
    const {files}=await inventoryOnce();
    if(current!==sequence)return 'blocked';
    const key=keyFor(files,text);
    if(!key)return 'missing';
    const warmed=ready.get(key);
    audio=warmed??new Audio(files[key]);
    if(typeof window!=='undefined')(window as unknown as {__pixaTakeEl?:HTMLAudioElement}).__pixaTakeEl=audio;
    if(warmed){try{warmed.currentTime=0}catch{/* not seekable yet */}}
    await audio.play();
    return 'played';
  }catch(err){
    const why=(err as DOMException|undefined)?.name;
    return why==='NotAllowedError'?'blocked':'missing';
  }
}
export async function speakPractice(text:string){stopPracticeAudio();const current=sequence;try{const {files,phrases}=await inventoryOnce();if(current!==sequence)return;const key=keyFor(files,text);const status=document.getElementById('identity-audio-status');const clearStatus=()=>{const s=document.getElementById('identity-audio-status');if(s&&current===sequence&&s.textContent?.startsWith('بيتشغّل الصوت'))s.textContent='';};if(key){if(status)status.textContent=phrases[key]?'التسجيل الكامل: '+phrases[key]:(text.includes(' ')?'تسجيل مرفق: '+text:'بيتشغّل الصوت…');const warmed=ready.get(key);audio=warmed??new Audio(files[key]);
    if(typeof window!=='undefined')(window as unknown as {__pixaTakeEl?:HTMLAudioElement}).__pixaTakeEl=audio;if(warmed){try{warmed.currentTime=0}catch{/* not seekable yet */}}audio.onended=clearStatus;audio.onerror=clearStatus;await audio.play();}else{if(status)status.textContent=text.includes(' ')?'صوت الجهاز الإنجليزي، الجودة حسب الجهاز: '+text:'بيتشغّل الصوت…';const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.8;u.onend=clearStatus;u.onerror=clearStatus;window.speechSynthesis.speak(u);}}catch(err){const why=(err as DOMException|undefined)?.name;const status=document.getElementById('identity-audio-status');if(why==='AbortError'||why==='NotAllowedError'){if(status)status.textContent='';return}if(status)status.textContent='الصوت لم يعمل · '+text;}}
