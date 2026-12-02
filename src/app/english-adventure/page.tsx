 'use client';
import Review from '../english-identity/Review';
import Letters from '../english-identity/Lesson';
import Numbers from '../english-identity/Numbers';
import LegacySetup from '../english-identity/LegacySetup';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {supabase} from '@/lib/supabase';
export default function EnglishAdventurePage(){
 const [hero,setHero]=useState<'boy'|'girl'|null>(null),[heroName,setHeroName]=useState(''),[started,setStarted]=useState(false);
 const [practice,setPractice]=useState(false),[mapId,setMapId]=useState('1'),[flow,setFlow]=useState<''|'letters'|'numbers'>('');
 const identity=useRef<string|null>(null),lastToken=useRef(''),opened=useRef(false);
 const [authRequired,setAuthRequired]=useState(false),[warning,setWarning]=useState(''),[authRetry,setAuthRetry]=useState(0);
 const [ready,setReady]=useState(false),[message,setMessage]=useState('بنفتح رحلتك المرتبطة بحسابك...');
 useEffect(()=>{let active=true;let version=0,controller:AbortController|null=null;const preview=new URLSearchParams(window.location.search).get('practice')==='1';setPractice(preview);const chosenMap=new URLSearchParams(window.location.search).get('map')||'1';setMapId(['1','2','3','4','5'].includes(chosenMap)?chosenMap:'1');{const f=new URLSearchParams(window.location.search).get('flow');setFlow(!preview&&(f==='letters'||f==='numbers')?f:'')}
 const refresh=async(session?:any)=>{const current=++version;controller?.abort();controller=new AbortController();try{const {data,error}=session?{data:{session},error:null}:await supabase.auth.getSession();if(!active||current!==version)return;if(error)throw Error('تعذّر تحديث الاتصال بحسابك. جرّب تاني.');if(!data.session){setAuthRequired(true);setReady(false);opened.current=false;throw Error('سجّل دخولك للمتابعة.')}setAuthRequired(false);const userId=data.session.user?.id;if(!userId)throw Error('تعذّر التحقق من هوية الحساب.');if(identity.current&&identity.current!==userId){opened.current=false;setReady(false);setStarted(false);setHeroName('');setHero(null)}identity.current=userId;
 const response=await fetch('/api/english-adventure/bootstrap'+(preview?'?practice=1':''),{method:'POST',headers:{Authorization:`Bearer ${data.session.access_token}`,'Content-Type':'application/json'},body:'{}',cache:'no-store',signal:controller.signal});
 if(!response.ok)throw Error('تعذّر تحديث الاتصال. لو الحفظ وقف أعد المحاولة.');if(active&&current===version){lastToken.current=data.session.access_token;opened.current=true;setReady(true);setWarning('')}
 }catch(e){if(active&&current===version){const text=e instanceof Error?e.message:'تعذّر الاتصال.';setMessage(text);setWarning(text);if(!opened.current)setReady(false)}}};
 void refresh();const {data}=supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'){controller?.abort();version++;identity.current=null;lastToken.current='';opened.current=false;setAuthRequired(true);setReady(false);setStarted(false);setHeroName('');setHero(null);setMessage('اتسجل خروجك.');void fetch('/api/english-adventure/bootstrap',{method:'DELETE',headers:{'Content-Type':'application/json'},body:'{}'})}else if(event==='TOKEN_REFRESHED'||event==='SIGNED_IN'){const changed=!!identity.current&&session?.user?.id!==identity.current;if(changed){controller?.abort();version++;opened.current=false;setReady(false);setStarted(false);setHeroName('');setHero(null)}if(changed||!identity.current||session?.access_token!==lastToken.current){const queued=version;setTimeout(()=>{if(active&&version===queued)void refresh(session)},0)}}});
 return()=>{active=false;version++;controller?.abort();data.subscription.unsubscribe()};},[authRetry]);
 if(ready&&practice&&!started)return <LegacySetup onStart={(name,character)=>{setHeroName(name);setHero(character);setMapId('1');setStarted(true)}}/>;
 if(ready&&practice&&started&&mapId==='1')return <Review/>;
 if(ready&&!practice&&flow){const back=()=>{window.location.href='/english-adventure?map='+mapId};return flow==='letters'?<Letters member onExit={back} onCharacter={back}/>:<Numbers member onExit={back} onCharacter={back}/>}
 if(ready)return <div>{practice&&<div dir="rtl" className="flex items-center justify-between gap-3 flex-wrap p-3 bg-[#173d44] text-[#fff0ce]"><span>رحلة {heroName} · {hero==='girl'?'البطلة المستكشفة':'البطل المستكشف'} · تجربة بلا حفظ</span><button onClick={()=>setStarted(false)} className="underline">تغيير الشخصية والاسم</button><Link href="/" className="underline">الصفحة الرئيسية</Link></div>}<iframe title="جزيرة البدايات، الإنجليزية" src={'/api/english-adventure/play'+(practice?'?practice=1&map='+mapId:'?map='+mapId)} style={{width:'100%',height:practice?'calc(100dvh - 64px)':'100dvh',border:0,display:'block'}}/></div>;
 return <main dir="rtl" className="min-h-screen bg-[#11192f] text-[#f5e9d0] flex items-center justify-center p-8"><section className="max-w-lg text-center">{authRequired?<><h1>سجّل دخولك للمتابعة</h1><p role="status">{message}</p><Link href="/login?next=english-entry" className="inline-block mt-8 rounded-xl bg-[#edc27a] text-slate-900 px-6 py-3 font-bold">دخول المنصة</Link></>:warning?<><p role="alert">{warning}</p><button onClick={()=>setAuthRetry(n=>n+1)}>إعادة المحاولة</button></>:<p role="status">بنفتح رحلتك...</p>}</section></main>
}
