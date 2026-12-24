'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {supabase} from '@/lib/supabase';

/*
  A stranger must never be parked on a spinner here. /english-character-and-map,
  /english-phonics-lesson and /english-numbers-lesson all 307 back to this page
  (next.config redirects), so redirecting a guest to them loops forever. The
  English adventure itself is account-only (practice mode is admin-only), so a
  guest gets the English hero plus a clear sign-in / sign-up, immediately.
*/
export default function EnglishEntry(){
 const [message,setMessage]=useState('بنفتح رحلتك...'),[state,setState]=useState<'checking'|'guest'|'login'|'member'|'error'>('checking');
 // Measured 23 Dec: with a backend that never answers this page stayed on «بنفتح رحلتك...» at
 // 3, 6, 9 and 12 seconds. The 3.5s race around getSession was not enough, so after eight
 // seconds the page now uses the error panel it already has - same wording, same retry.
 useEffect(()=>{const t=setTimeout(()=>setState(s=>s==='checking'?'error':s),8000);return()=>clearTimeout(t)},[]);
 useEffect(()=>{if(state==='error')setMessage(m=>m==='بنفتح رحلتك...'?'الاتصال أخد وقت أطول من المعتاد. اضغط إعادة المحاولة، ولو المشكلة كمّلت استنى شوية وجرّب تاني.':m)},[state]);
 useEffect(()=>{let active=true;
  const run=async()=>{try{
    const {data,error}=await Promise.race([supabase.auth.getSession(),new Promise((res)=>setTimeout(()=>res({data:{session:null},error:null}),3500))]) as {data:{session:any},error:any};
    if(!active)return;
    if(error){setState('error');setMessage('تعذّر الاتصال بحسابك. جرّب تاني.');return}
    if(!data.session){/* a visitor with no account walks English as a guest: station 1 only, nothing saved */location.replace('/english-grades');return}
    const r=await fetch('/api/english-adventure/owner',{headers:{Authorization:'Bearer '+data.session.access_token},cache:'no-store'});
    if(!active)return;
    if(r.ok){location.replace('/english-grades');return}
    if(r.status===403){setState('member');setMessage('بنفتح رحلتك المحفوظة بحسابك...');location.replace('/english-grades');return}
    if(r.status===401){setState('login');setMessage('جلسة الدخول محتاجة تتجدد. سجّل دخولك تاني وكمّل.');return}
    setState('error');setMessage('مقدرناش نفتح رحلتك دلوقتي. بياناتك لم تتغير، جرّب تاني.');
  }catch{if(active){setState('error');setMessage('مقدرناش نتصل دلوقتي. جرّب تاني.')}}};
  void run();
  return()=>{active=false};
 },[]);
 return <main dir="rtl" className="min-h-screen bg-[#102e36] text-[#fff0ce] p-8 flex items-center justify-center"><section className="max-w-xl text-center space-y-6">{state!=='checking'&&state!=='member'&&<h1 className="text-3xl font-bold">رحلة الإنجليزي</h1>}<p role="status" className="leading-8">{message}</p>
  {(state==='guest'||state==='login')&&<div className="space-y-3"><Link href="/login" className="block rounded-xl bg-[#edc27a] text-slate-900 px-6 py-3 font-bold">تسجيل الدخول</Link><Link href="/signup" className="block rounded-xl border border-[#edc27a] px-6 py-3 font-bold">اعمل حساب جديد</Link></div>}
  {state==='member'&&<Link href="/english-adventure?map=1" className="underline block">افتح رحلة الإنجليزي</Link>}
  {state==='error'&&<div className="space-y-3"><button onClick={()=>location.reload()} className="block w-full rounded-xl bg-[#edc27a] text-slate-900 px-6 py-3 font-bold">إعادة المحاولة</button><Link href="/login" className="underline block">تسجيل الدخول</Link></div>}
  <Link href="/books" className="underline block">جرّب لغات تانية مجانًا</Link><Link href="/" className="underline block">الرئيسية</Link></section></main>;}
