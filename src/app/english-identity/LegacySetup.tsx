'use client';
import {useState} from 'react';
import {ArrowLeft,Sparkles} from 'lucide-react';
/*
  The English gate renders on the same stage as the other languages: one full
  viewport, the gate picture fixed behind it, the name field around the middle
  and the two heroes side by side near the bottom, with the start button under
  them. It used to be a document-flow column, so at phone width the heroes and
  the start button sat two screens below the name field.
*/
export default function LegacySetup({onStart,member=false}:{onStart:(name:string,character:'boy'|'girl')=>void;member?:boolean}){
const [heroName,setHeroName]=useState(''),[selectedHero,setSelectedHero]=useState<string|null>(null);const isSaving=false;
const heroes=[{id:'boy',name:'البطل الشجاع',color:'#4CC9F0',img:'/characters/boy-3d.webp'},{id:'girl',name:'البطلة العبقرية',color:'#F72585',img:'/characters/girl-3d.webp'}];
const handleStartJourney=()=>{if(heroName.trim()&&(selectedHero==='boy'||selectedHero==='girl'))onStart(heroName.trim(),selectedHero as 'boy'|'girl')};
return (
      <div dir="rtl" className="relative h-[100dvh] w-full overflow-hidden bg-[#07090D] text-white" style={{ fontFamily: "'Tajawal', sans-serif" }}>
        {/* خلفية الخطوة: عالم الإنجليزية نفسه، بنفس أسلوب خطوات باقي اللغات */}
        <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
          <picture>
            <source media="(max-width: 767px)" srcSet="/api/english-adventure/identity-art/map-1-portrait.webp" />
            <img src="/api/english-adventure/identity-art/map.webp" alt="" className="h-full w-full object-cover" />
          </picture>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(7,9,13,.5) 0%, rgba(7,9,13,.62) 40%, rgba(7,9,13,.92) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 78% 62% at 50% 46%, rgba(7,9,13,.55) 0%, rgba(7,9,13,.28) 55%, rgba(7,9,13,0) 100%)' }} />
        </div>

        <div className="relative z-10 flex h-full w-full flex-col">
          <header className="flex items-center justify-between gap-3 px-4 pt-3 md:px-6 md:pt-5">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-gradient-to-r from-blue-500/20 to-red-500/20 px-3 py-1.5">
              <span className="text-lg md:text-2xl">EN</span>
              <span className="text-[11px] font-black md:text-sm">English Adventure</span>
            </div>
            <button onClick={() => location.assign('/')} className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-[11px] font-bold text-gray-200 backdrop-blur-sm transition-colors hover:text-white md:text-xs">
              <ArrowLeft size={14} /> العودة للرئيسية
            </button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1.5 px-4 text-center md:gap-2">
            <p className="max-w-[34rem] text-[10px] leading-4 text-amber-200 md:text-sm">{member?'اسمك وشخصيتك محفوظين على جهازك، وتقدمك بيتحفظ على حسابك':'تجربة بلا حفظ · الاسم والشخصية والنقاط مؤقتة، واعمل حساب عشان تكمّل من مكانك'}</p>
            <img src="/api/english-adventure/identity-art/leo.webp" alt="ليو" className="h-12 object-contain [@media(max-height:700px)]:h-9 md:h-24"/>
            <h1 className="text-xl font-black leading-7 md:text-4xl md:leading-tight">أهلاً بك في عالم الإنجليزية!</h1>
            <p className="text-[11px] font-bold leading-5 text-white/60 md:text-base">ليو الأسد في انتظارك عشان تبدأوا الرحلة سوا</p>
            <input
              type="text"
              value={heroName}
              onChange={e => setHeroName(e.target.value.slice(0,24))}
              placeholder="...اكتب اسمك الشجاع هنا"
              className="mt-2 block w-full max-w-[22rem] rounded-xl border-2 border-white/25 bg-[#10243ee8] px-4 py-2 text-center text-lg font-black outline-none transition-all placeholder:text-white/40 focus:border-[#4CC9F0] md:mt-3 md:max-w-lg md:py-3 md:text-2xl"
            />
          </div>

          <div className="px-4 pb-[calc(env(safe-area-inset-bottom)+160px)] md:px-6">
            <div className="mx-auto flex w-full max-w-[30rem] items-end justify-center gap-3 md:max-w-xl md:gap-8">
              {heroes.map(hero => (
                <button key={hero.id} type="button" aria-pressed={selectedHero === hero.id} onClick={() => setSelectedHero(hero.id)}
                  className={`group relative flex min-w-0 flex-1 flex-col items-center rounded-2xl border-2 bg-[#10243ee8] px-1 pb-1 pt-1 transition-all ${selectedHero === hero.id ? 'border-[#ffe1a8] shadow-[0_0_18px_#f3c77f88]' : 'border-transparent'}`}>
                  <span className="pointer-events-none absolute inset-x-3 top-4 h-20 rounded-full opacity-20 blur-2xl md:h-28" style={{ backgroundColor: hero.color }} />
                  <img src={hero.img} alt={hero.name} className="relative z-10 h-[clamp(72px,12vh,160px)] w-full object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.6)]"/>
                  <span className="mt-0.5 block text-[11px] font-black md:text-base">{hero.name}</span>
                  <span className={`mt-1 w-full rounded-full px-2 py-1 text-[10px] font-black md:text-sm ${selectedHero === hero.id ? 'bg-white text-black' : 'border border-white/20 text-white/80'}`}>اختار بطلك</span>
                </button>
              ))}
            </div>
            <button onClick={handleStartJourney} disabled={!heroName.trim() || !selectedHero || isSaving}
              className="group mx-auto mt-2.5 flex w-full max-w-[22rem] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4CC9F0] to-[#7209B7] px-6 py-3 text-base font-black transition-all disabled:cursor-not-allowed disabled:opacity-30 md:mt-4 md:max-w-sm md:py-4 md:text-xl">
              ابدأ رحلتك مع ليو
              {!isSaving && <Sparkles className="text-white transition-transform group-hover:rotate-12" size={18}/>}
            </button>
          </div>
        </div>
      </div>
);}
