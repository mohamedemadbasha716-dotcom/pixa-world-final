'use client';
import { signOut as signOutAccount } from '@/lib/auth';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import {supabase} from '@/lib/supabase';
import BookOrbit from './components/BookOrbit';
import CosmicGateway from './components/CosmicGateway';
import WorldSwitcher from './components/WorldSwitcher';
import IntroVideoModal from '@/components/IntroVideoModal';
import { EGYPT_PLANS } from '@/lib/billing/egyptPlans.mjs';
import { useState, useEffect, useRef } from 'react';
import {
  Sparkles, ArrowRight, Sparkle, Globe, Target,
  Star, Zap, BookOpen, Users, Trophy, Heart,
  ChevronLeft, ChevronRight, Play, Shield, Rocket,
  Brain, Gamepad2, GraduationCap, Languages, CheckCircle,
  Clock, Award, Volume2, LineChart, MonitorSmartphone, ShieldCheck
} from 'lucide-react';

const BOOKS_DATA = [
  {
    id: 1,
    title: 'اللغة الألمانية',
    color: '#FFD700',
    img: '/books/german.webp',
    students: '2,340',
    flag: '🇩🇪',
    desc: 'لغة الهندسة والابتكار',
    route: '/character-and-map',
    available: true,
    langCode: 'de'
  },
  {
    id: 2,
    title: 'اللغة الإسبانية',
    color: '#FF6B35',
    img: '/books/spain.webp',
    students: '3,120',
    flag: '🇪🇸',
    desc: 'لغة نصف العالم الغربي',
    route: '/spanish-character-and-map',
    available: true,
    langCode: 'es'
  },
  {
    id: 3,
    title: 'اللغة الإنجليزية',
    color: '#4361EE',
    img: '/books/english-book.webp',
    students: '5,840',
    flag: '🇬🇧',
    desc: 'لغة العالم الأولى',
    route: '/english-entry',
    available: true,
    langCode: 'en'
  },
  {
    id: 4,
    title: 'اللغة الروسية',
    color: '#9D4EDD',
    img: '/books/russian.webp',
    students: '1,890',
    flag: '🇷🇺',
    desc: 'لغة الفضاء والعلوم',
    route: '/language-adventure/russian',
    available: true,
    langCode: 'ru'
  },
  {
    id: 5,
    title: 'اللغة اليابانية',
    color: '#FF4D6D',
    img: '/books/japanese.webp',
    students: '2,750',
    flag: '🇯🇵',
    desc: 'لغة التكنولوجيا والأنمي',
    route: '/language-adventure/japanese',
    available: true,
    langCode: 'ja'
  },
  {
    id: 6,
    title: 'اللغة الصينية',
    color: '#4CC9F0',
    img: '/books/chinees.webp',
    students: '4,100',
    flag: '🇨🇳',
    desc: 'لغة اقتصاد المستقبل',
    route: '/language-adventure/chinese',
    available: true,
    langCode: 'zh'
  },
  {id:7,title:'اللغة الفرنسية',color:'#6D85F5',img:'/books/french-book.webp',students:'',flag:'🇫🇷',desc:'رحلة كلمات وقصص في فرنسا',route:'/language-adventure',available:true,langCode:'fr'},
  {id:8,title:'اللغة الإيطالية',color:'#53AE89',img:'/books/italian-book.webp',students:'',flag:'🇮🇹',desc:'رحلة كلمات وقصص في إيطاليا',route:'/language-adventure/italian',available:true,langCode:'it'},
  {id:9,title:'اللغة التركية',color:'#EF6678',img:'/books/turkish-book.webp',students:'',flag:'🇹🇷',desc:'رحلة كلمات وقصص في تركيا',route:'/language-adventure/turkish',available:true,langCode:'tr'},
];

const MARKETING_MESSAGES = [
 {icon:Brain,color:'#FF4D6D',title:'ممارسة تناسب الأطفال',desc:'كلمات وجمل قصيرة بشرح عربي، يسمعها ويعيدها براحته. معمولة مخصوص للأطفال من 6 لـ 11 سنة.',stat:'خطوة',statLabel:'بعد خطوة'},
 {icon:Globe,color:'#4CC9F0',title:'اختار رحلة اللغة',desc:'9 لغات: إنجليزي وفرنساوي وألماني وإيطالي وإسباني وروسي وصيني وياباني وتركي، وكل لغة رحلة في بلدها.',stat:'لغات',statLabel:'ورحلات مختلفة'},
 {icon:Gamepad2,color:'#9D4EDD',title:'كلمات وصور وتفاعل',desc:'تختار بطاقات وتكوّن كلمات وجملًا وتجرب أنشطة تعليمية. تقدر تعيد المحاولة وترجع للكلمات.',stat:'جرّب',statLabel:'وكرر براحتك'},
 {icon:Shield,color:'#06D6A0',title:'شارك طفلك التجربة',desc:'اختاروا الدرس سوا، واسمعوا واقرؤوا الكلمات. إشراف ولي الأمر مهم، خصوصًا عند استخدام الميكروفون الاختياري.',stat:'معًا',statLabel:'في رحلة التعلم'},
 {icon:Trophy,color:'#FFD700',title:'تقدّم واضح داخل اللعبة',desc:'أنشطة قصيرة ورد فوري بعد كل إجابة. النجوم والتقدم بيتحفظوا في حساب طفلك، وتتابعهم من لوحة ولي الأمر.',stat:'حاول',statLabel:'واتعلم من الرد'},
 {icon:Rocket,color:'#FF6B35',title:'تأسيس خطوة بخطوة',desc:'يبدأ بالحروف والتحية والأرقام والألوان، وكل محطة بتبني على اللي قبلها، بمراجعة في الآخر.',stat:'تعلّم',statLabel:'بالتجربة والمراجعة'},
];

