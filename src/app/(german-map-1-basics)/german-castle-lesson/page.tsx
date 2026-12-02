'use client';
import SpeechAttempt from '@/components/SpeechAttempt';
import { useProgressSave, useProgressRead } from '@/components/ProgressSaveScope';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, Star, Check, Trophy, Mic, SkipForward, Crown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { saveLessonProgress as saveLessonProgressUnscoped, getLessonProgress as getLessonProgressUnscoped } from '@/lib/playerData';
import WordBuilder from '../../components/WordBuilder';

// 🎯 المكونات المشتركة
import KarlEagle from '@/app/components/lesson/KarlEagle';
import ConfettiBurst from '@/app/components/lesson/ConfettiBurst';

// 🎯 الأنواع والرسائل المشتركة
import type { KarlMood } from '@/lib/types/lesson';
import { ENCOURAGEMENTS, SAD_MESSAGES } from '@/lib/types/lesson';

// 🎯 الأصوات والنطق المشتركة
import { playCoinSound, playBuzzSound, playRoyalSound } from '@/lib/audio/sounds';
import { speakSentence } from '@/lib/audio/speech';

// 📦 البيانات من الملفات المنفصلة
import { CASTLE_GROUPS, type Sentence } from '@/data/german/castle';

// ═══════════════════════════════════════
// 🎤 Speech Recognition Types
// ═══════════════════════════════════════
interface SpeechRecognitionEvent {
  results: {
    [key: number]: {
      [key: number]: { transcript: string; confidence: number };
      isFinal: boolean;
    };
    length: number;
  };
}

type Phase = 'learn' | 'speak' | 'group-success' | 'all-done';

// ═══════════════════════════════════════
// 🏰 خلفية القلعة - نفس الخلفيتين lake-group3
// ═══════════════════════════════════════
function RoyalCastleBackground({ activeColor }: { activeColor: string }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // نفس الصورتين اللي معلم عليهم في الدرس اللي فات
  const bgImage = isMobile 
    ? '/card-image/lake-group3-mob.webp' 
    : '/card-image/lake-group3-pc.webp';

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      <img 
        src={bgImage} 
        alt="background" 
        className="absolute inset-0 w-full h-full object-cover" 
      />
      <div className="absolute inset-0 bg-black/15" />
    </div>
  );
}

// ═══════════════════════════════════════
// 🎤 مكون النطق بالصوت
// ═══════════════════════════════════════
function SpeakingPractice({ targetSentence, color, gradient, onSuccess, onSkip }: {
  targetSentence: string;
  color: string;
  gradient: string[];
  onSuccess: () => void;
  onSkip: () => void;
}) { return <SpeechAttempt target={targetSentence} locale="de-DE" onSuccess={onSuccess} onSkip={onSkip}/>; }

