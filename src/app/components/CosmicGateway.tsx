'use client';
import {useRouter} from 'next/navigation';

/** Cosmic gateway entry: two world portals over the clay storybook art. */
export default function CosmicGateway({onKids,onSkip}:{onKids:()=>void;onSkip:()=>void}){
 const router=useRouter();
 return <div dir="rtl" className="fixed inset-0 z-[999] flex flex-col items-center justify-between overflow-hidden" style={{background:'#0a1030'}}>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/adults-world/cosmic-gateway.webp" alt="" className="absolute inset-0 w-full h-full object-cover" style={{opacity:0.85}}/>
  <div className="absolute inset-0" style={{background:'linear-gradient(rgba(10,16,48,0.35),rgba(10,16,48,0.05) 40%,rgba(10,16,48,0.75))'}}/>
  <header className="relative z-10 pt-10 text-center px-4">
   <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">بيكسا ورلد</h1>
   <p className="mt-2 text-lg md:text-xl font-bold" style={{color:'#ffe9b0'}}>بوابة عوالم اللغات · اختار عالمك وابدأ الرحلة</p>
  </header>
  <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 px-6 pb-10">
   <button onClick={onKids} className="group rounded-3xl p-6 text-right border-4 transition-transform hover:scale-[1.03] shadow-2xl"
     style={{background:'linear-gradient(135deg,#ff9ec7,#ffb36b)',borderColor:'#ffe3f0'}}>
     <div className="text-4xl">🦁</div>
     <h2 className="mt-2 text-2xl font-black" style={{color:'#5b2040'}}>عالم الأطفال</h2>
     <p className="font-bold" style={{color:'#7a3556'}}>من 6 لـ 11 سنة · مغامرة خرائط وحروف وكلام مع الأسد ليو</p>
     <span className="mt-3 inline-block rounded-full px-5 py-2 font-black text-white" style={{background:'#c9407f'}}>ادخل عالم الأطفال ←</span>
   </button>
   <button onClick={()=>router.push('/adults-world')} className="group rounded-3xl p-6 text-right border-4 transition-transform hover:scale-[1.03] shadow-2xl"
     style={{background:'linear-gradient(135deg,#0f4c5c,#1b7a8c)',borderColor:'#cdeef5'}}>
     <div className="text-4xl">🧳</div>
     <h2 className="mt-2 text-2xl font-black text-white">عالم الكبار</h2>
     <p className="font-bold" style={{color:'#cdeef5'}}>من 11 سنة وأكبر · الألمانية من الحياة اليومية في ألمانيا، مستوى بمستوى لحد C1</p>
     <span className="mt-3 inline-block rounded-full px-5 py-2 font-black" style={{background:'#f5a623',color:'#12333f'}}>ادخل عالم الكبار ←</span>
   </button>
  </div>
  <button onClick={onSkip} className="relative z-10 mb-6 text-sm font-bold underline" style={{color:'#b9c4ff'}}>تصفح الموقع الرئيسي</button>
 </div>;
}
