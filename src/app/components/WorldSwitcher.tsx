'use client';
import {useRouter} from 'next/navigation';

/** Persistent world switcher: jump between Kids and Adults worlds, or reopen the cosmic gateway. */
export default function WorldSwitcher({onOpenGateway,onKids}:{onOpenGateway:()=>void;onKids:()=>void}){
 const router=useRouter();
 return <nav dir="rtl" aria-label="التنقل بين العوالم" className="fixed bottom-4 right-4 z-[800] flex items-center gap-2 rounded-full px-3 py-2 shadow-2xl border-2"
   style={{background:'rgba(10,16,48,0.92)',borderColor:'#5f6fd8',backdropFilter:'blur(6px)'}}>
  <span aria-hidden="true" className="text-lg">🌌</span>
  <button onClick={onKids} className="rounded-full px-3 py-1.5 text-sm font-black text-white transition-transform hover:scale-105" style={{background:'#c9407f'}}>🦁 عالم الأطفال</button>
  <button onClick={()=>router.push('/adults-world')} className="rounded-full px-3 py-1.5 text-sm font-black transition-transform hover:scale-105" style={{background:'#f5a623',color:'#12333f'}}>🧳 عالم الكبار</button>
  <button onClick={onOpenGateway} aria-label="افتح بوابة العوالم" className="rounded-full px-3 py-1.5 text-sm font-black text-white transition-transform hover:scale-105" style={{background:'#3d49b8'}}>✨ البوابة</button>
 </nav>;
}