// ═══════════════════════════════════════
// 📝 مرحلة التعلم
// ═══════════════════════════════════════
function LearnSentencePhase({ sentence, heroName, onWriteDone }: {
  sentence: Sentence;
  heroName: string;
  onWriteDone: () => void;
}) {
  const targetDe = sentence.de(heroName);
  const targetAr = sentence.ar(heroName);

  useEffect(() => {
    const t = setTimeout(() => speakSentence(targetDe), 500);
    return () => clearTimeout(t);
  }, [targetDe]);

  const handleCorrect = () => {
    speakSentence(targetDe);
    playCoinSound();
    onWriteDone();
  };

  const handleWrong = () => {
    playBuzzSound();
  };

  return (
    <motion.div
      key={`learn-${targetDe}`}
      initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block text-7xl mb-4"
          style={{ filter: `drop-shadow(0 8px 20px ${sentence.color}aa)` }}
        >
          {sentence.emoji}
        </motion.div>

        <div className="text-4xl font-black text-white mb-3" style={{
          textShadow: `0 0 30px ${sentence.color}aa, 0 2px 10px rgba(0,0,0,0.5)`,
          direction: 'ltr',
        }}>
          {targetDe}
        </div>

        <div className="text-xl font-bold mb-4" style={{ color: sentence.color }}>
          {targetAr}
        </div>

        <button onClick={() => speakSentence(targetDe)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 transition-all text-sm font-black"
          style={{
            color: 'white',
            borderColor: sentence.color,
            background: `linear-gradient(135deg, ${sentence.color}33, ${sentence.color}11)`,
            boxShadow: `0 4px 20px ${sentence.color}44`,
          }}>
          <Volume2 size={18} /> استمع للجملة
        </button>
      </div>

      <p className="text-center font-bold text-white/40 text-xs tracking-widest uppercase mb-4">
        🎯 رتّب الكلمات لتكوّن الجملة
      </p>

      <WordBuilder
        targetSentence={targetDe}
        color={sentence.color}
        gradient={sentence.gradient}
        onCorrect={handleCorrect}
        onWrong={handleWrong}
        placeholder="اضغط على الكلمات بالترتيب الصحيح 👇"
      />
    </motion.div>
  );
}

// ═══════════════════════════════════════
// 🎯 الصفحة الرئيسية
// ═══════════════════════════════════════
export default function GermanCastleLessonPage() {
  const saveLessonProgress = useProgressSave(saveLessonProgressUnscoped);
  const getLessonProgress = useProgressRead(getLessonProgressUnscoped);

  const router = useRouter();
  const [heroName, setHeroName] = useState('Held');
  const [groupIdx, setGroupIdx] = useState(0);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('learn');
  const [totalStars, setTotalStars] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const LESSON_ID = 'neuschwanstein';

  // إجمالي الجمل (نحسبه عشان calculateRating)
  const totalSentencesAll = CASTLE_GROUPS.reduce((a, g) => a + g.sentences.length, 0);

  // 📥 جلب التقدم + استرجاع المكان
  useEffect(() => {
    const loadProgress = async () => {
      const progress = await getLessonProgress(LESSON_ID);
      if (progress) {
        setTotalStars(progress.stars);
        
        if (!progress.completed) {
          if (progress.current_group !== undefined && progress.current_group !== null) {
            setGroupIdx(progress.current_group);
          }
          if (progress.current_letter !== undefined && progress.current_letter !== null) {
            setSentenceIdx(progress.current_letter);
          }
          if (progress.current_phase) {
            setPhase(progress.current_phase as Phase);
          }
          console.log(`📍 الرجوع لمكانك: مجموعة ${progress.current_group}, جملة ${progress.current_letter}, مرحلة ${progress.current_phase}`);
        }
        
        console.log('✅ تم تحميل التقدم:', progress);
      }
      setIsLoading(false);
    };
    loadProgress();
  }, []);

  useEffect(() => {
    const savedName = localStorage.getItem('heroName');
    if (savedName) setHeroName(savedName);
  }, []);

  const [karlMood, setKarlMood] = useState<KarlMood>('idle');
  const [karlMessage, setKarlMessage] = useState<{ de: string; ar: string } | null>(null);
  const [confettiTrigger] = useState(0);
  const [confettiPos] = useState({ x: 0, y: 0 });

  const group = CASTLE_GROUPS[groupIdx];
  const sentence = group?.sentences[sentenceIdx];

  const totalSentences = totalSentencesAll;
  const learnedSentences = CASTLE_GROUPS.slice(0, groupIdx).reduce((a, g) => a + g.sentences.length, 0) + sentenceIdx;

  const handleKarlReact = (mood: KarlMood) => {
    setKarlMood(mood);
    if (mood === 'happy' || mood === 'celebrate') {
      setKarlMessage(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
    } else if (mood === 'sad') {
      setKarlMessage(SAD_MESSAGES[Math.floor(Math.random() * SAD_MESSAGES.length)]);
    }
    setTimeout(() => { setKarlMood('idle'); setKarlMessage(null); }, 2500);
  };

  // 🎯 حساب التقييم من 3
  const calculateRating = (starsCount: number): number => {
    if (starsCount <= 0) return 0;
    // كل جملة فيها نجمتين كحد أقصى (writing + speaking)
    const totalPossibleStars = totalSentencesAll * 2;
    const progressRatio = starsCount / totalPossibleStars;
    if (progressRatio >= 0.67) return 3;
    if (progressRatio >= 0.34) return 2;
    return 1;
  };

  // 💾 حفظ المكان الحالي
  const savePosition = (newGroup: number, newSentence: number, newPhase: Phase, starsToSave?: number) => {
    const stars = starsToSave !== undefined ? starsToSave : totalStars;
    const rating = calculateRating(stars);
    saveLessonProgress(LESSON_ID, rating, false, {
      current_group: newGroup,
      current_letter: newSentence,
      current_phase: newPhase,
    }).then(() => {
      console.log(`📍 تم حفظ المكان: G${newGroup} S${newSentence} ${newPhase} | نجوم: ${stars} → تقييم: ${rating}/3`);
    });
  };

  const handleWriteDone = () => {
    handleKarlReact('happy');
    const newStars = totalStars + 1;
    setTotalStars(newStars);
    setPhase('speak');
    savePosition(groupIdx, sentenceIdx, 'speak', newStars);
  };

  const handleSpeakDone = (gainedStar: boolean) => {
    let newStars = totalStars;
    if (gainedStar) {
      newStars = totalStars + 1;
      setTotalStars(newStars);
      handleKarlReact('celebrate');
    }

    setTimeout(() => {
      const nextIdx = sentenceIdx + 1;
      if (nextIdx < group.sentences.length) {
        setSentenceIdx(nextIdx);
        setPhase('learn');
        savePosition(groupIdx, nextIdx, 'learn', newStars);
      } else {
        setPhase('group-success');
        savePosition(groupIdx, sentenceIdx, 'group-success', newStars);
      }
    }, gainedStar ? 1000 : 300);
  };

  const handleGroupNext = () => {
    if (groupIdx + 1 < CASTLE_GROUPS.length) {
      const newGroupIdx = groupIdx + 1;
      setGroupIdx(newGroupIdx);
      setSentenceIdx(0);
      setPhase('learn');
      savePosition(newGroupIdx, 0, 'learn');
    } else {
      playRoyalSound();
      setPhase('all-done');
    }
  };

  // 🆕 شاشة تحميل
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050210]">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🏰</div>
          <p className="text-white font-bold">جاري تحميل تقدمك...</p>
        </div>
      </div>
    );
  }

  if (!group || !sentence) return null;

  const activeColor = sentence?.color ?? group?.accentColor ?? '#FFD700';
  const phaseLabel: Record<Phase, string> = {
    'learn': 'تعلم', 'speak': '🎤 نطق', 'group-success': '🎉', 'all-done': '👑',
  };

  return (
    <div className="min-h-screen text-white relative" style={{ fontFamily: "'Tajawal', sans-serif" }} dir="rtl">
      <RoyalCastleBackground activeColor={activeColor} />
      <KarlEagle mood={karlMood} message={karlMessage} idleGlowColor="#FFD700" />
      <ConfettiBurst trigger={confettiTrigger} x={confettiPos.x} y={confettiPos.y} colors={['#FFD700', '#FF6B6B', '#9D4EDD', '#FFFFFF']} />

      <div className="fixed top-0 left-0 right-0 z-30 px-4 pt-4 pb-3"
        style={{ background: 'linear-gradient(to bottom, rgba(5,2,16,0.97) 80%, transparent)' }}>
        <div className="max-w-6xl mx-auto space-y-3">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push('/character-and-map?from=lesson')}
              className="p-2.5 rounded-xl border border-white/10 text-white flex-shrink-0 transition-all backdrop-blur-md hover:bg-white/10"
              style={{ background: 'rgba(255,255,255,0.05)' }}
              title="ارجع للخريطة (تقدمك محفوظ)">
              <ArrowLeft size={20} />
            </button>
            <div className="flex-1">
              <div className="flex justify-between text-xs font-bold mb-1.5 text-white/40">
                <span className="flex items-center gap-1.5">
                  <Crown size={14} className="text-yellow-400" />
                  {group.title} — {phaseLabel[phase]}
                </span>
                <span>{Math.min(learnedSentences + 1, totalSentences)} / {totalSentences}</span>
              </div>
              <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div className="h-full rounded-full relative"
                  style={{ background: `linear-gradient(to right, ${activeColor}, #FFD700)`, boxShadow: `0 0 15px ${activeColor}66` }}
                  animate={{ width: `${(learnedSentences / totalSentences) * 100}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}>
                </motion.div>
              </div>
            </div>

            <motion.div key={totalStars} animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 0.3 }}
              className="flex items-center gap-1.5 flex-shrink-0 px-3 py-1.5 rounded-xl border border-yellow-400/30"
              style={{ background: 'rgba(255,215,0,0.1)', backdropFilter: 'blur(10px)' }}>
              <Star size={16} fill="#FFD700" color="#FFD700" />
              <span className="font-black text-sm text-yellow-400">{totalStars}</span>
            </motion.div>
          </div>

          <div className="flex gap-1.5 justify-center">
            {CASTLE_GROUPS.map((g, i) => {
              const done = i < groupIdx || (i === groupIdx && phase === 'all-done');
              const current = i === groupIdx;
              return (
                <motion.div key={g.title}
                  className="flex-1 h-10 rounded-xl flex items-center justify-center text-base font-black border-2 backdrop-blur-md"
                  style={{
                    background: done ? `linear-gradient(135deg, ${g.accentColor}33, ${g.accentColor}11)`
                      : current ? `linear-gradient(135deg, ${g.accentColor}18, ${g.accentColor}08)`
                      : 'rgba(255,255,255,0.03)',
                    borderColor: done ? g.accentColor : current ? `${g.accentColor}77` : 'rgba(255,255,255,0.08)',
                    color: done || current ? 'white' : 'rgba(255,255,255,0.2)',
                    boxShadow: current && !done ? `0 0 20px ${g.accentColor}55` : 'none',
                  }}>
                  {done ? '✓' : g.icon}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pt-36 pb-32 px-6 min-h-screen flex flex-col justify-center relative" style={{ zIndex: 10 }}>
        <AnimatePresence mode="wait">

          {phase === 'learn' && (
            <LearnSentencePhase
              key={`learn-${groupIdx}-${sentenceIdx}`}
              sentence={sentence}
              heroName={heroName}
              onWriteDone={handleWriteDone}
            />
          )}

          {phase === 'speak' && (
            <SpeakingPractice
              key={`speak-${groupIdx}-${sentenceIdx}`}
              targetSentence={sentence.de(heroName)}
              color={sentence.color}
              gradient={sentence.gradient}
              onSuccess={() => handleSpeakDone(true)}
              onSkip={() => handleSpeakDone(false)}
            />
          )}

          {phase === 'group-success' && (
            <motion.div key="group-success" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-6 text-center max-w-md mx-auto">
              <motion.div animate={{ rotate: [0, -12, 12, -8, 8, 0], scale: [1, 1.3, 1] }} transition={{ duration: 1 }} className="text-9xl">{group.icon}</motion.div>
              <div>
                <h2 className="text-4xl font-black text-white mb-2">برافو {heroName}! 🎉</h2>
                <p className="font-bold text-lg" style={{ color: group.accentColor }}>أنهيت {group.title}</p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3].map(s => (
                  <motion.div key={s} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + s * 0.15, type: 'spring' }}>
                    <Star size={48} fill="#FFD700" color="#FFD700" />
                  </motion.div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleGroupNext}
                className="px-12 py-5 rounded-2xl font-black text-xl text-white"
                style={{
                  background: `linear-gradient(135deg, ${group.accentColor}, #FFD700)`,
                  boxShadow: `0 10px 40px ${group.accentColor}55`,
                }}>
                {groupIdx + 1 < CASTLE_GROUPS.length ? 'المجموعة التالية 🚀' : 'شوف شهادتك 👑'}
              </motion.button>
            </motion.div>
          )}

          {phase === 'all-done' && (
            <motion.div key="all-done" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-6 text-center max-w-xl mx-auto">

              <motion.div
                animate={{ rotate: [0, 360], y: [0, -10, 0] }}
                transition={{ rotate: { duration: 2, ease: 'easeInOut' }, y: { duration: 1.5, repeat: Infinity } }}
                className="text-9xl"
                style={{ filter: 'drop-shadow(0 0 30px #FFD700)' }}
              >
                👑
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="w-full p-8 rounded-3xl border-4 backdrop-blur-md"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(157,78,221,0.15))',
                  borderColor: '#FFD700',
                  boxShadow: '0 0 60px rgba(255,215,0,0.3), inset 0 0 30px rgba(255,215,0,0.1)',
                }}
              >
                <div className="text-xs font-black text-yellow-400 tracking-[0.3em] mb-3">📜 شهادة تخرج</div>
                <div className="text-sm font-bold text-white/60 mb-2">تشهد منصة بيكسا وورلد</div>
                <div className="text-base font-bold text-white/80 mb-4">أن البطل / البطلة</div>

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-5xl font-black mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ⭐ {heroName} ⭐
                </motion.div>

                <div className="text-sm font-bold text-white/80 mb-2">قد أتم بنجاح دروس اللغة الألمانية</div>
                <div className="text-2xl mb-3">🇩🇪</div>

                <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl mx-auto inline-flex"
                  style={{ background: 'rgba(255,215,0,0.15)', border: '1px solid rgba(255,215,0,0.3)' }}>
                  <Star size={20} fill="#FFD700" color="#FFD700" />
                  <span className="font-black text-2xl text-yellow-400">{totalStars}</span>
                  <span className="font-bold text-white/60 text-sm">نجمة!</span>
                </div>
              </motion.div>

              <h2 className="text-3xl font-black text-white">
                🏰 {heroName} ist jetzt ein deutscher König! 👑
              </h2>
              <p className="font-bold text-lg text-[#FFD700]">
                {heroName} بقى ملك ألماني!
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={async () => {
                  // 🏆 الدرس مكتمل = 3 نجوم كاملة + completed
                  if (!await saveLessonProgress(LESSON_ID, 3, true)) return;
                  router.push('/character-and-map?from=lesson');
                }}
                className="flex items-center gap-2 px-12 py-5 rounded-2xl font-black text-lg text-white"
                style={{
                  background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                  boxShadow: '0 10px 40px rgba(255,215,0,0.5)',
                }}>
                <Trophy size={24} /> العودة للخريطة
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
