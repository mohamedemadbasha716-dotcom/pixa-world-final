 'use client';
import Review from '../english-identity/Review';
import Letters from '../english-identity/Lesson';
import Numbers from '../english-identity/Numbers';
import LegacySetup from '../english-identity/LegacySetup';
import {readSharedHero} from '@/lib/sharedHero';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {supabase} from '@/lib/supabase';
import {greetOnMap} from '@/lib/guide/mapGreeting';
import {unlockGuideAudio} from '@/lib/guide/speaker';
/**
 * The five-station curriculum that used to live on this route is retired: its
 * lessons are not the ministry's books. Until the book's six maps have their own
 * entry, this route lands on the book's Grade 1 map rather than on a world with
 * no stations.
 */
const GRADE_ONE_MAP = '/english-grades';
export default function EnglishAdventurePage(){
 const [hero,setHero]=useState<'boy'|'girl'|null>(null),[heroName,setHeroName]=useState(''),[started,setStarted]=useState(false);
 const [practice,setPractice]=useState(false),[mapId,setMapId]=useState('1'),[flow,setFlow]=useState<''|'letters'|'numbers'>('');
 const identity=useRef<string|null>(null),lastToken=useRef(''),opened=useRef(false);
 const [guest,setGuest]=useState(false),[authRequired,setAuthRequired]=useState(false),[warning,setWarning]=useState(''),[authRetry,setAuthRetry]=useState(0);
 const [ready,setReady]=useState(false),[message,setMessage]=useState('بنفتح رحلتك المرتبطة بحسابك...');
 useEffect(()=>{try{const q=new URLSearchParams(location.search);if(!q.get('map')&&!q.get('flow')&&!q.get('practice'))location.replace(GRADE_ONE_MAP)}catch{/* no location, no redirect */}},[]);
 useEffect(()=>{let active=true;let version=0,controller:AbortController|null=null;const preview=new URLSearchParams(window.location.search).get('practice')==='1';setPractice(preview);const chosenMap=new URLSearchParams(window.location.search).get('map')||'1';setMapId('1') /* retired maps 2-5: the app shows the ministry-matched map only */;{const f=new URLSearchParams(window.location.search).get('flow');setFlow(f==='letters'||f==='numbers'?f:'')}
 const refresh=async(session?:any)=>{const current=++version;controller?.abort();controller=new AbortController();try{const {data,error}=session?{data:{session},error:null}:await supabase.auth.getSession();if(!active||current!==version)return;if(!data?.session||data.session.user?.is_anonymous){/* no account, or an anonymous device session: the guest map, which writes nothing */setGuest(true);setPractice(true);setAuthRequired(false);setWarning('');setReady(true);return}if(error)throw Error('تعذّر تحديث الاتصال بحسابك. جرّب تاني.');/* A visitor with no account walks the same English map as a guest: station 1 only, nothing saved, and a sign-up line on top. */
 if(!data.session){setGuest(true);setPractice(true);setAuthRequired(false);setWarning('');setReady(true);return}setAuthRequired(false);const userId=data.session.user?.id;if(!userId)throw Error('تعذّر التحقق من هوية الحساب.');if(identity.current&&identity.current!==userId){opened.current=false;setReady(false);setStarted(false);setHeroName('');setHero(null)}identity.current=userId;
 const response=await fetch('/api/english-adventure/bootstrap'+(preview?'?practice=1':''),{method:'POST',headers:{Authorization:`Bearer ${data.session.access_token}`,'Content-Type':'application/json'},body:'{}',cache:'no-store',signal:controller.signal});
 if(!response.ok)throw Error('تعذّر تحديث الاتصال. لو الحفظ وقف أعد المحاولة.');if(active&&current===version){lastToken.current=data.session.access_token;opened.current=true;setReady(true);setWarning('')}
 }catch(e){if(active&&current===version){const text=e instanceof Error?e.message:'تعذّر الاتصال.';if(!opened.current){/* no lesson was ever opened on this device: a broken or expired session must not wall the visitor out of the guest map, and the dead session is cleared so the next load is clean */void supabase.auth.signOut({scope:'local'}).catch(()=>{});setGuest(true);setPractice(true);setAuthRequired(false);setWarning('');setReady(true);return}setMessage(text);setWarning(text);if(!opened.current)setReady(false)}}};
 void refresh();const {data}=supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'){controller?.abort();version++;identity.current=null;lastToken.current='';opened.current=false;setAuthRequired(false);setGuest(true);setPractice(true);setReady(true);setStarted(false);setHeroName('');setHero(null);setMessage('اتسجل خروجك.');void fetch('/api/english-adventure/bootstrap',{method:'DELETE',headers:{'Content-Type':'application/json'},body:'{}'})}else if(event==='TOKEN_REFRESHED'||event==='SIGNED_IN'){const changed=!!identity.current&&session?.user?.id!==identity.current;if(changed){controller?.abort();version++;opened.current=false;setReady(false);setStarted(false);setHeroName('');setHero(null)}if(changed||!identity.current||session?.access_token!==lastToken.current){const queued=version;setTimeout(()=>{if(active&&version===queued)void refresh(session)},0)}}});
 return()=>{active=false;version++;controller?.abort();data.subscription.unsubscribe()};},[authRetry]);
 const mapOpen=ready&&!flow&&(started||(practice?!!readSharedHero('pixa-en-guest-hero'):(()=>{try{return !!(localStorage.getItem('pixa-en-hero:'+(identity.current||''))||readSharedHero('pixa-en-hero:'+(identity.current||'')))}catch{return false}})()));
 useEffect(()=>{if(!mapOpen)return;greetOnMap()},[mapOpen]);
 useEffect(()=>{const onMessage=(event:MessageEvent)=>{if(event.origin!==window.location.origin)return;const data=event.data as {type?:string;flow?:string;map?:string}|null;if(!data||data.type!=='pixa:start-lesson')return;/* a guest walks the review map: keep the old path */if(practice||!ready)return;if(data.flow!=='letters'&&data.flow!=='numbers')return;/* retired maps 2-5: a lesson message cannot switch the map any more */setFlow(data.flow);try{(event.source as Window|null)?.postMessage({type:'pixa:lesson-mounted'},window.location.origin)}catch{}};window.addEventListener('message',onMessage);return()=>window.removeEventListener('message',onMessage)},[practice,ready]);
 /* A guest opens the letters lesson the same way they open the word lesson: the practice door on a preview build,
    nothing saved, and no name gate in the way. Production never serves practice mode at all. */
 if(ready&&practice&&flow==='letters'){const back=()=>{setFlow('');setStarted(true)};return <Letters guest onExit={back} onCharacter={back}/>}
 if(ready&&practice&&!started){/* a hero already chosen in another language skips the gate */if(readSharedHero('pixa-en-guest-hero'))return <Review guest={guest}/>;return <LegacySetup onStart={(name,character)=>{unlockGuideAudio();try{localStorage.setItem('pixa-en-guest-hero',JSON.stringify({name,hero:character}))}catch{}setHeroName(name);setHero(character);setMapId('1');setStarted(true)}}/>}
 if(ready&&practice&&started&&mapId==='1')return <Review guest={guest}/>;
 if(ready&&!practice&&!flow){const heroKey='pixa-en-hero:'+(identity.current||'');let saved=false;try{saved=!!localStorage.getItem(heroKey);if(!saved){/* a hero chosen in another language comes along */const h=readSharedHero(heroKey);if(h){localStorage.setItem(heroKey,JSON.stringify({name:h.name,hero:h.hero}));saved=true}}}catch{}/* No identity step on the way to the lesson: a signed-in account goes straight to the grade map.
       The hero is stored with a default so nothing downstream has to change. */
       if(!started&&!saved){try{localStorage.setItem(heroKey,JSON.stringify({name:'',hero:'leo'}))}catch{};setStarted(true)}return <Review member initialMap={Number(mapId)||1}/>}
 if(ready&&!practice&&flow){/* العودة للخريطة في نفس الصفحة: الصوت بيفضل مفتوح، والطفل ما بيدوسش تاني عشان ليو يتكلم */const back=()=>{setFlow('');setStarted(true)};return flow==='letters'?<Letters member onExit={back} onCharacter={back}/>:<Numbers member onExit={back} onCharacter={back}/>}
 if(ready)return <div>{practice&&<div dir="rtl" className="flex items-center justify-between gap-3 flex-wrap p-3 bg-[#173d44] text-[#fff0ce]">{guest?<span>سجّل حسابك لحفظ تقدمك · التجربة بلا حفظ</span>:<span>رحلة {heroName} · {hero==='girl'?'البطلة المستكشفة':'البطل المستكشف'} · تجربة بلا حفظ</span>}{guest&&<Link href="/signup" className="rounded-xl bg-[#edc27a] text-slate-900 px-3 py-1 font-bold">اعمل حساب</Link>}<button onClick={()=>setStarted(false)} className="underline">تغيير الشخصية والاسم</button><Link href="/" className="underline">الصفحة الرئيسية</Link></div>}<iframe title="جزيرة البدايات، الإنجليزية" src={'/api/english-adventure/play'+(practice?'?practice=1&map='+mapId:'?map='+mapId)} style={{width:'100%',height:practice?'calc(100dvh - 64px)':'100dvh',border:0,display:'block'}}/></div>;
 return <main dir="rtl" className="min-h-screen bg-[#11192f] text-[#f5e9d0] flex items-center justify-center p-8"><section className="max-w-lg text-center">{authRequired?<><h1>سجّل دخولك للمتابعة</h1><p role="status">{message}</p><Link href="/login?next=english-entry" className="inline-block mt-8 rounded-xl bg-[#edc27a] text-slate-900 px-6 py-3 font-bold">دخول المنصة</Link></>:warning?<><p role="alert">الصفحة دي محتاجة تحديث عشان تفتح. اضغط الزر وهنعيد تحميلها من أول وجديد.</p><button onClick={()=>location.reload()}>حدّث الصفحة</button></>:<p role="status">بنفتح رحلتك...</p>}</section></main>
}