const HOW_IT_WORKS_STEPS = [
  {
    icon: GraduationCap,
    color: '#FF4D6D',
    title: 'سجّل طفلك',
    desc: 'أنشئ حساب مجاني في أقل من دقيقة وحدد عمر طفلك ومستواه',
    emoji: '📝',
    step: 1
  },
  {
    icon: Languages,
    color: '#4CC9F0',
    title: 'اختار اللغة',
    desc: 'افتح مكتبة اللغات واختار الكتاب المناسب، مع ملاحظة حالة كل رحلة',
    emoji: '🌍',
    step: 2
  },
  {
    icon: Gamepad2,
    color: '#9D4EDD',
    title: 'يبدأ المغامرة',
    desc: 'طفلك يدخل عالم ألعاب تفاعلي ويبدأ يتعلم بالصوت والصورة والتفاعل',
    emoji: '🎮',
    step: 3
  },
  {
    icon: Trophy,
    color: '#FFD700',
    title: 'يتقدم ويتفوق',
    desc: 'يكمل أنشطة ويراجع الكلمات. الحفظ والمكافآت يختلفوا حسب المسار',
    emoji: '🏆',
    step: 4
  },
];

const FLOATING_EMOJIS = ['🌟', '🎮', '🚀', '🎯', '✨', '🏆'];

// Stable decoration coordinates prevent server/client hydration mismatches.
function particleValue(index:number,salt:number){const x=Math.sin((index+1)*(salt+11)*12.9898)*43758.5453;return x-Math.floor(x)}
function FloatingParticles() {
  const reduced=useReducedMotion();
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  if(!mounted||reduced)return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0" style={{
        background: `
          radial-gradient(circle at 20% 20%, rgba(255, 77, 109, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 30%, rgba(76, 201, 240, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 40% 70%, rgba(157, 78, 221, 0.18) 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 10% 90%, rgba(255, 107, 53, 0.12) 0%, transparent 50%)
        `
      }} />

      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
        backgroundSize: '30px 30px',
      }} />

      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`bubble-${i}`}
          className="absolute rounded-full"
          style={{
            width: 200 + particleValue(i,1) * 200,
            height: 200 + particleValue(i,2) * 200,
            background: `radial-gradient(circle, ${['#FF4D6D', '#4CC9F0', '#9D4EDD', '#FFD700', '#FF6B35', '#06D6A0'][i]}20 0%, transparent 70%)`,
            left: `${(i * 18) % 100}%`,
            top: `${(i * 25) % 100}%`,
            filter: 'blur(40px)',
          }}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            width: particleValue(i,3) * 4 + 2,
            height: particleValue(i,4) * 4 + 2,
            background: ['#FF4D6D', '#4CC9F0', '#9D4EDD', '#FFD700', '#FF6B35', '#06D6A0', '#ffffff'][Math.floor(particleValue(i,5) * 7)],
            left: `${particleValue(i,6) * 100}%`,
            top: `${particleValue(i,7) * 100}%`,
            boxShadow: `0 0 ${particleValue(i,8) * 10 + 5}px currentColor`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, particleValue(i,9) * 30 - 15, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: particleValue(i,10) * 6 + 4,
            repeat: Infinity,
            delay: particleValue(i,11) * 3,
          }}
        />
      ))}

      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute rounded-full border-2 hidden md:block"
          style={{
            width: 60 + particleValue(i,12) * 80,
            height: 60 + particleValue(i,13) * 80,
            borderColor: ['#FF4D6D', '#4CC9F0', '#9D4EDD', '#FFD700'][i % 4] + '30',
            left: `${particleValue(i,14) * 90}%`,
            top: `${particleValue(i,15) * 90}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            rotate: { duration: 20 + i * 3, repeat: Infinity, ease: 'linear' },
            scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      ))}

      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: `${particleValue(i,16) * 100}%`,
            top: `${particleValue(i,17) * 100}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: particleValue(i,18) * 5,
            ease: 'easeInOut',
          }}
        >
          <Sparkle size={12} className="text-yellow-200" style={{ filter: 'drop-shadow(0 0 8px gold)' }} />
        </motion.div>
      ))}
    </div>
  );
}

