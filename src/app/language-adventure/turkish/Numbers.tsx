'use client';
import {useSavedStage} from '@/lib/adventure/use-stage';

import { useState, useEffect, useRef, useMemo, useCallback, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Sparkles, Volume2, Home, Flame, Gem, RotateCcw, Trophy, Check, X,
  Mic, SkipForward
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const saveLessonProgress=async (..._args:unknown[])=>null;
import {TopHUD,BottomHUD} from './HUD';
import {FitStage} from '../../english-identity/Lesson';
import ReturnMenu from '../../english-identity/ReturnMenu';
import SpeechPractice from './TurkishSpeech';
import {setHintHandler,useHints,HintToast} from '../hintBus';
import AutoClickNext from '../AutoClickNext';
import GhostInput from '@/app/components/lesson/GhostInput';
import FrenchGhostInput from './TurkishGhostInput';
import {speakPractice as speakEnglishNumber,stopPracticeAudio} from './turkishAudio';
import { playBuzzSound, playComboSound } from '@/lib/audio/sounds';
import { playRewardCoinSound as playCoinSound } from '../rewardSound';

import LeoLion,{type LeoMood,type LeoMessage} from './TurkishGuide';
import ConfettiBurst from '@/app/components/lesson/ConfettiBurst';

import { ENGLISH_NUMBERS, ENGLISH_NUMBER_GROUPS, type EnglishNumberItem } from './numbers';

// ═══════════════════════════════════════
// Types & Utility Functions
// ═══════════════════════════════════════
type Phase = 'listen' | 'write' | 'speak' | 'use' | 'test' | 'group-success' | 'group-fail' | 'all-done';

type FlyingItem = { 
  id: number; startX: number; startY: number; endX: number; endY: number;
  type: 'star' | 'energy' | 'gem';
};

const LESSON_ID = 'london-numbers';

const NUMBER_IMAGES:Record<number,string>=Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,'/api/language-adventure/art/tr/number-'+(i+1)+'.webp']));

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function similarityScore(a: string, b: string): number {
  const normA = a.toLowerCase().trim();
  const normB = b.toLowerCase().trim();
  if (!normA || !normB) return 0;
  if (normA === normB) return 1.0;
  const dist = levenshteinDistance(normA, normB);
  const maxLen = Math.max(normA.length, normB.length);
  return Math.max(0, 1 - dist / maxLen);
}

function useIsMobile(breakpoint: number = 1024): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);
  return isMobile;
}

type GameStats = {
  points: number; streak: number; gems: number; level: number;
  energy: number; hints: number; levelProgress: number;
};

function useGameStats() {
  const [stats, setStats] = useState<GameStats>({
    points: 0, streak: 0, gems: 0, level: 1, energy: 5, hints: 3, levelProgress: 0,
  });
  const addPoints = (n: number) => setStats(s => ({ ...s, points: s.points + n }));
  const incStreak = () => setStats(s => ({ ...s, streak: s.streak + 1 }));
  const resetStreak = () => setStats(s => ({ ...s, streak: 0 }));
  const addGems = (n: number) => setStats(s => ({ ...s, gems: s.gems + n }));
  const useHint = () => setStats(s => ({ ...s, hints: Math.max(0, s.hints - 1) }));
  const addStar = () => setStats(s => ({ ...s, points: s.points + 10 }));
  const addLevelProgress = (totalSteps: number) => setStats(s => {
    const increment = 100 / (totalSteps * 3);
    return { ...s, levelProgress: Math.min(100, s.levelProgress + increment) };
  });
  return { stats, addPoints, incStreak, resetStreak, addGems, useHint, addStar, addLevelProgress };
}

function generateNumberChoices(correctNum: number, allNumbers: EnglishNumberItem[], count: number = 3): number[] {
  const others = allNumbers.filter(n => n.num !== correctNum).map(n => n.num);
  const shuffled = others.sort(() => Math.random() - 0.5);
  const wrongChoices = shuffled.slice(0, count - 1);
  return [...wrongChoices, correctNum].sort(() => Math.random() - 0.5);
}

function shuffleWordLetters(word: string): string[] {
  const letters = word.toUpperCase().split('');
  let shuffled = [...letters];
  let attempts = 0;
  while (shuffled.join('') === word.toUpperCase() && attempts < 10) {
    shuffled = [...letters].sort(() => Math.random() - 0.5);
    attempts++;
  }
  return shuffled;
}

