'use client';
import {useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowLeft,Sparkles} from 'lucide-react';
export default function LegacySetup({onStart,member=false}:{onStart:(name:string,character:'boy'|'girl')=>void;member?:boolean}){
const [heroName,setHeroName]=useState(''),[selectedHero,setSelectedHero]=useState<string|null>(null);const isSaving=false;
const heroes=[{id:'boy',name:'البطل الشجاع',color:'#4CC9F0',img:'/characters/boy-3d.webp'},{id:'girl',name:'البطلة العبقرية',color:'#F72585',img:'/characters/girl-3d.webp'}];
const handleStartJourney=()=>{if(heroName.trim()&&(selectedHero==='boy'||selectedHero==='girl'))onStart(heroName.trim(),selectedHero)};
return (
      <div dir="rtl" className="relative w-full min-h-screen bg-[#07090D] text-white pb-20 overflow-hidden" style={{ fontFamily: "'Tajawal', sans-serif" }}>
        {/* خلفية الخطوة: عالم الإنجليزية نفسه، بنفس أسلوب خطوات باقي اللغات */}
        <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
          <picture>
            <source media="(max-width: 767px)" srcSet="/api/english-adventure/identity-art/map-1-portrait.webp" />
            <img src="/api/english-adventure/identity-art/map.webp" alt="" className="h-full w-full object-cover" />
          </picture>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(7,9,13,.55) 0%, rgba(7,9,13,.72) 42%, rgba(7,9,13,.9) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 78% 62% at 50% 46%, rgba(7,9,13,.62) 0%, rgba(7,9,13,.3) 55%, rgba(7,9,13,0) 100%)' }} />
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-gradient-to-b from-[#4CC9F0]/15 to-transparent blur-[140px] pointer-events-none" />

        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-5xl mx-auto px-6 relative z-10 mt-4 space-y-16">
          <header className="flex flex-wrap gap-3 justify-between items-center py-6">
            <button onClick={() => location.assign('/')} className="flex items-center gap-2 text-xs font-bold text-gray-200 hover:text-white transition-colors bg-black/45 px-4 py-2 rounded-xl border border-white/15 backdrop-blur-sm">
              <ArrowLeft size={14} /> العودة للرئيسية
            </button>
            <div className="flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-red-500/20 px-4 py-2 rounded-xl border border-white/10">
              <span className="text-2xl">EN</span>
              <span className="font-black text-sm">English Adventure</span>
            </div>
          </header>

          <p className="text-center text-amber-200 text-xs md:text-sm px-2">{member?'اسمك وشخصيتك محفوظين على جهازك، وتقدمك بيتحفظ على حسابك':'تجربة بلا حفظ · الاسم والشخصية والنقاط مؤقتة، واعمل حساب عشان تكمّل من مكانك'}</p>

          <div className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="mb-4"><img src="/api/english-adventure/identity-art/leo.webp" alt="ليو" className="h-24 mx-auto object-contain"/></motion.div>
            <h1 className="text-3xl md:text-4xl font-black mb-3">أهلاً بك في عالم الإنجليزية!</h1>
            <p className="text-white/60 font-bold">ليو الأسد في انتظارك عشان تبدأوا الرحلة سوا</p>
          </div>

          <input
            type="text"
            value={heroName}
            onChange={e => setHeroName(e.target.value.slice(0,24))}
            placeholder="...اكتب اسمك الشجاع هنا"
            className="w-full max-w-lg mx-auto block bg-transparent border-b-2 border-white/20 focus:border-[#4CC9F0] text-center font-black text-2xl py-4 outline-none transition-all placeholder:text-white/40"
          />

          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {heroes.map(hero => (
              <div key={hero.id} className="flex flex-col items-center group">
                <motion.div onClick={() => setSelectedHero(hero.id)} whileHover={{ y: -10 }} className="relative cursor-pointer flex flex-col items-center">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity rounded-full blur-2xl" style={{ backgroundColor: hero.color }} />
                  <img src={hero.img} alt={hero.name} className="w-48 h-56 object-contain relative z-10 drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)]" />
                </motion.div>
                <h3 className="text-xl font-black mt-6 mb-4">{hero.name}</h3>
                <button onClick={() => setSelectedHero(hero.id)}
                  className={`px-8 py-3 rounded-full font-black border-2 transition-all ${selectedHero === hero.id ? 'bg-white text-black' : 'border-white/20 hover:border-white'}`}>
                  اختار بطلك
                </button>
              </div>
            ))}
          </section>

          {!member&&<p className="text-center text-amber-200 text-sm">معاينة المالك فقط · الاسم والشخصية والنقاط مؤقتة، بلا حفظ</p>}<div className="flex justify-center pt-10 pb-20">
            <motion.button onClick={handleStartJourney} disabled={!heroName || !selectedHero || isSaving} whileHover={{ scale: isSaving ? 1 : 1.05 }}
              className="group relative px-12 py-5 bg-gradient-to-r from-[#4CC9F0] to-[#7209B7] rounded-full font-black text-2xl flex items-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
              ابدأ رحلتك مع ليو
              {!isSaving && <Sparkles className="text-white group-hover:rotate-12 transition-transform" />}
            </motion.button>
          </div>
        </motion.main>
      </div>
);}
