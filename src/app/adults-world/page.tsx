'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {adultsBootstrap} from './adultsSession';
import map1 from '@/lib/adultsWorld/map1.json';

// Landmark anchors (%) on map1-neighborhood art (1408x768): each day sits ON a
// painted building, like the Kids World landmark maps. [x, y] = building door,
// the tap zone covers the whole building around it.
const pos:[number,number][]=[
 [11,72],  // 1 الوصول — the corner house, bottom left
 [33,44],  // 2 مدرسة اللغة — the grand columned building
 [40,53],  // 3 الأرقام والفلوس — the bank door
 [94,36],  // 4 العيلة والشغلانات — the townhouse row, right door
 [86,44],  // 5 الشقة — the townhouse row, left door
 [66,42],  // 6 في السوبر ماركت — the bakery shop front
 [47,24],  // 7 يومك من الصبح لليل — the timbered house with the flag
 [74,50],  // 8 وقت الفراغ — the café terrace
 [85,60],  // 9 في المدينة — the terrace offices, bottom right
 [77,33],  // 10 المواعيد — the small house with the blue awning
 [24,61],  // 11 الويك إند — the park pavilion
 [55,20],  // 12 يوم الامتحان — the timbered house hall
];

const KEY='pixa-adults-progress';
export function readProgress():number[]{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(n=>typeof n==='number'):[]}catch{return[]}}
export function writeProgress(days:number[]){localStorage.setItem(KEY,JSON.stringify(days))}

export default function AdultsWorld(){
 const router=useRouter();
 const [done,setDone]=useState<number[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{void adultsBootstrap();setDone(readProgress());setReady(true);const f=()=>setDone(readProgress());window.addEventListener('focus',f);return()=>window.removeEventListener('focus',f)},[]);
 const days=map1.days;
 const open=(i:number)=>{
  const day=days[i];
  const locked=i>0&&!done.includes(days[i-1].id);
  if(locked)return;
  router.push('/adults-world/lesson?day='+day.id);
 };
 return <main dir="rtl" className="min-h-screen" style={{background:'#0b1d26'}}>
  <header className="flex items-center justify-between px-4 py-3 text-white" style={{background:'#12333f'}}>
   <Link href="/" className="text-sm font-bold opacity-80 hover:opacity-100">← البوابة</Link>
   <h1 className="text-lg font-black">رحلة الكبار · الخريطة الأولى · {map1.map.titleAr} (A1)</h1>
   <span className="text-xs opacity-70">{ready?done.length:0} / {days.length} يوم</span>
  </header>
  {/* Mobile-first: on phones the map scrolls sideways at a readable size instead
      of shrinking; on desktop it fits the width. Same pattern as the Kids maps' portrait variant. */}
  <div dir="ltr" className="overflow-x-auto select-none" style={{WebkitOverflowScrolling:'touch'}}>
   <div className="relative mx-auto" style={{aspectRatio:'1408/768',minWidth:760,width:'min(100%, calc((100vh - 130px) * 1.8333))'}}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/adults-world/map1-neighborhood.webp" alt="خريطة الحي" className="absolute inset-0 w-full h-full rounded-b-2xl"/>
    {days.map((d,i)=>{
     const locked=i>0&&ready&&!done.includes(days[i-1].id);
     const passed=ready&&done.includes(d.id);
     return <button key={d.id} onClick={()=>open(i)} aria-label={d.titleAr+' — يوم '+d.id} aria-disabled={locked}
       className="absolute -translate-x-1/2 -translate-y-1/2"
       style={{left:pos[i][0]+'%',top:pos[i][1]+'%',width:'15%',height:'24%',cursor:locked?'not-allowed':'pointer',background:'transparent',border:0,padding:0}}>
       <span className="absolute left-1/2 top-1/2 flex flex-col items-center -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110">
        <span className="flex items-center justify-center rounded-full text-base font-black shadow-xl border-4"
          style={{width:46,height:46,background:locked?'#9aa5a9':passed?'#2f9e63':'#f5a623',borderColor:'#fff',color:'#fff',opacity:locked?0.8:1}}>
          {locked?'🔒':passed?'✓':d.id}
        </span>
        <span className="mt-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold shadow" style={{background:'rgba(255,253,248,0.94)',color:'#3d382c'}}>{d.titleAr}</span>
       </span>
     </button>;
    })}
   </div>
  </div>
  <p className="text-center text-white/70 text-xs py-3">كل رقم يوم كامل: كلمات، جمل، محادثة، مواقف واختبار. خلّص يوم عشان اللي بعده يتفتح.</p>
 </main>;
}