export default function PixiHomePage() {
  const reduced=useReducedMotion();
  const [ownerPreview,setOwnerPreview]=useState(false);
  const [gateway,setGateway]=useState(false);
  const [signedIn,setSignedIn]=useState(false);
  const [introOpen,setIntroOpen]=useState(false);
  useEffect(()=>{const real=(x:any)=>!!x&&!x.user?.is_anonymous;supabase.auth.getSession().then(({data})=>setSignedIn(real(data.session)));const {data}=supabase.auth.onAuthStateChange((_e,ses)=>setSignedIn(real(ses)));return()=>data.subscription.unsubscribe();},[]);
  useEffect(()=>{/* بوابة العوالم متوقفة: عالم الكبار متوقف مؤقتًا بقرار المالك */},[]);
  const dismissGateway=()=>{try{localStorage.setItem('pixa-gateway-dismissed','1')}catch{};setGateway(false)};
  // Launch set: five ready languages first, the other four shown as "قريبًا" (owner decision, 14 Dec).
  const SOON:Record<string,string>={};
  const allBooks=BOOKS_DATA.map(book=>book.langCode==='en'?{...book,route:'/english-entry',desc:'المغامرة الجديدة'}:book.langCode==='ru'?{...book,route:'/language-adventure/russian',available:true,desc:'رحلة مير في روسيا'}:book.langCode==='zh'?{...book,route:'/language-adventure/chinese',available:true,desc:'رحلة لان في الصين'}:book.langCode==='ja'?{...book,route:'/language-adventure/japanese',available:true,desc:'رحلة هيكاري في اليابان'}:book);
  const books=[...allBooks.filter(b=>!SOON[b.langCode]),...allBooks.filter(b=>SOON[b.langCode]).map(b=>({...b,available:false,route:'/coming-soon?lang='+SOON[b.langCode]}))];

  useEffect(()=>{let active=true,version=0;const check=async()=>{const run=++version;setOwnerPreview(false);const {data}=await supabase.auth.getSession();if(!data.session)return;try{const response=await fetch('/api/english-adventure/owner',{headers:{Authorization:'Bearer '+data.session.access_token},cache:'no-store'});if(active&&run===version&&response.ok)setOwnerPreview(true);}catch{}};void check();const {data}=supabase.auth.onAuthStateChange(()=>{void check()});return()=>{active=false;version++;data.subscription.unsubscribe()};},[]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  useEffect(()=>{if(reduced){videoRef.current?.pause();setIsPlaying(false)}},[reduced]);

  return (
    <MotionConfig reducedMotion="user"><div className="min-h-screen bg-gradient-to-br from-[#1a1a3e] via-[#2d1b4e] to-[#1e1b4b] text-white font-sans overflow-x-hidden selection:bg-[#FF4D6D] selection:text-white relative" dir="rtl">

      <FloatingParticles />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 1. الهيدر المحدث ليدعم الموبايل والكمبيوتر */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className="w-full max-w-7xl mx-auto px-3 md:px-6 py-3 md:py-4 flex justify-between items-center gap-1 border-b border-white/10 backdrop-blur-xl bg-[#1a1a3e]/50 sticky top-0 z-50"
      >
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3 order-2">
          {/* 👨‍👩‍👧 زر لوحة الآباء */}
          <button 
            onClick={() => window.location.href = '/parents'}
            className="flex items-center justify-center gap-1.5 md:gap-2 text-[11px] md:text-sm font-bold text-gray-300 hover:text-white transition-all duration-300 px-2 sm:px-3 md:px-4 py-2 rounded-xl hover:bg-white/10"
            title="لوحة الآباء"
          >
            <span className="text-base md:text-lg">👨‍👩‍👧</span>
            <span className="hidden md:inline">لوحة الآباء</span>
          </button>

          {/* 👋 زر تسجيل الدخول */}
          {signedIn ? (<>
          <button
            onClick={() => window.location.href = '/parents'}
            className="flex items-center justify-center gap-1.5 md:gap-2 text-[11px] md:text-sm font-bold text-gray-300 hover:text-white transition-all duration-300 px-2 sm:px-3 md:px-4 py-2 rounded-xl hover:bg-white/10"
            title="حسابي"
          >
            <span className="hidden md:inline">حسابي</span>
            <span className="text-base md:text-lg">👤</span>
          </button>
          <button
            onClick={async () => { await signOutAccount(); window.location.href = '/'; }}
            className="flex items-center justify-center gap-1.5 md:gap-2 text-[11px] md:text-sm font-bold text-gray-300 hover:text-white transition-all duration-300 px-2 sm:px-3 md:px-4 py-2 rounded-xl hover:bg-white/10"
            title="تسجيل خروج"
          >
            <span className="md:hidden">خروج</span>
            <span className="hidden md:inline">تسجيل خروج</span>
            <span className="text-base md:text-lg">🚪</span>
          </button>
          </>) : (<button
            onClick={() => window.location.href = '/login'}
            className="flex items-center justify-center gap-1.5 md:gap-2 text-[11px] md:text-sm font-bold text-gray-300 hover:text-white transition-all duration-300 px-2 sm:px-3 md:px-4 py-2 rounded-xl hover:bg-white/10"
            title="تسجيل دخول الأبطال"
          >
            <span className="hidden md:inline">تسجيل دخول الأبطال</span>
            <span className="text-base md:text-lg">👋</span>
          </button>)}

          {/* 🚀 الزر الرئيسي */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,77,109,0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/books'}
            className="bg-gradient-to-r from-[#FF4D6D] to-[#F72585] text-white px-3 sm:px-5 md:px-7 py-2 md:py-3 rounded-xl md:rounded-2xl font-black text-[11px] md:text-sm shadow-lg shadow-[#FF4D6D]/30 flex items-center gap-1.5 md:gap-2 whitespace-nowrap"
          >
            <Rocket size={14} className="hidden sm:block md:w-4 md:h-4" />
            <span>ابدأ</span>
            <span className="hidden sm:inline"> المغامرة</span>
          </motion.button>
        </div>

        <motion.div
          className="flex items-center gap-1.5 md:gap-3 cursor-pointer order-1 flex-shrink-0"
          whileHover={{ scale: 1.02 }}
          onClick={() => window.location.href = '/'}
        >
          <span className="text-xs sm:text-base md:text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-purple-200 whitespace-nowrap">
            PIXA WORLD
          </span>
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-lg md:rounded-2xl bg-gradient-to-tr from-[#FF4D6D] via-[#F72585] to-[#9D4EDD] flex items-center justify-center font-black text-xs md:text-xl shadow-lg shadow-[#FF4D6D]/40 flex-shrink-0"
          >
            P
          </motion.div>
        </motion.div>
      </motion.header>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 2. الهيرو */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="relative w-full max-w-5xl mx-auto text-center px-6 pt-16 md:pt-24 pb-12 space-y-8 z-10">

        {FLOATING_EMOJIS.map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-xl opacity-15 pointer-events-none hidden lg:block"
            style={{
              left: i < 3 ? `${2 + (i * 5)}%` : `${82 + ((i - 3) * 5)}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.span>
        ))}

        {/* Badge علوي */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF4D6D]/20 to-[#9D4EDD]/20 border border-[#FF4D6D]/30 px-5 py-2 rounded-full text-xs font-bold text-white mx-auto backdrop-blur-sm shadow-lg shadow-[#FF4D6D]/10"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
            <Sparkle size={14} className="text-yellow-300" />
          </motion.div>
          <span>أول منصة عربية لتأسيس الأطفال في لغات المستقبل</span>
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
            🌍
          </motion.div>
        </motion.div>

        {/* العنوان الرئيسي */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-5 py-4"
        >
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-4xl font-black text-white/90"
            style={{ textShadow: '0 2px 20px rgba(255,255,255,0.15)' }}
          >
            ابنك يتعلم إنجليزي وألماني وفرنساوي
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
            className="relative inline-flex items-center justify-center gap-4 flex-wrap"
          >
            <h1
              className="relative text-5xl md:text-8xl bg-clip-text text-transparent px-2"
              style={{
                backgroundImage: 'linear-gradient(135deg, #FF4D6D, #F72585, #9D4EDD)',
                WebkitTextFillColor: 'transparent',
                fontFamily: "'Baloo Bhaijaan 2', sans-serif",
                fontWeight: 800,
                lineHeight: '1.4',
                paddingBottom: '0.2em',
              }}
            >
              وهو بيلعب!
            </h1>

            <motion.span
              className="text-5xl md:text-7xl inline-block"
              animate={{
                rotate: [0, -10, 10, -5, 0],
                y: [0, -8, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}
            >
              🎮
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            <h2
              className="text-xl md:text-3xl font-bold text-white/80"
              style={{ textShadow: '0 2px 15px rgba(255,255,255,0.1)' }}
            >
              تأسيس حقيقي من سن 6 لـ 11 سنة
            </h2>
            <motion.span
              className="text-3xl md:text-4xl inline-block"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ filter: 'drop-shadow(0 0 15px rgba(255,77,109,0.6))' }}
            >
              🚀
            </motion.span>
          </motion.div>
        </motion.div>

        {/* البوكس الذهبي */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="relative max-w-3xl mx-auto px-6 py-5 rounded-2xl border-2 backdrop-blur-md"
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.12), rgba(255,107,53,0.08))',
            borderColor: 'rgba(255,215,0,0.35)',
            boxShadow: '0 0 40px rgba(255,215,0,0.15)',
          }}
        >
          <p
            className="text-base md:text-xl font-black text-center leading-relaxed"
            style={{
              color: '#FFD700',
              textShadow: '0 0 15px rgba(255,215,0,0.5), 0 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            مش دروس تقليدية ولا كتب مملة… دي مغامرة تعليمية بصوت وصورة وتفاعل
            <br />
            بأسلوب مش هتلاقوه في أي مدرسة 🌍
          </p>
        </motion.div>

        {/* الوصف */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-medium"
        >
          مع <span className="text-[#FF4D6D] font-black" dir="ltr">PIXA WORLD</span> طفلكم هيتأسس في{' '}
          <span className="text-[#FFD700] font-black">9 لغات: الإنجليزي، الألماني، الفرنساوي، الإيطالي، الإسباني، الروسي، الصيني، الياباني، والتركي</span>{' '}
          بنظام مستويات تدريجي وأسلوب ألعاب يخليه عايز يكمل كل يوم
        </motion.p>

        {/* أزرار CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,77,109,0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/books'}
            className="bg-gradient-to-r from-[#FF4D6D] to-[#F72585] text-white px-10 py-4 rounded-2xl font-black text-base shadow-2xl shadow-[#FF4D6D]/30 flex items-center gap-3"
          >
            <Rocket size={20} />
            ابدأ رحلة طفلك الآن
            <ArrowRight size={18} className="rotate-180" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIntroOpen(true)}
            className="bg-white/10 border border-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-white/15 transition-colors"
          >
            <Play size={16} />
            شاهد كيف يتعلم
          </motion.button>
        </motion.div>

        <p className="text-sm text-white/80 font-bold pt-1">
          أول درس في كل لغة مجاني · بعدها {EGYPT_PLANS.monthly.amountMinor / 100} جنيه في الشهر، أقل من تمن حصة خصوصي واحدة
        </p>

        {/* الإحصائيات */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 pt-6"
        >
          {[
            { icon: Languages, value: 'لغات', label: 'اختار كتاب الرحلة', color: '#4CC9F0' },
            { icon: Gamepad2, value: 'أنشطة', label: 'للمحاولة والتكرار', color: '#9D4EDD' },
            { icon: Shield, value: 'مع طفلك', label: 'شارك التجربة', color: '#06D6A0' },
            { icon: Star, value: 'خطوة بخطوة', label: 'تأسيس من الصفر', color: '#FFD700' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08, y: -3 }}
              className="flex items-center gap-2.5 bg-white/[0.06] border border-white/10 px-4 py-2.5 rounded-xl backdrop-blur-md cursor-default"
            >
              <stat.icon size={18} style={{ color: stat.color, filter: `drop-shadow(0 0 6px ${stat.color}80)` }} />
              <div className="text-right">
                <div className="text-sm font-black" style={{ color: stat.color, textShadow: `0 0 10px ${stat.color}50` }}>
                  {stat.value}
                </div>
                <div className="text-[9px] text-gray-400 font-bold">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* شريط الأعلام */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex justify-center gap-4 pt-4"
        >
          {books.map((book, i) => (
            <motion.div
              key={book.id}
              className="flex flex-col items-center gap-1 cursor-pointer group"
              whileHover={{ scale: 1.2, y: -5 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ y: { duration: 2, repeat: Infinity, delay: i * 0.3 } }}
              onClick={() => window.location.href = book.route}
            >
              <span className="text-2xl md:text-3xl" style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))' }}>
                {book.flag}
              </span>
              <span className="text-[8px] text-gray-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                {book.title.replace('اللغة ', '')}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 3. عرض الكتب - اللغات المتاحة */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="languages" className="w-full max-w-6xl mx-auto px-6 mb-28 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#4CC9F0]/20 border border-[#4CC9F0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#7dd3fc] backdrop-blur-sm">
            <BookOpen size={14} />
            اختار لغة طفلك
          </div>
          <h2 className="text-3xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-purple-100">
            مكتبة لغات لمغامرة طفلكم
          </h2>
          <p className="text-gray-300 text-sm">اختار اللغة من مدار الكتب، وبعدها افتح كتاب الرحلة</p>{ownerPreview&&<div className="rounded-xl border border-amber-200/40 bg-amber-100/10 p-4 text-sm leading-7"><p>حساب المالك يفتح مراجعة كل الدروس بدون تغيير بيانات الطلاب. حساب المتعلم يحفظ التقدم ويفتح المحطات بالترتيب.</p></div>}
        </motion.div>

        <BookOrbit books={books}/>

      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 4. فيديو تعريفي */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-5xl mx-auto px-6 mb-20 z-10 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="relative rounded-[32px] border-2 border-white/15 overflow-hidden shadow-2xl shadow-[#FF4D6D]/20 group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#FF4D6D]/15 via-transparent to-[#4361EE]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />

          <video
            ref={videoRef}
            src="/videos/cover-video.mp4"
            autoPlay={!reduced}
            preload="metadata"
            loop
            muted={isMuted}
            playsInline
            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />

          {/* أزرار التحكم في الفيديو */}
          <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (videoRef.current) {
                  if (isPlaying) {
                    videoRef.current.pause();
                  } else {
                    videoRef.current.play();
                  }
                  setIsPlaying(!isPlaying);
                }
              }}
              className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-lg hover:bg-black/80 transition-colors"
            >
              {isPlaying ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <Play size={18} fill="white" className="mr-[-2px]" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.muted = !isMuted;
                  if (isMuted) {
                    videoRef.current.volume = 1;
                  }
                  setIsMuted(!isMuted);
                }
              }}
              className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-lg hover:bg-black/80 transition-colors"
            >
              {isMuted ? (
                <span className="text-lg">🔇</span>
              ) : (
                <Volume2 size={18} />
              )}
            </motion.button>
          </div>

          <AnimatePresence>
            {isMuted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold text-white shadow-lg cursor-pointer"
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.muted = false;
                    videoRef.current.volume = 1;
                    setIsMuted(false);
                  }
                }}
              >
                <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                  🔇
                </motion.span>
                <span>اضغط لتشغيل الصوت</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a1a3e] to-transparent pointer-events-none" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 5. إزاي بتشتغل المنصة - HOW IT WORKS */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-6xl mx-auto px-6 mb-24 space-y-12 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-[#06D6A0]/20 border border-[#06D6A0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#6ee7b7] backdrop-blur-sm">
            <Target size={14} />
            في 4 خطوات بس
          </div>
          <h2 className="text-3xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-purple-100">
            إزاي طفلكم يبدأ؟
          </h2>
          <p className="text-gray-300 text-sm max-w-lg mx-auto">
            العملية سهلة وبسيطة — في دقائق طفلكم هيبدأ مغامرته التعليمية
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative p-7 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.03] border border-white/[0.12] hover:border-white/25 transition-all duration-500 group cursor-default overflow-hidden backdrop-blur-sm shadow-xl text-center"
            >
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-25 transition-opacity duration-500"
                style={{ backgroundColor: step.color }}
              />

              <div className="relative z-10 space-y-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mx-auto font-black text-lg"
                  style={{
                    backgroundColor: step.color + '25',
                    border: `2px solid ${step.color}50`,
                    color: step.color,
                    boxShadow: `0 0 15px ${step.color}30`,
                  }}
                >
                  {step.step}
                </div>

                <motion.div
                  className="text-4xl"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  {step.emoji}
                </motion.div>

                <h3 className="text-base font-black text-white/95">{step.title}</h3>
                <p className="text-gray-300 font-medium text-[12px] leading-[1.8]">{step.desc}</p>
              </div>

              {i < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -left-3 -translate-y-1/2 z-20">
                  <motion.div
                    animate={{ x: [0, -5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ChevronLeft size={20} className="text-white/30" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 5.5 قسم الآباء والتوافق مع الأجهزة */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="about" className="w-full max-w-6xl mx-auto px-6 mb-24 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[32px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#1a1a3e]/80 to-[#2d1b4e]/80 backdrop-blur-xl flex flex-col lg:flex-row shadow-2xl"
        >
          <div className="p-8 md:p-12 lg:w-1/2 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#06D6A0]/20 border border-[#06D6A0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#6ee7b7] w-fit">
              <ShieldCheck size={14} /> راحة بال للآباء
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
              تقرير لكل طفل.. <br /> وانت عارف هو وصل لفين
            </h2>
            <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed">
              مع الاشتراك بتفتح لوحة ولي الأمر: كل طفل ليه تقرير باسمه، بيتحدّث مع كل درس بيخلّصه.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#4CC9F0]/20 flex items-center justify-center"><LineChart className="text-[#4CC9F0]" size={18} /></div>
                <div>
                  <h4 className="text-white font-black text-sm">الدروس والنجوم في كل لغة</h4>
                  <p className="text-gray-400 text-xs font-bold">كام درس خلّص، وكام نجمة جمع، ونشاطه في أيام الأسبوع.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#9D4EDD]/20 flex items-center justify-center"><MonitorSmartphone className="text-[#9D4EDD]" size={18} /></div>
                <div>
                  <h4 className="text-white font-black text-sm">أكتر من طفل في نفس الحساب</h4>
                  <p className="text-gray-400 text-xs font-bold">كل طفل يكتب اسمه وهو بيلعب، وتقدمه بيتحسب له لوحده. لحد 4 أطفال في الباقة السنوية.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative min-h-[300px] bg-gradient-to-br from-white/5 to-white/0 p-8 flex items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-r border-white/10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#06D6A0]/20 rounded-full blur-[80px]" />
            
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-sm rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF4D6D] to-[#9D4EDD] p-0.5"><img src="/characters/boy-3d.webp" alt="Avatar" className="w-full h-full object-cover rounded-full bg-black" /></div>
                  <div><div className="text-xs font-black text-white">لوحة ولي الأمر</div><div className="text-[9px] text-[#06D6A0] font-bold">مثال لتقرير طفل</div></div>
                </div>
                <div className="text-right"><div className="text-xs font-black text-white">اللغة الألمانية</div><div className="text-[10px] text-gray-400">الخريطة الأولى</div></div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[10px] text-white/80 font-bold mb-1"><span>الدروس اللي خلّصها</span><span>4 من 6</span></div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="w-[67%] h-full bg-[#06D6A0] rounded-full" /></div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-white/80 font-bold mb-1"><span>النجوم اللي جمعها</span><span>11 من 18</span></div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="w-[61%] h-full bg-[#4CC9F0] rounded-full" /></div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 6. ليه تختار PIXA WORLD - المميزات */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-6xl mx-auto px-6 mb-24 space-y-12 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-[#9D4EDD]/20 border border-[#9D4EDD]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#c084fc] backdrop-blur-sm">
            <Sparkles size={14} />
            مميزات حصرية
          </div>
          <h2 className="text-3xl md:text-5xl font-black flex items-center justify-center gap-3 flex-wrap">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-purple-100">
              ليه تختاروا
            </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #FF4D6D, #F72585, #9D4EDD)',
                filter: 'drop-shadow(0 0 20px rgba(247,37,133,0.4))',
              }}
              dir="ltr"
            >
              PIXA WORLD
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-purple-100">
              ؟
            </span>
          </h2>
          <p className="text-gray-300 text-sm max-w-lg mx-auto">
            اكتشفوا كل المميزات اللي بتخلي أطفالكم يحبوا تعلم اللغات
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MARKETING_MESSAGES.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative p-7 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.03] border border-white/[0.12] hover:border-white/25 transition-all duration-500 group cursor-default overflow-hidden backdrop-blur-sm shadow-xl"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{ backgroundColor: msg.color }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{
                      backgroundColor: msg.color + '20',
                      border: `1px solid ${msg.color}40`,
                      boxShadow: `0 0 20px ${msg.color}20`
                    }}
                  >
                    <msg.icon size={26} style={{ color: msg.color, filter: `drop-shadow(0 0 8px ${msg.color}80)` }} />
                  </motion.div>
                  <div className="text-left">
                    <div className="text-2xl font-black" style={{ color: msg.color, textShadow: `0 0 15px ${msg.color}60` }}>{msg.stat}</div>
                    <div className="text-[9px] text-gray-400 font-bold">{msg.statLabel}</div>
                  </div>
                </div>

                <h3 className="text-base font-black mb-3 text-white/95 leading-relaxed">{msg.title}</h3>
                <p className="text-gray-300 font-medium text-[13px] leading-[1.8]">{msg.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 8. CTA Section */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-4xl mx-auto px-6 mb-24 z-10 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[32px] overflow-hidden shadow-2xl shadow-[#FF4D6D]/30"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] via-[#F72585] to-[#9D4EDD]" />
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }} />

          <div className="relative p-10 md:p-16 text-center space-y-6">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl"
            >
              🚀
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg">
              مستقبل طفلكم يبدأ من هنا
            </h2>

            <p className="text-white/90 text-sm md:text-base max-w-md mx-auto font-medium leading-relaxed">
              أول درس في كل لغة مجاني تمامًا وبدون بطاقة ائتمان، والاشتراك بعده باقة مدفوعة تختار مدتها وتدفعها مرة واحدة بتحويل على المحفظة، وبدون تجديد تلقائي.
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm font-bold text-white/90">
              {[
                '✅ أول درس في كل لغة مجاني',
                '✅ بدون بطاقة ائتمان',
                '✅ بدون تجديد تلقائي',
              ].map((point, i) => (
                <span key={i} className="bg-white/15 px-4 py-2 rounded-full backdrop-blur-sm">
                  {point}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,255,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/books'}
                className="bg-white text-[#F72585] px-10 py-4 rounded-2xl font-black text-base shadow-2xl flex items-center gap-3"
              >
                <GraduationCap size={20} />
                ابدأ رحلة طفلك مجاناً
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIntroOpen(true)}
                className="bg-white/15 border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-2"
              >
                <Play size={16} />
                شاهد الفيديو التعريفي
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 9. FAQ - أسئلة شائعة */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="w-full max-w-3xl mx-auto px-6 mb-24 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#FF6B35]/20 border border-[#FF6B35]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#fb923c] backdrop-blur-sm">
            <Zap size={14} />
            أسئلة شائعة
          </div>
          <h2 className="text-3xl md:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-purple-100">
            عندك سؤال؟ الإجابة هنا
          </h2>
        </motion.div>

        <div className="space-y-4">
          {[
            {
              q: 'المنصة مناسبة لأي عمر؟',
              a: 'معمولة للأطفال من 6 لـ 11 سنة، والتعليمات بالعربي. جرّبوا الدرس الأول مجاناً سوا وشوف طفلك هيتبسط قد إيه.',
              color: '#FF4D6D'
            },
            {
              q: 'هل المنصة مجانية؟',
              a: 'أول درس في كل لغة مجاني تمامًا وبدون بطاقة ائتمان، والاشتراك بعده باقة مدفوعة تختار مدتها وتدفعها مرة واحدة بتحويل على المحفظة، وبدون تجديد تلقائي.',
              color: '#4CC9F0'
            },
            {
              q: 'إزاي طفلي هيتعلم نطق صح؟',
              a: 'كل حرف وكلمة ليهم صوت بلغتهم، والطفل يسمعه ويعيده كذا مرة براحته. وفيه تدريب نطق بالمايك لو حابب، وهو اختياري.',
              color: '#9D4EDD'
            },
            {
              q: 'المنصة آمنة لأطفالنا؟',
              a: 'مفيش أي إعلانات ولا شات مع حد جوه المنصة. والمايك اختياري ومبيشتغلش غير بموافقتك، وتفاصيله في صفحة الخصوصية.',
              color: '#06D6A0'
            },
            {
              q: 'هل يوجد إنجليزي؟',
              a: 'أيوه، ومعاه 8 لغات تانية: فرنساوي وألماني وإيطالي وإسباني وروسي وصيني وياباني وتركي.',
              color: '#FFD700'
            },
          ].map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.10] hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: faq.color + '20',
                    border: `1px solid ${faq.color}40`,
                  }}
                >
                  <span className="text-sm font-black" style={{ color: faq.color }}>؟</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-black text-sm text-white/95">{faq.q}</h3>
                  <p className="text-gray-300 text-[13px] leading-[1.8] font-medium">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 10. الفوتر */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <footer className="w-full bg-[#0f0a24]/80 backdrop-blur-xl border-t border-white/10 z-10 relative">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF4D6D] to-[#9D4EDD] flex items-center justify-center font-black text-lg shadow-lg shadow-[#FF4D6D]/30">P</div>
                <span className="text-xl font-black" dir="ltr">PIXA WORLD</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                مغامرات لغات بشرح عربي للأطفال من 6 لـ 11 سنة. كلمات وصور وألعاب، ولوحة متابعة لولي الأمر.
              </p>
              <div className="flex gap-3">
                {['🐦', '📘', '📸', '🎵'].map((icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, y: -3 }}
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors backdrop-blur-sm"
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-sm text-white">روابط سريعة</h4>
              {[
                { label: 'عن المنصة', href: '/#about' },
                { label: 'المنهج التعليمي', href: '/books' },
                { label: 'الأسعار والاشتراكات', href: '/plans' },
                { label: 'لوحة تحكم الآباء', href: '/parents' },
                { label: 'الأسئلة الشائعة', href: '/#faq' },
              ].map((link, i) => (
                <a key={i} href={link.href} className="block text-gray-300 text-sm hover:text-[#4CC9F0] transition-colors font-medium">
                  {link.label}
                </a>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-sm text-white">اللغات المتاحة</h4>
              {books.map((book) => (
                <a
                  key={book.id}
                  href={book.route}
                  className="block text-gray-300 text-sm hover:text-[#FF4D6D] transition-colors font-medium"
                >
                  {book.flag} {book.title}
                  {!book.available && <span className="text-[9px] text-yellow-400 mr-2">(قريباً)</span>}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[11px] text-gray-400 font-bold">
              © {new Date().getFullYear()} <span dir="ltr" className="inline-block mx-1">PIXA WORLD</span>. جميع الحقوق محفوظة 🎮✨
            </p>
            <div className="flex gap-6 text-[11px] text-gray-400 font-bold">
              <a href="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="/terms" className="hover:text-white transition-colors">شروط الاستخدام</a>
              <a href="/artwork-credits.html" className="hover:text-white transition-colors">مصادر الرسومات</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* 11. شريط التنقل السفلي للموبايل (Navigation Bar) المحدث */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-0 left-0 right-0 p-3 z-50 md:hidden bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/95 to-transparent pb-4 pt-12"
      >
        <div className="flex items-center gap-2">
          {/* زر دخول الآباء */}
          <button
            onClick={() => window.location.href = '/parents'}
            className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 text-white py-2.5 rounded-2xl font-bold text-[11px] flex flex-col items-center justify-center gap-1 shadow-lg hover:bg-white/20 active:scale-95 transition-all"
          >
            <span className="text-xl leading-none">👨‍👩‍👧</span>
            <span>لوحة الآباء</span>
          </button>

          {/* الزر الرئيسي */}
          <button
            onClick={() => window.location.href = '/books'}
            className="flex-[1.5] bg-gradient-to-r from-[#FF4D6D] to-[#F72585] text-white py-3 rounded-2xl font-black text-sm shadow-[0_0_30px_rgba(255,77,109,0.4)] flex flex-col items-center justify-center gap-1 active:scale-95 transition-all"
          >
            <Rocket size={20} />
            <span>{signedIn ? 'كمّل رحلتك' : 'ابدأ مجاناً'}</span>
          </button>

          {/* زر دخول الأبطال، ولو الحساب داخل أصلاً يبقى زر خروج */}
          <button
            onClick={signedIn ? async () => { await signOutAccount(); window.location.href = '/'; } : () => window.location.href = '/login'}
            className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 text-white py-2.5 rounded-2xl font-bold text-[11px] flex flex-col items-center justify-center gap-1 shadow-lg hover:bg-white/20 active:scale-95 transition-all"
          >
            <span className="text-xl leading-none">{signedIn ? '🚪' : '👋'}</span>
            <span>{signedIn ? 'خروج' : 'دخول'}</span>
          </button>
        </div>
      </motion.div>

      <IntroVideoModal open={introOpen} onClose={()=>setIntroOpen(false)}/>
    </div></MotionConfig>
  );
      }