// ═══════════════════════════════════════
// 🎨 Animated Screen Background
// ═══════════════════════════════════════
function ScreenBackground(_props:{activeColor:string}){return <div className="fixed inset-0 pointer-events-none"><img src="/api/language-adventure/art/tr/lesson-room.webp" alt="" className="w-full h-full object-cover"/><div className="absolute inset-0 bg-slate-950/30"/></div>}

function FlyingItems({ items }: { items: FlyingItem[] }) {
  return (
    <>
      {items.map(item => {
        const dx = item.endX - item.startX;
        const dy = item.endY - item.startY;
        return (
          <motion.div
            key={item.id}
            className="fixed pointer-events-none z-[60]"
            style={{ left: item.startX, top: item.startY }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ x: dx, y: dy, scale: [1, 1.5, 0.8], opacity: [1, 1, 0] }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          >
            <img src="/treasuer/star.webp" alt="star" className="w-8 h-8 drop-shadow-[0_0_10px_#FFD700]" />
          </motion.div>
        );
      })}
    </>
  );
}

// ═══════════════════════════════════════
// 🖼️ Number Display (Floating & Glowing)
// ═══════════════════════════════════════
function HeroNumberDisplay({ numData, isMobile, overrideSize, hideNumeral }: { numData: EnglishNumberItem; isMobile?: boolean; overrideSize?: number; hideNumeral?: boolean }) {
  const size = overrideSize || (isMobile ? 190 : 260);
  const imgSrc = NUMBER_IMAGES[numData.num];

  return (
    <div className="relative flex items-center justify-center mx-auto select-none my-2" style={{ width: size, height: size }}>
      {/* هالة النور الخلفية */}
      <motion.div 
        className="absolute inset-0 rounded-full blur-[50px] z-0"
        style={{ background: numData.color }}
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} 
      />
      
      {/* الصورة الطايرة */}
      <motion.div 
        animate={{ y: [-8, 8, -8] }} 
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} 
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        {hideNumeral ? (
          <div className="relative z-10 w-[74%] h-[74%] rounded-full flex items-center justify-center border-4" data-ask-card="1"
            style={{ background: `linear-gradient(180deg, ${numData.gradient[0]}, ${numData.gradient[1]})`, borderColor: numData.color, boxShadow: `0 0 40px ${numData.color}66` }}>
            <Volume2 size={Math.round(size * 0.4)} className="text-white/90" aria-hidden="true" />
          </div>
        ) : imgSrc ? (
          <img
            src={imgSrc}
            alt={`Number ${numData.num}`}
            className="w-full h-full object-contain" 
            style={{ filter: `drop-shadow(0 20px 30px rgba(0,0,0,0.6)) drop-shadow(0 0 20px ${numData.color}66)` }}
          />
        ) : (
          <div className="w-[80%] h-[90%] flex flex-col items-center justify-center rounded-3xl border-4 shadow-2xl"
            style={{ background: `linear-gradient(180deg, ${numData.gradient[0]}, ${numData.gradient[1]})`, borderColor: numData.color }}>
            {!hideNumeral && <span className="font-black text-white text-7xl">{numData.num}</span>}
            {!hideNumeral && <span className="font-bold text-white/90 text-xl mt-1">{numData.en}</span>}
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════
// Phase 1: Listen & Select Number
// ═══════════════════════════════════════
function ListenPhase({ numData, allNumbers, onDone, onLeoReact, onCombo, onCorrect, isMobile }: {
  numData: EnglishNumberItem; allNumbers: EnglishNumberItem[]; onDone: () => void;
  onLeoReact: (mood: LeoMood) => void; onCombo: () => void;
  onCorrect: (x: number, y: number) => void; isMobile: boolean;
}) {
  const persistence=useSavedStage();
  const [choices, setChoices] = useState<number[]>([]);
  const accepted=useRef(false);
  const [wrongChoice, setWrongChoice] = useState<number | null>(null);
  const [typedVal,setTypedVal]=useState('');const [typedStatus,setTypedStatus]=useState<'idle'|'correct'|'wrong'>('idle');

  useEffect(() => {
    setChoices(generateNumberChoices(numData.num, allNumbers, 3));
    const t = setTimeout(() => speakEnglishNumber(numData.en), 400);
    return () => clearTimeout(t);
  }, [numData, allNumbers]);

  const handleSelect = async(choice: number, e: {clientX:number;clientY:number}) => {
    if(accepted.current)return;
    if (choice === numData.num) {playCoinSound();if(!await persistence.verify(String(choice),undefined,`number:${numData.num}:listen`))return;accepted.current=true;
      speakEnglishNumber(numData.en);
       onCombo(); onLeoReact('happy');
      onCorrect(e.clientX, e.clientY);
      setTimeout(onDone, 1200);
    } else {
      setWrongChoice(choice); playBuzzSound(); onLeoReact('sad');
      setTimeout(() => setWrongChoice(null), 600);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center w-full max-w-lg mx-auto gap-4 relative z-10"
    >
      {/* التوجيه */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="bg-black/40 backdrop-blur-md border border-white/20 px-6 py-2.5 rounded-full text-sm font-black text-white text-center shadow-lg"
      >
        {isMobile?'اسمع واختار الرقم 🎧':'اسمع واكتب الرقم 🎧'}
      </motion.div>

      {/* الرقم وزرار الصوت */}
      <div className="relative">
        <HeroNumberDisplay numData={numData} isMobile={isMobile} hideNumeral />
        <motion.button 
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          onClick={() => speakEnglishNumber(numData.en)} 
          className="absolute -bottom-2 right-1/2 translate-x-1/2 p-3.5 bg-amber-500 hover:bg-amber-400 rounded-full shadow-[0_10px_20px_rgba(245,158,11,0.5)] border-2 border-amber-200 z-20"
        >
          <Volume2 size={24} className="text-white" />
        </motion.button>
      </div>

      {/* الاختيارات الزجاجية */}
      {!isMobile?<div className="w-full max-w-xs mx-auto mt-8" dir="ltr" data-typed-answer="listen"><GhostInput value={typedVal} onChange={v=>{const c=v.replace(/\D/g,'');setTypedVal(c);const want=String(numData.num);if(c===want){setTypedStatus('correct');void handleSelect(numData.num,{clientX:window.innerWidth/2,clientY:window.innerHeight/2})}else if(c.length>=want.length){setTypedStatus('wrong');playBuzzSound();onLeoReact('sad');setTimeout(()=>{setTypedVal('');setTypedStatus('idle')},600)}else setTypedStatus('idle')}} ghostText="" color={numData.color} status={typedStatus} fontSize="2.6rem" maxLength={2} inputMode="numeric" numbersOnly/></div>:<div className="flex justify-center gap-4 w-full mt-8" dir="ltr">
        {choices.map((choice, i) => (
          <motion.button
            key={`${choice}-${i}`}
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={wrongChoice === choice 
              ? { x: [-8, 8, -8, 8, 0], scale: 1, opacity: 1, y: 0 } 
              : { scale: 1, opacity: 1, y: 0 }
            }
            transition={wrongChoice === choice ? { duration: 0.4 } : { delay: i * 0.1, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.95 }}
            onClick={(e) => handleSelect(choice, e)}
            className="w-20 h-24 rounded-3xl bg-white/10 backdrop-blur-md border-b-4 font-black text-4xl text-white flex items-center justify-center transition-all"
            style={{ 
              borderColor: wrongChoice === choice ? '#EF4444' : `${numData.color}88`,
              boxShadow: `0 10px 30px rgba(0,0,0,0.3), inset 0 2px 10px rgba(255,255,255,0.1), 0 0 20px ${numData.color}22`
            }}
          >
            {choice}
          </motion.button>
        ))}
      </div>}
    </motion.div>
  );
}

// ═══════════════════════════════════════
// Phase 2: Word Builder (Spelling)
// ═══════════════════════════════════════
function WritePhase({ numData, onDone, onLeoReact, onCombo, onCorrect, isMobile }: {
  numData: EnglishNumberItem; onDone: () => void;
  onLeoReact: (mood: LeoMood) => void; onCombo: () => void;
  onCorrect: (x: number, y: number) => void; isMobile: boolean;
}) {
  const persistence=useSavedStage();
  // Turkish casing: 'bir' upper-cases to 'BİR' (dotted İ), not 'BIR'. The server compares with
  // toLocaleLowerCase('tr-TR'), so an ASCII uppercase here turns İ into ı and the answer is rejected.
  const word = numData.en.toLocaleUpperCase('tr-TR');
  const [shuffledLetters, setShuffledLetters] = useState<string[]>([]);
  const [placedLetters, setPlacedLetters] = useState<string[]>([]);
  const [note, setNote] = useState<{kind:'reject'|'done';text:string}|null>(null);
  const [typedWord,setTypedWord]=useState('');const [typedStatus,setTypedStatus]=useState<'idle'|'correct'|'wrong'>('idle');const typedDone=useRef(false);
  const norm=(x:string)=>x.normalize('NFC').trim().toLocaleLowerCase();
  const submitTyped=async(v:string)=>{if(typedDone.current)return;if(norm(v)!==norm(numData.en)){setTypedStatus('idle');if(norm(v).length>=norm(numData.en).length){setTypedStatus('wrong');playBuzzSound();onLeoReact('sad');setTimeout(()=>{setTypedWord('');setTypedStatus('idle')},600)}return}typedDone.current=true;playCoinSound();if(!await persistence.verify(word,undefined,`number:${numData.num}:write`)){typedDone.current=false;return}setTypedStatus('correct');speakEnglishNumber(numData.en);onCombo();onLeoReact('happy');onCorrect(window.innerWidth/2,window.innerHeight/2);setTimeout(onDone,1200)};

  useEffect(() => {
    setShuffledLetters(shuffleWordLetters(word));
    setPlacedLetters([]);
    const t = setTimeout(() => speakEnglishNumber(numData.en), 400);
    return () => clearTimeout(t);
  }, [numData, word]);

  const handleLetterClick = async(letter: string, idx: number, e: React.MouseEvent) => {
    const nextExpected = word[placedLetters.length];
    if (letter === nextExpected) {
      const nextPlaced = [...placedLetters, letter];
      if(nextPlaced.length===word.length&&!await persistence.verify(nextPlaced.join(''),undefined,`number:${numData.num}:write`))return;
      setPlacedLetters(nextPlaced);
      setShuffledLetters(prev => prev.filter((_, i) => i !== idx));
      playCoinSound();

      if (nextPlaced.length === word.length) {
        speakEnglishNumber(numData.en);
        onCombo(); onLeoReact('happy');
        onCorrect(e.clientX, e.clientY);
        setNote({kind:'done',text:'صح! كده الكلمة تمّت.'});
        setTimeout(onDone, 1200);
      }
    } else {
      playBuzzSound(); onLeoReact('sad');
      setNote({kind:'reject',text:'الحرف ده مش اللي بعده. جرّب الحرف اللي بعده.'});
      window.setTimeout(() => setNote(null), 1800);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center w-full max-w-lg mx-auto gap-4 relative z-10"
    >
      <motion.div 
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="bg-black/40 backdrop-blur-md border border-white/20 px-6 py-2.5 rounded-full text-sm font-black text-white text-center shadow-lg mb-2"
      >
        كوّن اسم الرقم: <strong style={{ color: numData.color, textShadow: `0 0 10px ${numData.color}` }}>{numData.ar}</strong>
      </motion.div>

      {/* عرض صورة الرقم المصغرة بدلاً من الإيموجي */}
      <HeroNumberDisplay numData={numData} isMobile={isMobile} overrideSize={isMobile ? 120 : 160} hideNumeral />

      {!isMobile?<div className="w-full max-w-sm mx-auto mt-2" dir="ltr" data-typed-answer="write"><FrenchGhostInput word={numData.en} value={typedWord} onChange={v=>{setTypedWord(v);void submitTyped(v)}} onEnter={()=>{void submitTyped(typedWord)}} status={typedStatus}/></div>:<>
      {/* أماكن الحروف (مع الحروف الشفافة كدليل) */}
      <div className="flex gap-2.5 justify-center min-h-[60px] mt-2" dir="ltr">
        {word.split('').map((expectedChar, i) => {
          const filled = placedLetters[i];
          return (
            <motion.div 
              key={i} 
              animate={filled ? { scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.3 }}
              className="w-14 h-16 rounded-2xl border-2 border-dashed flex items-center justify-center font-black text-3xl transition-all duration-300"
              style={{ 
                borderColor: filled ? numData.color : 'rgba(255,255,255,0.3)', 
                background: filled ? `${numData.color}33` : 'rgba(0,0,0,0.2)',
                boxShadow: filled ? `0 0 15px ${numData.color}55` : 'none',
                backdropFilter: 'blur(10px)'
              }}>
              {filled ? (
                <span className="text-white drop-shadow-md">{filled}</span>
              ) : (
                <span className="text-white/25">{expectedChar}</span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* الحروف المبعثرة */}
      <div className="flex gap-3 justify-center flex-wrap mt-4 min-h-[60px]" dir="ltr">
        <AnimatePresence>
          {shuffledLetters.map((char, idx) => (
            <motion.button 
              key={`${char}-${idx}`} 
              initial={{ scale: 0, y: 30 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0, opacity: 0, y: -20 }}
              transition={{ type: 'spring', stiffness: 300 }}
              whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.9 }} 
              onClick={(e) => handleLetterClick(char, idx, e)}
              className="w-14 h-14 rounded-2xl bg-white/95 text-slate-900 font-black text-2xl shadow-[0_6px_0_#cbd5e1] border-2 border-white flex items-center justify-center hover:bg-white"
            >
              {char}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
</>}
    {note&&<div role="status" aria-live="polite" style={{marginTop:8,fontSize:14,fontWeight:800,color:note.kind==='done'?'#86efac':'#fca5a5'}}>{note.text}</div>}
      </motion.div>
  );
}


function NumberSpeech({numData,onDone,onCorrect}:{numData:EnglishNumberItem;onDone:()=>void;onCorrect:(x:number,y:number)=>void}){
  const persistence=useSavedStage();const outcome=useRef<'matched'|'technical-skip'>('matched');const [ready,setReady]=useState(false);
  const visual=<div className="number-speech-visual" dir="ltr" style={{textAlign:'center'}}><div style={{fontSize:96,lineHeight:1,fontWeight:900,color:numData.color,textShadow:'0 4px 14px #000'}}>{numData.num}</div></div>;
  return <div className="number-speech-card w-full max-w-lg mx-auto flex flex-col items-center gap-3 relative z-10" data-number-stage="speech"><SpeechPractice target={numData.en} locale="tr-TR" visual={visual} onReady={setReady} onOutcome={o=>{outcome.current=o}}/><AutoClickNext ready={ready}/><button disabled={!ready||persistence.pending} style={{minHeight:44,height:44,lineHeight:"44px"}} className="primary" onClick={async()=>{if(!persistence.active||await persistence.verify(numData.en,outcome.current==='technical-skip'?'technical-skip':undefined,`number:${numData.num}:speech`)){playCoinSound();onDone()}}}>المرحلة التالية</button></div>;
}

// ═══════════════════════════════════════
// Phase 3: Speaking Practice
// ═══════════════════════════════════════
function NumberWheelTest({ groupNumbers, onPass, onLeoReact, onCombo, onCorrect }: {
  groupNumbers: EnglishNumberItem[]; onPass: () => void;
  onLeoReact: (m: LeoMood) => void; onCombo: () => void;
  onCorrect: (x: number, y: number) => void;
}) {
  const persistence=useSavedStage();
  const resume=persistence.resumeStage.match(/^number:(\d+):search$/);
  const [targetIdx, setTargetIdx] = useState(()=>resume?Math.max(0,groupNumbers.findIndex(n=>n.num===Number(resume[1]))):0);
  const targetNum = groupNumbers[targetIdx];const solved=useRef(new Set<number>());

  useEffect(() => {
    if (targetNum) {
      speakEnglishNumber(`${targetNum.en}`);
    }
  }, [targetIdx, targetNum]);

  const handleCabinClick = async(num: EnglishNumberItem, e: React.MouseEvent) => {
    if(solved.current.has(num.num))return;
    if (num.num === targetNum.num) {playCoinSound();if(!await persistence.verify(String(num.num),undefined,`number:${targetNum.num}:search`))return;solved.current.add(num.num);
       onCombo(); onLeoReact('celebrate');
      onCorrect(e.clientX, e.clientY);

      if (targetIdx + 1 >= groupNumbers.length) {
        setTimeout(onPass, 1500);
      } else {
        setTargetIdx(prev => prev + 1);
      }
    } else {
      playBuzzSound(); onLeoReact('sad');
    }
  };

  return (
    <div className="flex flex-col items-center justify-between w-full max-w-2xl mx-auto py-2 relative z-10 mb-8">
      <div className="bg-black/60 backdrop-blur-md border border-amber-400/40 px-6 py-2 rounded-2xl text-center shadow-2xl z-20">
        <div className="text-xs font-bold text-amber-300">تحدي عجلة إسطنبول — ابحث عن الكارت الصحيح!</div>
        <div className="text-2xl font-black text-white mt-1">
          ابحث عن الرقم: <span style={{ color: targetNum?.color, textShadow: `0 0 10px ${targetNum?.color}` }}>{targetNum?.en} ({targetNum?.num})</span>
        </div>
      </div>

      <div className="relative w-[300px] h-[270px] md:w-[360px] md:h-[250px] flex items-center justify-center my-2">
        {/* عامود الساقية */}
        <div className="absolute bottom-0 w-24 h-48 border-l-4 border-r-4 border-slate-500/60 transform origin-bottom" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)' }} />

        {/* الدائرة الدوارة */}
        <motion.div 
          className="relative w-full h-full rounded-full border-4 border-cyan-400/50 flex items-center justify-center shadow-[0_0_50px_rgba(76,201,240,0.3)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        >
          {/* خطوط الساقية الداخلية */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="absolute w-full h-0.5 bg-cyan-300/20" style={{ transform: `rotate(${i * 22.5}deg)` }} />
          ))}

          {/* الكبائن (كروت الأرقام) */}
          {groupNumbers.map((numItem, index) => {
            const angle = (index / groupNumbers.length) * (2 * Math.PI);
            const radius = 100; // نصف القطر
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const imgSrc = NUMBER_IMAGES[numItem.num];

            return (
              <div key={numItem.num} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
                {/* المحافظة على الكروت معدولة أثناء الدوران */}
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}>
                  <motion.button
                    whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}
                    onClick={(e) => handleCabinClick(numItem, e)}
                    className="w-16 h-20 md:w-[72px] md:h-[90px] rounded-xl flex items-center justify-center shadow-2xl cursor-pointer bg-black/40 border border-white/20 p-1"
                    style={{
                      boxShadow: `0 0 20px ${numItem.color}88`,
                    }}
                  >
                    {imgSrc ? (
                      <img src={imgSrc} alt={`Number ${numItem.num}`} className="w-full h-full object-contain filter drop-shadow-md" />
                    ) : (
                       <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: numItem.color }}>
                         <span className="text-white font-black text-xl">{numItem.num}</span>
                       </div>
                    )}
                  </motion.button>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// 🏁 Screens
// ═══════════════════════════════════════
function SuccessScreen({ groupTitle, onNext }: { groupTitle: string; onNext: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto p-8 text-center flex flex-col items-center gap-4 relative z-10"
    >
      <motion.div 
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-8xl drop-shadow-[0_0_30px_rgba(255,215,0,0.6)]"
      >
        🏆
      </motion.div>
      <h2 className="text-3xl font-black text-white drop-shadow-lg">أحسنت! أنهيت {groupTitle}</h2>
      <motion.button 
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onNext} 
        className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 font-black text-lg text-white rounded-2xl shadow-[0_10px_30px_rgba(245,158,11,0.5)] border-2 border-amber-300"
      >
        المجموعة التالية 🚀
      </motion.button>
    </motion.div>
  );
}

function FinalScreen({ onReturn, onReplay }: { onReturn: () => void; onReplay: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto p-8 text-center flex flex-col items-center gap-4 relative z-10"
    >
      <motion.div 
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-9xl drop-shadow-[0_0_40px_rgba(255,215,0,0.6)]"
      >
        🎓
      </motion.div>
      <h2 className="text-3xl font-black text-white drop-shadow-lg">مبروك! أكملت درس الأرقام</h2>
      <motion.button 
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onReturn} 
        className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 font-black text-lg text-white rounded-2xl shadow-[0_10px_30px_rgba(245,158,11,0.5)] border-2 border-amber-300"
      >
        كمّل كلمات الأعداد والألعاب
      </motion.button>
          <button
        type="button"
        onClick={onReplay}
        className="w-full py-3 bg-white/10 hover:bg-white/20 font-black text-base text-white rounded-2xl border-2 border-white/30"
        style={{minHeight:44}}
      >
        أعِد الدرس من الأول
      </button>
    </motion.div>
  );
}

// ═══════════════════════════════════════
// Page Inner Component
// ═══════════════════════════════════════
export default function Numbers({onExit,onCharacter,onComplete}:{onExit:()=>void;onCharacter:()=>void;onComplete:()=>void}) {
 const persistence=useSavedStage();
 const [furthest,setFurthest]=useState(0);const epoch=useRef(0);const [revision,setRevision]=useState(0);const captured=epoch.current;const guard=(fn:(...args:any[])=>void)=>(...args:any[])=>{if(captured===epoch.current)fn(...args)};
 useEffect(()=>()=>{stopPracticeAudio()},[]);
  const router = useRouter();
  const isMobile = useIsMobile();
  const [groupIdx, setGroupIdx] = useState(0);
  const [numIdx, setNumIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('listen');
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [leoMood, setLeoMood] = useState<LeoMood>('idle');
  const [leoMessage, setLeoMessage] = useState<LeoMessage | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [confettiPos, setConfettiPos] = useState({ x: 0, y: 0 });

  const { stats: baseStats, addPoints, incStreak, addStar, addLevelProgress } = useGameStats();
  const handleReplay = () => { epoch.current += 1; setGroupIdx(0); setNumIdx(0); setPhase('listen'); setFurthest(0); setRevision(r => r + 1); };
  const hintState=useHints(baseStats.points);const stats={...baseStats,hints:hintState.hints};

  const currentGroup = ENGLISH_NUMBER_GROUPS[groupIdx];
  const currentNum = currentGroup?.numbers[numIdx];
  useEffect(()=>{if(!currentNum||phase==='group-success'||phase==='all-done')return;return setHintHandler(()=>{speakEnglishNumber(currentNum.en);if(phase==='test')return 'اسمع الرقم تاني. دور على الكارت اللي عليه '+currentNum.num;return 'الاسم '+currentNum.en.length+' حروف وبيبدأ بحرف '+currentNum.en[0].toUpperCase()})},[phase,currentNum]);

  const treasureState: 'closed' | 'half' | 'opend' = 
    numIdx < 2 ? 'closed' : numIdx < 4 ? 'half' : 'opend';

  useEffect(()=>{if(!persistence.active||!persistence.ready)return;const m=persistence.resumeStage.match(/^number:(\d+):(listen|write|speech|search)$/);if(!m)return;const i=Number(m[1])-1,g=Math.floor(i/5),n=i%5,phase=m[2]==='speech'?'speak':m[2]==='search'?'test':m[2] as Phase;setGroupIdx(g);setNumIdx(n);setPhase(phase);setFurthest(g*16+(phase==='test'?15:n*3+['listen','write','speak'].indexOf(phase)))},[persistence.ready,persistence.resumeStage]);
  const handleLeoReact = (mood: LeoMood) => {
    setLeoMood(mood);
    setTimeout(() => setLeoMood('idle'), 2500);
  };

  const handleCorrect = (x: number, y: number) => {
    if(rank<furthest)return;addPoints(10); incStreak(); addStar(); addLevelProgress(currentGroup.numbers.length);
    setConfettiPos({ x, y }); setConfettiTrigger(prev => prev + 1);
    setFlyingItems(prev => [...prev, { id: Date.now(), startX: x, startY: y, endX: window.innerWidth - 80, endY: 30, type: 'star' }]);
  };

  const handleNextStep = () => {
    if (phase === 'listen') setPhase('write');
    else if (phase === 'write') setPhase('speak');
    else if (phase === 'speak') {
      if (numIdx + 1 < currentGroup.numbers.length) {
        setNumIdx(prev => prev + 1); setPhase('listen');
      } else {
        setPhase('test');
      }
    }
  };

  const handlePassTest = () => {
    if (groupIdx + 1 < ENGLISH_NUMBER_GROUPS.length) {
      setPhase('group-success');
    } else {
      setPhase('all-done');
    }
  };

  const handleNextGroup = () => {
    setGroupIdx(prev => prev + 1);
    setNumIdx(0);
    setPhase('listen');
  };

  const handleHomeClick = ()=>{epoch.current++;stopPracticeAudio();onExit()};
 const rank=groupIdx*16+numIdx*3+(['listen','write','speak'].indexOf(phase)>=0?['listen','write','speak'].indexOf(phase):15-numIdx*3);
 useEffect(()=>setFurthest(x=>Math.max(x,rank)),[rank]);
 const navigate=(delta:number)=>{const r=Math.max(0,Math.min(furthest,rank+delta)),g=Math.floor(r/16),local=r%16;epoch.current++;setRevision(x=>x+1);stopPracticeAudio();setGroupIdx(g);setNumIdx(Math.min(4,Math.floor(local/3)));setPhase(local===15?'test':(['listen','write','speak'] as Phase[])[local%3])};

  return (
    <div className="h-[100dvh] text-white relative overflow-hidden" dir="rtl" style={{ fontFamily: "'Tajawal', sans-serif" }}>
      <ReturnMenu onBack={handleHomeClick} inLesson onMap={handleHomeClick} onCharacter={()=>{epoch.current++;onCharacter()}}/><p className="fixed top-[60px] left-2 z-40 text-[10px] bg-slate-950/90 px-3 py-1 rounded-xl text-amber-200">{persistence.active?'درس الأرقام · التقدم محفوظ في حسابك':'درس الأرقام · تجربة المالك بلا حفظ أو مكافآت للحساب'}</p><nav className="fixed top-[102px] md:top-[78px] inset-x-3 flex justify-center items-center gap-2 z-40"><button aria-label="المرحلة السابقة" disabled={rank===0} onClick={()=>navigate(-1)} className="w-11 h-11 rounded-full bg-slate-950/90 border border-amber-200 disabled:opacity-30">→</button><span className="text-xs rounded-xl bg-slate-950/90 px-3 py-1">{phase==='speak'||phase==='use'?<>{phase==='use'?'استخدم العدد':currentNum?.en} · </>:null}{phase==='listen'?'استماع':phase==='write'?'كتابة':phase==='speak'?'كلام':phase==='use'?'استخدام':'تحدي'}</span><button aria-label="المرحلة التالية" disabled={rank>=furthest} onClick={()=>navigate(1)} className="w-11 h-11 rounded-full bg-slate-950/90 border border-amber-200 disabled:opacity-30">←</button></nav><p id="identity-audio-status" role="status" className="fixed bottom-[90px] inset-x-3 z-40 text-xs text-center rounded-lg p-1 bg-slate-950/85">اسمع الرقم بالتركية</p><ScreenBackground activeColor={currentNum?.color || '#FFB703'} />
      <HintToast text={hintState.text}/>
      <LeoLion mood={leoMood} message={leoMessage} desktopPosition={phase==='speak'?{top:'38%',left:14,right:'auto'}:undefined}/>
      
      <ConfettiBurst trigger={confettiTrigger} x={confettiPos.x} y={confettiPos.y} colors={currentNum?.gradient || ['#FFF', '#000']} />
      <FlyingItems items={flyingItems} />

      {phase !== 'group-success' && phase !== 'all-done' && (
        <TopHUD stats={stats} level={stats.level} currentStep={numIdx} totalSteps={currentGroup?.numbers.length || 5} onHome={handleHomeClick} isMobile={isMobile} />
      )}

      <div className="absolute inset-x-0 top-[145px] md:top-[115px] bottom-[120px] px-4 z-10">
        <FitStage><AnimatePresence mode="wait">
          {phase === 'listen' && (
            <ListenPhase key={`listen-${numIdx}-${groupIdx}-${revision}`} numData={currentNum} allNumbers={ENGLISH_NUMBERS} onDone={guard(handleNextStep)} onLeoReact={handleLeoReact} onCombo={() => {}} onCorrect={guard(handleCorrect)} isMobile={isMobile} />
          )}
          {phase === 'write' && (
            <WritePhase key={`write-${numIdx}-${groupIdx}-${revision}`} numData={currentNum} onDone={guard(handleNextStep)} onLeoReact={handleLeoReact} onCombo={() => {}} onCorrect={guard(handleCorrect)} isMobile={isMobile} />
          )}
          {phase === 'speak' && (
            <NumberSpeech key={`speak-${numIdx}-${groupIdx}-${revision}`} numData={currentNum} onDone={guard(handleNextStep)} onCorrect={guard(handleCorrect)}/>
          )}
          
          {phase === 'test' && (
            <NumberWheelTest key={`test-${groupIdx}-${revision}`} groupNumbers={currentGroup.numbers} onPass={guard(handlePassTest)} onLeoReact={handleLeoReact} onCombo={() => {}} onCorrect={guard(handleCorrect)} />
          )}
          {phase === 'group-success' && (
            <SuccessScreen key="success" groupTitle={currentGroup.titleAr} onNext={handleNextGroup} />
          )}
          {phase === 'all-done' && (
            <FinalScreen key="final" onReplay={handleReplay} onReturn={() => { saveLessonProgress(LESSON_ID, 3, true);stopPracticeAudio();onComplete(); }} />
          )}
        </AnimatePresence></FitStage>
      </div>

      {phase !== 'group-success' && phase !== 'all-done' && (
        <BottomHUD stats={stats} treasureState={treasureState} onHint={hintState.use} onMap={handleHomeClick} isMobile={isMobile} />
      )}
    </div>
  );
}
