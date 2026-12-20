'use client';

import { useState, useEffect, useRef, useMemo, useCallback, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Sparkles, Volume2, Home, Flame, Gem, RotateCcw, Trophy, Check, X,
  Mic, SkipForward,
  GraduationCap,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const saveLessonProgress=async (..._args:unknown[])=>null;
import {TopHUD,BottomHUD,FitStage,GlassCard} from './Lesson';
import ReturnMenu from './ReturnMenu';
import OptionalSpeech from './OptionalSpeech';
import {useStageSync,StageSyncProvider} from './stageSync';
import {playPracticeTake as speakEnglishNumber,stopPracticeAudio,preloadPracticeAudio} from './audio';
import { englishNumbersGuide, lineFor as guideLineFor, type GuideEntry } from '@/lib/guide/script';
import { speakGuideLine, stopGuide, unlockGuideAudio, isGuideAudioUnlocked, waitForOtherSound, preloadGuideTakes, type GuidePlayResult } from '@/lib/guide/speaker';
import { playCoinSound, playBuzzSound, playComboSound } from '@/lib/audio/sounds';
import { teachingTake } from '@/lib/guide/teachingTakes';

import LeoLion,{type LeoMood,type LeoMessage} from './LeoGuide';
import ConfettiBurst from '@/app/components/lesson/ConfettiBurst';
import GhostInput from '@/app/components/lesson/GhostInput';

import { ENGLISH_NUMBERS, ENGLISH_NUMBER_GROUPS, type EnglishNumberItem } from '@/data/english/numbers';

// ═══════════════════════════════════════
// Types & Utility Functions
// ═══════════════════════════════════════
type Phase = 'listen' | 'write' | 'speak' | 'use' | 'test' | 'group-success' | 'group-fail' | 'all-done';

type FlyingItem = { 
  id: number; startX: number; startY: number; endX: number; endY: number;
  type: 'star' | 'energy' | 'gem';
};

const LESSON_ID = 'london-numbers';

const NUMBER_IMAGES:Record<number,string>=Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,'/api/english-adventure/identity-art/number-'+(i+1)+'.webp']));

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
    const increment = 100 / (totalSteps * 4);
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
function ScreenBackground(_props:{activeColor:string}){return <div className="fixed inset-0 pointer-events-none"><img src="/api/english-adventure/identity-art/numbers-room.webp" alt="" className="w-full h-full object-cover"/><div className="absolute inset-0 bg-slate-950/30"/></div>}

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
const NUMBER_WORD_IMAGES:Record<string,string>={};
// 🎨 ألوان غامقة للأرقام
const DARK_NUMBER_COLORS: Record<string, string> = {
  '#FF6B6B': '#8B0000',
  '#4ECDC4': '#0D5C5A',
  '#45B7D1': '#0F4C5C',
  '#FFA07A': '#8B3A1A',
  '#98D8C8': '#1F5F4D',
  '#F7DC6F': '#7D6608',
  '#BB8FCE': '#4A148C',
  '#85C1E2': '#1A5276',
  '#F8B739': '#7E5109',
  '#52BE80': '#0E4C2B',
};

function getDarkColor(originalColor: string): string {
  if (DARK_NUMBER_COLORS[originalColor]) return DARK_NUMBER_COLORS[originalColor];
  return darkenColor(originalColor, 0.5);
}

function darkenColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.floor((num >> 16) * (1 - amount)));
  const g = Math.max(0, Math.floor(((num >> 8) & 0x00FF) * (1 - amount)));
  const b = Math.max(0, Math.floor((num & 0x0000FF) * (1 - amount)));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

// 🆕 تعديل بيانات الأرقام: رقم 1 = فارس



function SoundButton({ onClick, color, label, size = 40 }: { 
  onClick: () => void; color: string; label?: string; size?: number; 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const handleClick = () => {
    setIsPlaying(true); onClick();
    setTimeout(() => setIsPlaying(false), 1500);
  };

  if (label) {
    return (
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleClick}
        className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm text-white"
        style={{
          background: `linear-gradient(135deg, ${color}cc, ${color}88)`,
          boxShadow: `0 4px 15px ${color}66`,
          border: `1px solid ${color}`,
        }}>
        <Volume2 size={16} />
        <span>{label}</span>
      </motion.button>
    );
  }

  return (
    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleClick}
      className="rounded-full flex items-center justify-center border-2 relative flex-shrink-0"
      style={{
        width: size, height: size,
        background: `linear-gradient(135deg, #9D4EDD, #7209B7)`,
        borderColor: 'rgba(255,255,255,0.4)',
        boxShadow: `0 6px 20px rgba(157,78,221,0.6), 0 0 25px rgba(157,78,221,0.4)`,
      }}>
      {isPlaying && [0, 0.2, 0.4].map((delay, i) => (
        <motion.div key={i} className="absolute inset-0 rounded-full border-2 pointer-events-none"
          style={{ borderColor: '#9D4EDD' }}
          initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }} />
      ))}
      <Volume2 size={size * 0.4} className="text-white" />
    </motion.button>
  );
}

function HeroNumberDisplay({ numData, isMobile }: { numData: EnglishNumberItem; isMobile?: boolean }) {
  const size = isMobile ? 200 : 320;
  const imgSrc = NUMBER_IMAGES[numData.num];

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <motion.div className="absolute inset-8 rounded-3xl blur-3xl"
        style={{ background: `radial-gradient(circle, ${numData.color}66, transparent 70%)` }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} 
      />

      <motion.div 
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full select-none"
        style={{
          filter: `drop-shadow(0 10px 25px ${numData.color}99) drop-shadow(0 0 30px ${numData.color}66)`,
        }}
      >
        {imgSrc ? (
          <img 
            src={imgSrc} 
            alt={`Number ${numData.num}`}
            className="w-full h-full object-contain"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl"
            style={{ 
              background: `linear-gradient(180deg, ${numData.gradient[0]}, ${numData.gradient[1]})`,
              border: `2px solid ${numData.color}`,
            }}>
            <span className="font-black text-white tabular-nums"
              style={{
                fontSize: isMobile ? '6rem' : '9rem',
                lineHeight: 1,
              }}>
              {numData.num}
            </span>
            <div className={`font-black mt-1 ${isMobile ? 'text-lg' : 'text-2xl'}`} 
              style={{ color: 'white' }}>
              {numData.en}
            </div>
          </div>
        )}
      </motion.div>

      {[
        { x: '0%', y: '5%', delay: 0, size: 14 },
        { x: '95%', y: '10%', delay: 0.5, size: 12 },
        { x: '-2%', y: '85%', delay: 1, size: 13 },
        { x: '97%', y: '88%', delay: 1.5, size: 11 },
      ].map((star, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none z-20"
          style={{ left: star.x, top: star.y }}
          initial={{ scale: 0 }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        >
          <Sparkles 
            size={star.size} 
            style={{ 
              color: numData.color,
              filter: `drop-shadow(0 0 6px ${numData.color})`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function EmojiCount({ emoji, count, color, isMobile }: { emoji: string; count: number; color: string; isMobile?: boolean }) {
  const rows: number[] = count <= 5 ? [count] : [5, count - 5];
  const emojiSize = isMobile ? 'text-2xl' : 'text-4xl';
  const gap = isMobile ? 'gap-1.5' : 'gap-2.5';
  return (
    <div className={`flex flex-col items-center ${gap}`}>
      {rows.map((n, ri) => (
        <div key={ri} className={`flex flex-wrap justify-center ${gap}`}>
          {Array.from({ length: n }).map((_, i) => (
            <motion.span key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.06 + ri * 0.2, type: 'spring', stiffness: 400 }}
              className={`${emojiSize} select-none`}
              style={{ filter: `drop-shadow(0 4px 12px ${color}99)` }}>
              {emoji}
            </motion.span>
          ))}
        </div>
      ))}
    </div>
  );
}

function NumberChoiceMobile({ numData, allNumbers, onCorrect, onWrong }: {
  numData: EnglishNumberItem;
  allNumbers: EnglishNumberItem[];
  onCorrect: (clientX: number, clientY: number) => void;
  onWrong: () => void;
}) {
  const [choices, setChoices] = useState<number[]>([]);
  const [hiddenNums, setHiddenNums] = useState<Set<number>>(new Set());
  const [wrongNum, setWrongNum] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct'>('idle');
  const [flyingNumber, setFlyingNumber] = useState<{ num: number; fromRect: DOMRect; toRect: DOMRect; } | null>(null);
  
  const targetBoxRef = useRef<HTMLDivElement>(null);
  const choiceRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const darkColor = useMemo(() => getDarkColor(numData.color), [numData.color]);

  useEffect(() => {
    setChoices(generateNumberChoices(numData.num, allNumbers, 3));
    setHiddenNums(new Set());
    setWrongNum(null);
    setStatus('idle');
    setFlyingNumber(null);
  }, [numData.num, allNumbers]);

  const handleChoice = (choice: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (status === 'correct' || hiddenNums.has(choice)) return;

    if (choice === numData.num) {
      const buttonEl = choiceRefs.current[choice];
      const targetEl = targetBoxRef.current;
      if (buttonEl && targetEl) {
        const fromRect = buttonEl.getBoundingClientRect();
        const toRect = targetEl.getBoundingClientRect();
        setFlyingNumber({ num: choice, fromRect, toRect });
        setHiddenNums(prev => new Set(prev).add(choice));
        setTimeout(() => { setStatus('correct'); onCorrect(e.clientX, e.clientY); }, 700);
      }
    } else {
      setWrongNum(choice);
      playBuzzSound();
      onWrong();
      setTimeout(() => setWrongNum(null), 600);
    }
  };

  return (
    <>
      <AnimatePresence>
        {flyingNumber && (
          <motion.div className="fixed pointer-events-none z-[100] flex items-center justify-center rounded-2xl"
            initial={{ left: flyingNumber.fromRect.left, top: flyingNumber.fromRect.top, width: flyingNumber.fromRect.width, height: flyingNumber.fromRect.height, scale: 1, opacity: 1 }}
            animate={{ left: flyingNumber.toRect.left, top: flyingNumber.toRect.top, width: flyingNumber.toRect.width, height: flyingNumber.toRect.height, scale: [1, 1.3, 1], opacity: [1, 1, 0] }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], opacity: { times: [0, 0.7, 1] }, scale: { times: [0, 0.5, 1] } }}
            style={{
              background: `linear-gradient(145deg, ${numData.gradient[0]}, ${numData.gradient[1]})`,
              border: `2px solid rgba(255,255,255,0.6)`,
              boxShadow: `0 8px 30px ${numData.color}cc, 0 0 40px ${numData.color}88`,
            }}>
            <span className="font-black text-white tabular-nums"
              style={{ fontSize: '3rem', lineHeight: 1, textShadow: `0 2px 8px rgba(0,0,0,0.5)` }}>
              {flyingNumber.num}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md mx-auto p-3 rounded-[1.5rem] relative overflow-hidden"
        style={{
          background: 'rgba(20,15,55,0.55)',
          backdropFilter: 'blur(30px) saturate(180%)',
          WebkitBackdropFilter: 'blur(30px) saturate(180%)',
          border: '2px solid rgba(255,255,255,0.2)',
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 50px ${numData.color}33`,
        }}>
        <div className="absolute inset-0 pointer-events-none rounded-[1.5rem]"
          style={{ background: `radial-gradient(ellipse at 50% 0%, ${numData.color}33, transparent 60%)` }} />
        
        <div className="relative z-10 flex flex-col items-center gap-2.5">
          
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="px-4 py-1.5 rounded-2xl"
            style={{ 
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(245,245,255,0.9))', 
              border: `2px solid ${numData.color}66`, 
              boxShadow: `0 4px 15px ${numData.color}44` 
            }}>
            <span className="font-black text-xs text-gray-800">استمع جيداً واختر الرقم</span>
          </motion.div>

          <div ref={targetBoxRef} className="relative">
            <HeroNumberDisplay numData={numData} isMobile />
            {status === 'correct' && (
              <motion.div className="absolute inset-0 pointer-events-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {[0, 60, 120, 180, 240, 300].map(angle => (
                  <motion.div key={angle} className="absolute"
                    style={{ top: '50%', left: '50%', width: 10, height: 10, background: '#FFD700', borderRadius: '50%', boxShadow: '0 0 15px #FFD700', transformOrigin: '0 0' }}
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{ x: Math.cos(angle * Math.PI / 180) * 80, y: Math.sin(angle * Math.PI / 180) * 80, scale: 0, opacity: 0 }}
                    transition={{ duration: 0.8 }} />
                ))}
              </motion.div>
            )}
          </div>

          <SoundButton onClick={() => speakEnglishNumber(numData.en)} color={numData.color} size={45} />

          <div className="flex items-center gap-1.5">
            <span className="font-black text-white text-xs">اختر الرقم الصحيح</span>
            <span className="text-sm">👇</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 w-full" dir="ltr">
            {choices.map((choice, idx) => {
              const isHidden = hiddenNums.has(choice);
              const isWrong = wrongNum === choice;

              return (
                <AnimatePresence key={`${numData.num}-${choice}-${idx}`} mode="wait">
                  {!isHidden && (
                    <motion.button
                      ref={el => { choiceRefs.current[choice] = el; }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={isWrong ? { x: [-8, 8, -8, 8, 0], scale: 1, opacity: 1 } : { scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={isWrong ? { duration: 0.4 } : { delay: idx * 0.1, type: 'spring', stiffness: 300 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleChoice(choice, e)}
                      disabled={status === 'correct' || isWrong || flyingNumber !== null}
                      className="relative rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden border-2"
                      style={{
                        width: 70, height: 70,
                        background: isWrong 
                          ? 'linear-gradient(145deg, #FF4444, #CC0000)' 
                          : 'linear-gradient(145deg, rgba(255,255,255,0.98), rgba(245,245,255,0.95))',
                        borderColor: isWrong ? '#FF4444' : `${numData.color}aa`,
                        boxShadow: isWrong ? '0 5px 18px rgba(255,68,68,0.6)' : `0 5px 18px ${numData.color}55`,
                      }}
                    >
                      <span className="font-black tabular-nums"
                        style={{
                          fontSize: '2.2rem',
                          lineHeight: 1,
                          color: isWrong ? 'white' : darkColor,
                          textShadow: isWrong ? '0 2px 6px rgba(0,0,0,0.4)' : 'none',
                        }}
                      >
                        {choice}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              );
            })}
          </div>

          <AnimatePresence>
            {status === 'correct' && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 font-black text-xs py-1 px-3 rounded-xl"
                style={{ background: 'rgba(88,204,2,0.3)', color: '#58CC02', border: '1.5px solid #58CC0288' }}>
                <Check size={12} /> ممتاز!
              </motion.div>
            )}
            {wrongNum !== null && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 font-black text-xs py-1 px-3 rounded-xl"
                style={{ background: 'rgba(255,68,68,0.3)', color: '#FF6B6B', border: '1.5px solid #FF444488' }}>
                <X size={12} /> جرب تاني
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function WordBuilderMobileNumber({ numData, onComplete, onWrong }: {
  numData: EnglishNumberItem;
  onComplete: (clientX: number, clientY: number) => void;
  onWrong: () => void;
}) {
  const word = numData.en.toUpperCase();
  const [shuffledLetters, setShuffledLetters] = useState<string[]>([]);
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [wrongShake, setWrongShake] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [flyingLetter, setFlyingLetter] = useState<{
    letter: string;
    fromRect: DOMRect;
    toRect: DOMRect;
    targetIdx: number;
  } | null>(null);
  
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const letterRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const darkColor = useMemo(() => getDarkColor(numData.color), [numData.color]);

  useEffect(() => {
    setShuffledLetters(shuffleWordLetters(word));
    setPlacedIndices([]);
    setWrongShake(null);
    setIsComplete(false);
    setFlyingLetter(null);
  }, [word]);

  const handleLetterClick = (letter: string, idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (isComplete || placedIndices.includes(idx) || flyingLetter !== null) return;

    const nextExpectedLetter = word[placedIndices.length];
    const cx = e.clientX;
    const cy = e.clientY;
    
    if (letter.toLowerCase() === nextExpectedLetter.toLowerCase()) {
      const targetIdx = placedIndices.length;
      const buttonEl = letterRefs.current[idx];
      const slotEl = slotRefs.current[targetIdx];

      if (buttonEl && slotEl) {
        const fromRect = buttonEl.getBoundingClientRect();
        const toRect = slotEl.getBoundingClientRect();

        // ✅ حط الحرف فوراً + شغّل الأنيميشن
        setPlacedIndices(prev => [...prev, idx]);
        setFlyingLetter({ letter, fromRect, toRect, targetIdx });
        playCoinSound();

        // ✅ لو ده آخر حرف - نجهز للنجاح
        const willBeComplete = placedIndices.length + 1 === word.length;

        setTimeout(() => {
          setFlyingLetter(null);
          
          if (willBeComplete) {
            setIsComplete(true);
            speakEnglishNumber(word);
            setTimeout(() => {
              onComplete(cx, cy);
            }, 500);
          }
        }, 500);
      }
    } else {
      setWrongShake(idx);
      playBuzzSound();
      onWrong();
      setTimeout(() => setWrongShake(null), 600);
    }
  };

  return (
    <>
      <AnimatePresence>
        {flyingLetter && (
          <motion.div
            className="fixed pointer-events-none z-[100] flex items-center justify-center rounded-lg"
            initial={{
              left: flyingLetter.fromRect.left,
              top: flyingLetter.fromRect.top,
              width: flyingLetter.fromRect.width,
              height: flyingLetter.fromRect.height,
              scale: 1,
            }}
            animate={{
              left: flyingLetter.toRect.left,
              top: flyingLetter.toRect.top,
              width: flyingLetter.toRect.width,
              height: flyingLetter.toRect.height,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
              scale: { times: [0, 0.5, 1] },
            }}
            style={{
              background: `linear-gradient(145deg, ${numData.gradient[0]}, ${numData.gradient[1]})`,
              border: `2px solid rgba(255,255,255,0.6)`,
              boxShadow: `0 6px 25px ${numData.color}cc`,
            }}
          >
            <span className="font-black text-white"
              style={{
                fontSize: '1.5rem',
                lineHeight: 1,
                textShadow: `0 2px 6px rgba(0,0,0,0.5)`,
              }}>
              {flyingLetter.letter}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md mx-auto p-3 rounded-[1.5rem] relative overflow-hidden"
        style={{
          background: 'rgba(20,15,55,0.45)',
          backdropFilter: 'blur(30px) saturate(180%)',
          WebkitBackdropFilter: 'blur(30px) saturate(180%)',
          border: '2px solid rgba(255,255,255,0.2)',
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 50px ${numData.color}33`,
        }}>
        <div className="absolute inset-0 pointer-events-none rounded-[1.5rem]"
          style={{ background: `radial-gradient(ellipse at 50% 0%, ${numData.color}33, transparent 60%)` }} />
        
        <div className="relative z-10 flex flex-col items-center gap-2">
          
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1.5 rounded-2xl"
            style={{ 
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(245,245,255,0.9))', 
              border: `2px solid ${numData.color}66`, 
              boxShadow: `0 4px 15px ${numData.color}44` 
            }}>
            <span className="font-black text-xs text-gray-800">استمع للكلمة ورتب الحروف</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, -4, 0] }} 
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="relative select-none flex-shrink-0"
            style={{ 
              width: 150,
              height: 180,
              filter: `drop-shadow(0 8px 20px ${numData.color}99) drop-shadow(0 0 25px ${numData.color}66)`,
            }}>
            {NUMBER_WORD_IMAGES[numData.en] ? (
              <img 
                src={NUMBER_WORD_IMAGES[numData.en]} 
                alt={numData.en}
                className="w-full h-full object-contain"
                draggable={false}
              />
            ) : (
              <div className="w-full h-full rounded-2xl flex flex-col items-center justify-center border-2 p-2"
                style={{ 
                  background: `linear-gradient(180deg, ${numData.gradient[0]}, ${numData.gradient[1]})`,
                  borderColor: numData.color,
                }}>
                <span className="font-black text-white" style={{ fontSize: '1.6rem' }}>
                  {numData.en}
                </span>
                <span className="text-xs font-bold text-white/80 mt-1">{numData.ar}</span>
              </div>
            )}
          </motion.div>

          <div className="text-center">
            <div className="font-bold text-xs" 
              style={{ color: numData.color, textShadow: '0 2px 6px rgba(0,0,0,0.7)' }}>
              {numData.ar}
            </div>
          </div>

          <SoundButton onClick={() => speakEnglishNumber(word)} color={numData.color} size={38} />

          <div className="flex items-center justify-center gap-1.5 flex-wrap mt-1" dir="ltr">
            {word.split('').map((letter, idx) => {
              const isFilled = idx < placedIndices.length;
              return (
                <motion.div
                  ref={el => { slotRefs.current[idx] = el; }}
                  key={`slot-${idx}`}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: isFilled ? [0.8, 1.15, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-lg flex items-center justify-center flex-shrink-0 border-2 relative overflow-hidden"
                  style={{
                    width: 34, height: 42,
                    background: isFilled 
                      ? `linear-gradient(145deg, ${numData.gradient[0]}, ${numData.gradient[1]})` 
                      : 'rgba(255,255,255,0.05)',
                    borderColor: isFilled ? numData.color : `${numData.color}55`,
                    borderStyle: isFilled ? 'solid' : 'dashed',
                    boxShadow: isFilled ? `0 4px 12px ${numData.color}aa` : 'none',
                  }}
                >
                  {!isFilled && (
                    <span className="font-black absolute inset-0 flex items-center justify-center pointer-events-none"
                      style={{
                        fontSize: '1.3rem',
                        lineHeight: 1,
                        color: numData.color,
                        opacity: 0.25,
                      }}
                    >
                      {letter}
                    </span>
                  )}
                  
                  {isFilled && (
                    <motion.span
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="font-black text-white relative z-10"
                      style={{
                        fontSize: '1.4rem',
                        lineHeight: 1,
                        textShadow: '0 2px 6px rgba(0,0,0,0.5)',
                      }}
                    >
                      {letter}
                    </motion.span>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-1.5 flex-wrap mt-1" dir="ltr">
            {shuffledLetters.map((letter, idx) => {
              const isPlaced = placedIndices.includes(idx);
              const isShaking = wrongShake === idx;
              const isFlying = flyingLetter && flyingLetter.letter === letter && !placedIndices.includes(idx);

              return (
                <AnimatePresence key={`shuffled-${idx}`} mode="wait">
                  {!isPlaced && !isFlying && (
                    <motion.button
                      ref={el => { letterRefs.current[idx] = el; }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={isShaking ? {
                        x: [-6, 6, -6, 6, 0],
                        scale: 1, opacity: 1,
                        background: 'linear-gradient(145deg, #FF4444, #CC0000)',
                      } : { scale: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={isShaking 
                        ? { duration: 0.4 }
                        : { delay: idx * 0.05, type: 'spring', stiffness: 300 }
                      }
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleLetterClick(letter, idx, e)}
                      disabled={isComplete || flyingLetter !== null}
                      className="rounded-lg flex items-center justify-center flex-shrink-0 border-2"
                      style={{
                        width: 40, height: 40,
                        background: isShaking 
                          ? 'linear-gradient(145deg, #FF4444, #CC0000)' 
                          : 'linear-gradient(145deg, rgba(255,255,255,0.98), rgba(245,245,255,0.95))',
                        borderColor: isShaking ? '#FF4444' : `${numData.color}aa`,
                        boxShadow: isShaking 
                          ? '0 4px 15px rgba(255,68,68,0.6)' 
                          : `0 4px 14px ${numData.color}55`,
                      }}
                    >
                      <span className="font-black"
                        style={{
                          fontSize: '1.4rem',
                          lineHeight: 1,
                          color: isShaking ? 'white' : darkColor,
                          textShadow: isShaking ? '0 2px 6px rgba(0,0,0,0.4)' : 'none',
                        }}
                      >
                        {letter}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              );
            })}
          </div>

          <AnimatePresence>
            {isComplete && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 font-black text-sm py-1.5 px-4 rounded-xl mt-1"
                style={{ 
                  background: 'rgba(88,204,2,0.3)', 
                  color: '#58CC02', 
                  border: '2px solid #58CC0288' 
                }}>
                <Check size={14} /> ممتاز! 🎉
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function HeroWordDisplay({ numData, isMobile }: { numData: EnglishNumberItem; isMobile?: boolean }) {
  const size = isMobile ? 200 : 320;
  const imgSrc = NUMBER_WORD_IMAGES[numData.en];

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <motion.div className="absolute inset-8 rounded-3xl blur-3xl"
        style={{ background: `radial-gradient(circle, ${numData.color}66, transparent 70%)` }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} 
      />

      <motion.div 
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full select-none"
        style={{
          filter: `drop-shadow(0 10px 25px ${numData.color}99) drop-shadow(0 0 30px ${numData.color}66)`,
        }}
      >
        {imgSrc ? (
          <img 
            src={imgSrc} 
            alt={numData.en}
            className="w-full h-full object-contain"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl"
            style={{ 
              background: `linear-gradient(180deg, ${numData.gradient[0]}, ${numData.gradient[1]})`,
              border: `2px solid ${numData.color}`,
            }}>
            <span className="font-black text-white"
              style={{
                fontSize: isMobile ? '3rem' : '5rem',
                lineHeight: 1,
              }}>
              {numData.en}
            </span>
            <div className={`font-black mt-2 ${isMobile ? 'text-base' : 'text-xl'}`} 
              style={{ color: 'white' }}>
              {numData.ar}
            </div>
          </div>
        )}
      </motion.div>

      {[
        { x: '0%', y: '5%', delay: 0, size: 14 },
        { x: '95%', y: '10%', delay: 0.5, size: 12 },
        { x: '-2%', y: '85%', delay: 1, size: 13 },
        { x: '97%', y: '88%', delay: 1.5, size: 11 },
      ].map((star, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none z-20"
          style={{ left: star.x, top: star.y }}
          initial={{ scale: 0 }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        >
          <Sparkles 
            size={star.size} 
            style={{ 
              color: numData.color,
              filter: `drop-shadow(0 0 6px ${numData.color})`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════
// 🎧 Phase 1: Listen & Select Number
// ═══════════════════════════════════════
function ListenPhase({ numData, allNumbers, groupTitle, onDone, onLeoReact, onCombo, onCorrect, isMobile }: {
  numData: EnglishNumberItem; allNumbers: EnglishNumberItem[]; groupTitle: string; onDone: () => void;
  onLeoReact: (mood: LeoMood) => void; onCombo: () => void;
  onCorrect: (x: number, y: number) => void; isMobile: boolean;
}) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [confettiPos, setConfettiPos] = useState({ x: 0, y: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const sync = useStageSync(); const busy = useRef(false); const [retry, setRetry] = useState(0);

  useEffect(() => {
    setInput(''); setStatus('idle'); busy.current = false;
    // ليو هو اللي بينطق الرقم بالترتيب، فالمرحلة ما بتنطقش لوحدها
    return () => {};
  }, [numData.num]);

  const handleMobileCorrect = async (cx: number, cy: number) => {
    if (sync.active) { const r = await sync.submit('en-number:' + numData.num + ':listen', String(numData.num), undefined, true); if (r && !r.correct) { onLeoReact('sad'); setRetry(k => k + 1); return; } }
    speakEnglishNumber(numData.en);
    playCoinSound();
    onCombo();
    onLeoReact('happy');
    setConfettiPos({ x: cx, y: cy });
    setConfettiTrigger(t => t + 1);
    onCorrect(cx, cy);
    setTimeout(onDone, 1400);
  };

  const handleMobileWrong = () => {
    onLeoReact('sad');
  };

  const handleCheck = async (e?: React.MouseEvent) => {
    if (busy.current) return;
    const localOk = input.trim() === String(numData.num);
    let accepted = localOk;
    if (sync.active) { busy.current = true; const r = await sync.submit('en-number:' + numData.num + ':listen', input.trim(), undefined, localOk); busy.current = false; accepted = r ? r.correct === true : localOk; }
    if (accepted) {
      setStatus('correct');
      speakEnglishNumber(numData.en);
      playCoinSound();
      onCombo();
      onLeoReact('happy');
      let cx = 0, cy = 0;
      if (e) { cx = e.clientX; cy = e.clientY; }
      else if (inputRef.current) {
        const r = inputRef.current.getBoundingClientRect();
        cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      }
      setConfettiPos({ x: cx, y: cy });
      setConfettiTrigger(t => t + 1);
      onCorrect(cx, cy);
      setTimeout(onDone, 1000);
    } else {
      setStatus('wrong');
      playBuzzSound();
      onLeoReact('sad');
      setTimeout(() => { setStatus('idle'); setInput(''); }, 900);
    }
  };

  return (
    <>
      <ConfettiBurst trigger={confettiTrigger} x={confettiPos.x} y={confettiPos.y} colors={numData.gradient.concat(['#FFD700', '#FFFFFF'])} />
      <motion.div key={`listen-${numData.num}`}
        initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="w-full max-w-5xl mx-auto">
        {isMobile ? (
          <NumberChoiceMobile key={`nc-${retry}`}
            numData={numData}
            allNumbers={allNumbers}
            onCorrect={handleMobileCorrect}
            onWrong={handleMobileWrong}
          />
        ) : (
          <div className="flex items-stretch justify-center gap-5 w-full max-w-4xl mx-auto">
            <GlassCard className="flex-1 max-w-sm p-5" accentColor={numData.color} isMobile={false}><div className="flex flex-col items-center justify-center gap-4 h-full">
              <HeroNumberDisplay numData={numData} />
              <SoundButton onClick={() => speakEnglishNumber(numData.en)} color={numData.color} label="استمع للرقم" />
            </div></GlassCard>
            <GlassCard className="flex-1 max-w-sm p-5" accentColor={numData.color} isMobile={false}><div className="flex flex-col justify-center gap-5 h-full w-full">
              <div className="text-center lg:text-right">
                <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: `${numData.color}aa` }}>
                  Number · {groupTitle}
                </div>
                <div className="text-2xl font-black text-white">اكتب الرقم</div>
                <div className="text-sm font-bold text-white/40 mt-1">بالأرقام (1, 2, 3...)</div>
              </div>
              <GhostInput ref={inputRef} value={input}
                onChange={v => { setInput(v); setStatus('idle'); }} onEnter={handleCheck}
                ghostText={String(numData.num)} color={numData.color} status={status}
                fontSize="4rem" maxLength={2} inputMode="numeric" numbersOnly />
              <AnimatePresence>
                {status !== 'idle' && (
                  <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2 font-black text-sm py-2.5 rounded-xl backdrop-blur-sm"
                    style={{
                      background: status === 'correct' ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.18)',
                      color: status === 'correct' ? '#22c55e' : '#ef4444',
                      border: `1px solid ${status === 'correct' ? '#22c55e44' : '#ef444444'}`,
                    }}>
                    {status === 'correct' ? '✅ ممتاز!' : '❌ جرب تاني'}
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                onClick={handleCheck} disabled={!input}
                className="w-full py-3 rounded-2xl font-black text-lg text-white disabled:opacity-50 transition-all"
                style={{ background: 'linear-gradient(135deg, #58CC02, #4AA802)', boxShadow: '0 6px 20px rgba(88,204,2,0.5)', borderBottom: '4px solid #3A8602' }}>
                تحقق ✓
              </motion.button>
            </div></GlassCard>
          </div>
        )}
      </motion.div>
    </>
  );
}

// ═══════════════════════════════════════
// ✏️ Phase 2: Word Builder (Spelling)
// ═══════════════════════════════════════
function WritePhase({ numData, groupTitle, onDone, onLeoReact, onCombo, onCorrect, isMobile }: {
  numData: EnglishNumberItem; groupTitle: string; onDone: () => void;
  onLeoReact: (mood: LeoMood) => void; onCombo: () => void;
  onCorrect: (x: number, y: number) => void; isMobile: boolean;
}) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [confettiPos, setConfettiPos] = useState({ x: 0, y: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const sync = useStageSync(); const busy = useRef(false); const [retry, setRetry] = useState(0);

  useEffect(() => { setInput(''); setStatus('idle'); busy.current = false; return () => {}; }, [numData.num]);

  const handleMobileComplete = async (cx: number, cy: number) => {
    if (sync.active) { const r = await sync.submit('en-number:' + numData.num + ':write', numData.en, undefined, true); if (r && !r.correct) { onLeoReact('sad'); setRetry(k => k + 1); return; } }
    playCoinSound();
    onCombo();
    onLeoReact('happy');
    setConfettiPos({ x: cx, y: cy });
    setConfettiTrigger(t => t + 1);
    onCorrect(cx, cy);
    setTimeout(onDone, 1400);
  };

  const handleMobileWrong = () => {
    onLeoReact('sad');
  };

  const handleCheck = async (e?: React.MouseEvent) => {
    if (busy.current) return;
    const localOk = input.trim().toLowerCase() === numData.en.toLowerCase();
    let accepted = localOk;
    if (sync.active) { busy.current = true; const r = await sync.submit('en-number:' + numData.num + ':write', input.trim(), undefined, localOk); busy.current = false; accepted = r ? r.correct === true : localOk; }
    if (accepted) {
      setStatus('correct');
      speakEnglishNumber(numData.en);
      playCoinSound();
      onCombo();
      onLeoReact('happy');
      let cx = 0, cy = 0;
      if (e) { cx = e.clientX; cy = e.clientY; }
      else if (inputRef.current) {
        const r = inputRef.current.getBoundingClientRect();
        cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      }
      setConfettiPos({ x: cx, y: cy });
      setConfettiTrigger(t => t + 1);
      onCorrect(cx, cy);
      setTimeout(onDone, 1000);
    } else {
      setStatus('wrong');
      playBuzzSound();
      onLeoReact('sad');
      setTimeout(() => { setStatus('idle'); setInput(''); }, 900);
    }
  };


  return (
    <>
      <ConfettiBurst trigger={confettiTrigger} x={confettiPos.x} y={confettiPos.y} colors={numData.gradient.concat(['#FFD700', '#FFFFFF'])} />
      <motion.div key={`write-${numData.num}`}
        initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="w-full max-w-5xl mx-auto">
        {isMobile ? (
          <WordBuilderMobileNumber key={`wb-${retry}`}
            numData={numData}
            onComplete={handleMobileComplete}
            onWrong={handleMobileWrong}
          />
        ) : (
          <div className="flex items-stretch justify-center gap-5 w-full max-w-4xl mx-auto">
            <GlassCard className="flex-1 max-w-sm p-5" accentColor={numData.color} isMobile={false}><div className="flex flex-col items-center justify-center gap-4 h-full">
              <HeroWordDisplay numData={numData} />
              <SoundButton onClick={() => speakEnglishNumber(numData.en)} color={numData.color} label="استمع للكلمة" />
            </div></GlassCard>
            <GlassCard className="flex-1 max-w-sm p-5" accentColor={numData.color} isMobile={false}><div className="flex flex-col justify-center gap-4 h-full w-full">
              <div className="text-center lg:text-right">
                <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: `${numData.color}aa` }}>
                  Word · بالإنجليزية
                </div>
                <div className="text-2xl font-black text-white">اكتب الكلمة</div>
                <div className="text-sm font-bold text-white/40 mt-1">{numData.ar}</div>
              </div>
              <GhostInput ref={inputRef} value={input}
                onChange={v => { setInput(v); setStatus('idle'); }} onEnter={handleCheck}
                ghostText={numData.en} color={numData.color} status={status} fontSize="1.8rem" />
                            <AnimatePresence>
                {status !== 'idle' && (
                  <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2 font-black text-sm py-2.5 rounded-xl backdrop-blur-sm"
                    style={{
                      background: status === 'correct' ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.18)',
                      color: status === 'correct' ? '#22c55e' : '#ef4444',
                      border: `1px solid ${status === 'correct' ? '#22c55e44' : '#ef444444'}`,
                    }}>
                    {status === 'correct' ? '✅ ممتاز!' : '❌ جرب تاني'}
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                onClick={handleCheck} disabled={!input}
                className="w-full py-3 rounded-2xl font-black text-lg text-white disabled:opacity-50 transition-all"
                style={{ background: 'linear-gradient(135deg, #58CC02, #4AA802)', boxShadow: '0 6px 20px rgba(88,204,2,0.5)', borderBottom: '4px solid #3A8602' }}>
                تحقق ✓
              </motion.button>
            </div></GlassCard>
          </div>
        )}
      </motion.div>
    </>
  );
}

// ═══════════════════════════════════════
// 🎤 Phase 3: Speaking Practice
// ═══════════════════════════════════════
function LondonEyeTest({ groupNumbers, onPass, onLeoReact, onCombo, onCorrect, onSayNumber }: {
  groupNumbers: EnglishNumberItem[]; onPass: () => void;
  onLeoReact: (m: LeoMood) => void; onCombo: () => void;
  onCorrect: (x: number, y: number) => void;
  onSayNumber?: (en: string) => void;
}) {
  const [targetIdx, setTargetIdx] = useState(0);
  const targetNum = groupNumbers[targetIdx];const solved=useRef(new Set<number>());const sync=useStageSync();const busy=useRef(false);

  useEffect(() => {
    // ليو بيقول الرقم بصوته هو، من التسجيل، بدل جملة إنجليزية بصوت الجهاز
    if (targetNum) {
      if (onSayNumber) onSayNumber(targetNum.en);
      else void speakEnglishNumber(targetNum.en);
    }
  }, [targetIdx, targetNum]);

  const handleCabinClick = async (num: EnglishNumberItem, e: React.MouseEvent) => {
    if(solved.current.has(num.num)||busy.current)return;
    let ok = num.num === targetNum.num;
    if (sync.active) { busy.current=true; const r = await sync.submit('en-number:'+targetNum.num+':find', String(num.num), undefined, num.num === targetNum.num); busy.current=false; if(r) ok = r.correct; }
    if (ok) {solved.current.add(num.num);
      playCoinSound(); onCombo(); onLeoReact('celebrate');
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
        <div className="text-xs font-bold text-amber-300">تحدي عين لندن — ابحث عن الكارت الصحيح!</div>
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
      className="max-w-md mx-auto p-8 text-center flex flex-col items-center gap-4 relative z-10 rounded-3xl bg-slate-950/90 border border-amber-200"
    >
      <motion.div 
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-8xl drop-shadow-[0_0_30px_rgba(255,215,0,0.6)]"
      >
        <Trophy size={120} aria-hidden="true"/>
      </motion.div>
      <h2 className="text-3xl font-black text-white drop-shadow-lg">أحسنت! أنهيت {groupTitle}</h2>
      <motion.button 
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onNext} 
        className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 font-black text-lg text-white rounded-2xl shadow-[0_10px_30px_rgba(245,158,11,0.5)] border-2 border-amber-300"
      >
        المجموعة التالية
      </motion.button>
    </motion.div>
  );
}

function FinalScreen({ onReturn,remaining }: { onReturn: () => void;remaining:boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto p-8 text-center flex flex-col items-center gap-4 relative z-10 rounded-3xl bg-slate-950/90 border border-amber-200"
    >
      <motion.div 
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-9xl drop-shadow-[0_0_40px_rgba(255,215,0,0.6)]"
      >
        <GraduationCap size={140} aria-hidden="true"/>
      </motion.div>
      <h2 className="text-3xl font-black text-white drop-shadow-lg">{remaining?'خلصت لعبة الأرقام':'مبروك! أكملت درس الأرقام'}</h2>
      {remaining&&<p className="text-sm text-cyan-200 font-bold">فاضل تمارين الدرس علشان المحطة تتحسب مكتملة. ارجع للخريطة وكمّل من مكانك.</p>}
      <motion.button 
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onReturn} 
        className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 font-black text-lg text-white rounded-2xl shadow-[0_10px_30px_rgba(245,158,11,0.5)] border-2 border-amber-300"
      >
        {remaining?'كمّل الدرس':'العودة لخريطة لندن'}
      </motion.button>
    </motion.div>
  );
}

// Applied use: N objects are shown; the learner picks the matching English number name (server-graded, en-number:<n>:use).
// The objects have to be countable and the same every time: the number's own
// emoji is a London landmark (clock, bridge, bus), which reads as decoration on a
// "how many?" question and is not something a six-year-old can count.
const COUNTING_OBJECT = '🍎';
function UsePhase({ numData, onDone, onLeoReact, onCorrect }: { numData: EnglishNumberItem; onDone: () => void; onLeoReact: (m: LeoMood) => void; onCorrect: (x: number, y: number) => void }) {
  const sync = useStageSync(); const busy = useRef(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const choices = useMemo(() => generateNumberChoices(numData.num, ENGLISH_NUMBERS, 3), [numData.num]);
  useEffect(() => { setStatus('idle'); busy.current = false; return () => stopPracticeAudio(); }, [numData.num]);
  const pick = async (n: number, e: React.MouseEvent) => {
    if (busy.current || status === 'correct') return;
    const item = ENGLISH_NUMBERS.find(x => x.num === n)!;
    const localOk = n === numData.num;
    let accepted = localOk;
    busy.current = true;
    if (sync.active) { const r = await sync.submit('en-number:' + numData.num + ':use', item.en, undefined, localOk); accepted = r ? r.correct === true : localOk; }
    busy.current = false;
    if (accepted) { setStatus('correct'); speakEnglishNumber(numData.en); playCoinSound(); onLeoReact('happy'); onCorrect(e.clientX, e.clientY); setTimeout(onDone, 1100); }
    else { setStatus('wrong'); playBuzzSound(); onLeoReact('sad'); }
  };
  return (
    <section data-number-use="1" dir="rtl" className="mx-auto w-full max-w-[420px] rounded-3xl p-4 text-center" style={{ background: 'rgba(20,15,55,0.82)', border: '2px solid ' + numData.color, backdropFilter: 'blur(24px)' }}>
      <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 16, background: 'rgba(255,255,255,.95)', color: '#1f2937', fontWeight: 900, fontSize: 14 }}>كام عدد؟ اختار الاسم الصح</div>
      {/* الأشياء اللي الطفل بيعدها هي أشياء تتعد فعلًا. إيموجي الرقم في الدرس
          معلم من معالم لندن (ساعة، كوبري، أتوبيس) ومالوش علاقة بالعد، فما ينفعش
          يتكرر هنا كأنه هو السؤال. */}
      <div aria-label={'عدد ' + numData.num} role="img" className="flex flex-wrap justify-center gap-1 my-4" style={{ fontSize: numData.num > 6 ? 30 : 38, lineHeight: 1.2 }}>
        {Array.from({ length: numData.num }, (_, i) => <span key={i} aria-hidden="true">{COUNTING_OBJECT}</span>)}
      </div>
      <div className="grid gap-2" dir="ltr">
        {choices.map(n => { const it = ENGLISH_NUMBERS.find(x => x.num === n)!; return (
          <button key={n} type="button" lang="en-GB" onClick={e => pick(n, e)} style={{ minHeight: 48, borderRadius: 16, background: '#fff', color: '#1e1b4b', fontWeight: 900, fontSize: 20 }}>{it.en}</button>
        ); })}
      </div>
      <p role="status" aria-live="polite" data-number-use-status={status} className="mt-3 text-sm" style={{ minHeight: 24 }}>{status === 'correct' ? 'برافو! ' + numData.en : status === 'wrong' ? 'مش دي. عدّ تاني وجرّب.' : ''}</p>
    </section>
  );
}

// ═══════════════════════════════════════
// 🎯 Page Inner Component
// ═══════════════════════════════════════
function NumbersInner({onExit,onCharacter}:{onExit:()=>void;onCharacter:()=>void}) {
 const sync=useStageSync();const resumed=useRef(false);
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

  const { stats, addPoints, incStreak, addStar, addLevelProgress } = useGameStats();

  const currentGroup = ENGLISH_NUMBER_GROUPS[groupIdx];
  const currentNum = currentGroup?.numbers[numIdx];

  // ─── دليل ليو في درس الأرقام: سطر واحد في المرة، والرقم نفسه بصوته ───
  const [guideText, setGuideText] = useState<string | null>(null);
  const [guideSpeaking, setGuideSpeaking] = useState(false);
  const lastGuideRef = useRef<GuideEntry | null>(null);
  const explainedRef = useRef(new Set<string>());
  const pendingGuideRef = useRef(false);
  const unlockArmedRef = useRef(false);
  const stageKeyRef = useRef('');
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const queueGenRef = useRef(0);
  const queueRef = useRef<Promise<void>>(Promise.resolve());

  const runGuideLine = useCallback(async (entry: GuideEntry | null): Promise<GuidePlayResult> => {
    if (!entry) return 'failed';
    lastGuideRef.current = entry;
    setGuideText(entry.text);
    setGuideSpeaking(true);
    const result = await speakGuideLine(entry, englishNumbersGuide.voiceLocale);
    // سطر مالوش تسجيل ما بيتقالش، فاللافتة ما تفضلش مكتوبة على الفاضي
    if (result === 'failed') setGuideText(null);
    setGuideSpeaking(false);
    return result;
  }, []);

  const enqueue = useCallback((job: (gen: number) => Promise<void>) => {
    const gen = queueGenRef.current;
    queueRef.current = queueRef.current
      .then(() => (gen === queueGenRef.current && !pendingGuideRef.current ? job(gen) : undefined))
      .catch(() => {});
  }, []);

  const cutGuide = useCallback(() => {
    queueGenRef.current += 1;
    queueRef.current = Promise.resolve();
    stopGuide();
    setGuideSpeaking(false);
  }, []);

  const retryAfterUnlockRef = useRef<() => void>(() => {});
  const armUnlock = useCallback(() => {
    if (unlockArmedRef.current || isGuideAudioUnlocked()) return;
    unlockArmedRef.current = true;
    const open = () => {
      unlockGuideAudio();
      window.removeEventListener('pointerdown', open, true);
      window.removeEventListener('touchstart', open, true);
      window.removeEventListener('keydown', open, true);
      unlockArmedRef.current = false;
      retryAfterUnlockRef.current();
    };
    window.addEventListener('pointerdown', open, true);
    window.addEventListener('touchstart', open, true);
    window.addEventListener('keydown', open, true);
  }, []);

  const speakStage = useCallback((stageId: string, force = false) => {
    if (!force && explainedRef.current.has(stageId)) return;
    explainedRef.current.add(stageId);
    const entry = guideLineFor(englishNumbersGuide, stageId, { mobile: isMobile });
    if (!entry) return;
    enqueue(async (gen) => {
      const result = await runGuideLine(entry);
      if (gen !== queueGenRef.current) return;
      pendingGuideRef.current = result === 'blocked';
      if (result === 'blocked') armUnlock();
    });
  }, [enqueue, runGuideLine, armUnlock, isMobile]);

  // الرقم نفسه بيتقال من تسجيله، وبعدين سطر واحد بيقول للطفل يعمل إيه
  const speakNumberInGuide = useCallback((en?: string) => {
    if (!en) return;
    enqueue(async (gen) => {
      if (!isGuideAudioUnlocked()) return;
      await speakEnglishNumber(en);
      await waitForOtherSound();
      if (gen !== queueGenRef.current) return;
    });
  }, [enqueue]);

  const repeatGuide = useCallback(() => {
    unlockGuideAudio();
    const entry = lastGuideRef.current;
    if (!entry) return;
    cutGuide();
    enqueue(async () => { await runGuideLine(entry); });
  }, [cutGuide, enqueue, runGuideLine]);

  retryAfterUnlockRef.current = () => {
    if (!pendingGuideRef.current) return;
    pendingGuideRef.current = false;
    cutGuide();
    enterStageRef.current(phaseRef.current);
  };

    // Leo teaches the number and its meaning before any card asks for it.
  const taughtNumbersRef = useRef<Set<string>>(new Set());
  const speakTeachingTake = useCallback((slug: string) => {
    const take = teachingTake(slug);
    if (!take || taughtNumbersRef.current.has(take.slug)) return;
    taughtNumbersRef.current.add(take.slug);
    enqueue(async (gen) => {
      setGuideText(take.line);
      setGuideSpeaking(true);
      const result = await speakGuideLine({ id: take.slug, text: take.line, audio: take.audio, recordedOnly: true }, englishNumbersGuide.voiceLocale);
      if (gen === queueGenRef.current) setGuideSpeaking(false);
      if (gen !== queueGenRef.current) return;
      if (result === 'blocked') unlockGuideAudio();
    });
  }, [enqueue]);
const enterStageRef = useRef<(stage: Phase) => void>(() => {});
  const enterStage = useCallback((stage: Phase) => {
    explainedRef.current.clear();
    if (stage === 'group-success' || stage === 'all-done' || stage === 'group-fail') {
      if (stage === 'group-success') {
        const holdKey = stageKeyRef.current;
        window.setTimeout(() => { if (stageKeyRef.current === holdKey) speakStage('group-success', true); }, 2600);
      }
      return;
    }
    if (stage === 'listen') {
      if (groupIdx === 0 && numIdx === 0) speakStage('lesson-open');
      // Leo teaches the number and its meaning before the card asks for it.
      speakTeachingTake('num-' + String(currentNum?.en || '').toLowerCase());
      speakNumberInGuide(currentNum?.en);
      speakStage('listen-guide');
      return;
    }
    if (stage === 'write') {
      speakNumberInGuide(currentNum?.en);
      speakStage('write-guide');
      return;
    }
    if (stage === 'speak') { speakStage('speak'); return; }
    if (stage === 'use') { speakStage('use'); return; }
    if (stage === 'test') { speakStage('test'); return; }
  }, [groupIdx, numIdx, currentNum?.en, speakStage, speakNumberInGuide]);
  enterStageRef.current = enterStage;

  // كل مرحلة بتتشرح لوحدها، وليو بيبدأ فورًا من غير أي وقفة
  useEffect(() => {
    const key = `${groupIdx}:${numIdx}:${phase}`;
    if (stageKeyRef.current === key) return;
    stageKeyRef.current = key;
    cutGuide();
    enterStage(phase);
  }, [phase, groupIdx, numIdx, enterStage, cutGuide]);

  useEffect(() => () => stopGuide(), []);

  // التسجيلات بتتجهّز قبل ما المرحلة تفتح
  useEffect(() => {
    preloadGuideTakes([
      '/guide/en/numbers/numbers-open.mp3',
      '/guide/en/numbers/numbers-listen-guide.mp3',
      '/guide/en/numbers/numbers-write-guide.mp3',
      '/guide/en/numbers/numbers-speak.mp3',
      '/guide/en/numbers/numbers-use.mp3',
      '/guide/en/numbers/numbers-test.mp3',
    ]);
  }, []);

  useEffect(() => {
    if (!currentNum) return;
    void preloadPracticeAudio([currentNum.en]);
  }, [currentNum]);
  useEffect(() => {
    if (!sync.active || !sync.ready || resumed.current) return;
    resumed.current = true;
    // Saved position comes from the server cursor only; reload cannot skip a phase.
    const m = /^en-number:(\d+):(listen|write|speech|use|find)$/.exec(sync.stage ?? '');
    if (!m) { setGroupIdx(ENGLISH_NUMBER_GROUPS.length - 1); setPhase('all-done'); return; }
    const n = Number(m[1]);
    const g = ENGLISH_NUMBER_GROUPS.findIndex(x => x.numbers.some(y => y.num === n));
    if (g < 0) return;
    setGroupIdx(g); setNumIdx(m[2] === 'find' ? 0 : ENGLISH_NUMBER_GROUPS[g].numbers.findIndex(y => y.num === n));
    setPhase(m[2] === 'listen' ? 'listen' : m[2] === 'write' ? 'write' : m[2] === 'speech' ? 'speak' : m[2] === 'use' ? 'use' : 'test');
  }, [sync.active, sync.ready, sync.stage]);

  const treasureState: 'closed' | 'half' | 'opend' = 
    numIdx < 2 ? 'closed' : numIdx < 4 ? 'half' : 'opend';

  const handleLeoReact = (mood: LeoMood) => {
    setLeoMood(mood);
    setTimeout(() => setLeoMood('idle'), 2500);
  };

  const handleCorrect = (x: number, y: number) => {
    if(rank<furthest)return;addPoints(10); incStreak(); addStar(); addLevelProgress(currentGroup.numbers.length);
    setConfettiPos({ x, y }); setConfettiTrigger(prev => prev + 1);
    setFlyingItems(prev => [...prev, { id: Date.now(), startX: x, startY: y, endX: window.innerWidth - 80, endY: 30, type: 'star' }]);
  };

  const handleNextStep = async (outcome?: 'success' | 'skip') => {
    if (phase === 'listen') setPhase('write');
    else if (phase === 'write') setPhase('speak');
    else if (phase === 'speak') {
      if (sync.active) {
        // Speaking is optional and earns no credit; the server records a technical skip only.
        const r = outcome === 'success' ? await sync.submit('en-number:' + currentNum.num + ':speech', currentNum.en, undefined, true) : await sync.submit('en-number:' + currentNum.num + ':speech', '', 'technical-skip', true);
        if (!r) return;
      }
      setPhase('use');
    }
    else if (phase === 'use') {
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
 const rank=groupIdx*21+numIdx*4+(['listen','write','speak','use'].indexOf(phase)>=0?['listen','write','speak','use'].indexOf(phase):20-numIdx*4);
 useEffect(()=>setFurthest(x=>Math.max(x,rank)),[rank]);
 const navigate=(delta:number)=>{const r=Math.max(0,Math.min(furthest,rank+delta)),g=Math.floor(r/21),local=r%21;epoch.current++;setRevision(x=>x+1);stopPracticeAudio();setGroupIdx(g);setNumIdx(Math.min(4,Math.floor(local/4)));setPhase(local===20?'test':(['listen','write','speak','use'] as Phase[])[local%4])};

  return (
    <div className="h-[100dvh] text-white relative overflow-hidden" dir="rtl" data-lesson-stage={phase} style={{ fontFamily: "'Tajawal', sans-serif" }}>
      {guideText && (
        <div style={{ position: 'fixed', left: 0, right: 0, bottom: 116, zIndex: 60, display: 'flex', justifyContent: 'center', padding: '0 12px', pointerEvents: 'none' }}>
          <div dir="rtl" role="status" aria-live="polite" style={{
            display: 'inline-block', maxWidth: 300,
            background: 'rgba(8,20,28,.92)', border: '1px solid rgba(245,166,35,.45)',
            borderRadius: 14, padding: '7px 12px', color: '#fff', fontSize: 12,
            fontWeight: 700, lineHeight: 1.6, textAlign: 'center',
            boxShadow: '0 10px 24px rgba(0,0,0,.45)',
          }}>
            {guideText}
          </div>
        </div>
      )}
      <ReturnMenu inLesson onMap={handleHomeClick} onCharacter={()=>{epoch.current++;onCharacter()}}/><p className="fixed top-[60px] left-2 z-40 text-[10px] bg-slate-950/90 px-3 py-1 rounded-xl text-amber-200">{sync.active?'درس الأرقام':'درس الأرقام · تجربة المالك بلا حفظ أو مكافآت للحساب'}</p><nav className="fixed top-[102px] md:top-[78px] inset-x-3 flex justify-center items-center gap-2 z-40"><button aria-label="المرحلة السابقة" disabled={rank===0} onClick={()=>navigate(-1)} className="w-8 h-8 rounded-full bg-slate-950/90 border border-amber-200 disabled:opacity-30">→</button><span className="text-xs rounded-xl bg-slate-950/90 px-3 py-1">{currentNum?.en} · {phase==='listen'?'استماع':phase==='write'?'كتابة':phase==='speak'?'كلام':'تحدي'}</span><button aria-label="المرحلة التالية" disabled={rank>=furthest} onClick={()=>navigate(1)} className="w-8 h-8 rounded-full bg-slate-950/90 border border-amber-200 disabled:opacity-30">←</button></nav>{phase!=='group-success'&&phase!=='all-done'&&<p id="identity-audio-status" role="status" className="fixed bottom-[90px] inset-x-3 z-40 text-xs text-center rounded-lg p-1 bg-slate-950/85">اسمع الرقم بالإنجليزية</p>}<ScreenBackground activeColor={currentNum?.color || '#FFB703'} />
      <LeoLion mood={leoMood} message={leoMessage} onTap={repeatGuide} speaking={guideSpeaking} />
      
      <ConfettiBurst trigger={confettiTrigger} x={confettiPos.x} y={confettiPos.y} colors={currentNum?.gradient || ['#FFF', '#000']} />
      <FlyingItems items={flyingItems} />

      {phase !== 'group-success' && phase !== 'all-done' && (
        <TopHUD stats={stats} level={stats.level} currentStep={numIdx} totalSteps={currentGroup?.numbers.length || 5} onHome={handleHomeClick} isMobile={isMobile} />
      )}

      <div className="absolute inset-x-0 top-[145px] md:top-[115px] bottom-[120px] px-4 z-10">
        <FitStage><AnimatePresence mode="wait">
          {phase === 'listen' && (
            <ListenPhase key={`listen-${numIdx}-${groupIdx}-${revision}`} groupTitle={currentGroup.title} numData={currentNum} allNumbers={ENGLISH_NUMBERS} onDone={guard(handleNextStep)} onLeoReact={handleLeoReact} onCombo={() => {}} onCorrect={guard(handleCorrect)} isMobile={isMobile} />
          )}
          {phase === 'write' && (
            <WritePhase key={`write-${numIdx}-${groupIdx}-${revision}`} groupTitle={currentGroup.title} numData={currentNum} onDone={guard(handleNextStep)} onLeoReact={handleLeoReact} onCombo={() => {}} onCorrect={guard(handleCorrect)} isMobile={isMobile} />
          )}
          {phase === 'speak' && (
            <OptionalSpeech key={`speak-${numIdx}-${groupIdx}-${revision}`} word={currentNum.en} color={currentNum.color} onNext={guard(handleNextStep)} speak={(t) => { void speakEnglishNumber(t); }} visual={<HeroNumberDisplay numData={currentNum} isMobile />}/>
          )}
          {phase === 'use' && (
            <UsePhase key={`use-${numIdx}-${groupIdx}-${revision}`} numData={currentNum} onDone={guard(handleNextStep)} onLeoReact={handleLeoReact} onCorrect={guard(handleCorrect)} />
          )}
          {phase === 'test' && (
            <LondonEyeTest key={`test-${groupIdx}-${revision}`} groupNumbers={currentGroup.numbers} onPass={guard(handlePassTest)} onLeoReact={handleLeoReact} onCombo={() => {}} onCorrect={guard(handleCorrect)} onSayNumber={(en) => speakNumberInGuide(en)} />
          )}
          {phase === 'group-success' && (
            <SuccessScreen key="success" groupTitle={currentGroup.titleAr} onNext={handleNextGroup} />
          )}
          {phase === 'all-done' && (
            <FinalScreen key="final" remaining={sync.active&&sync.stage!==null} onReturn={() => { saveLessonProgress(LESSON_ID, 3, true); handleHomeClick(); }} />
          )}
        </AnimatePresence></FitStage>
      </div>

      {phase !== 'group-success' && phase !== 'all-done' && (
        <BottomHUD stats={stats} treasureState={treasureState} onHint={() => {}} onMap={handleHomeClick} isMobile={isMobile} />
      )}
    </div>
  );
}

export default function Numbers({onExit,onCharacter,member=false}:{onExit:()=>void;onCharacter:()=>void;member?:boolean}) {
  const body=<NumbersInner onExit={onExit} onCharacter={onCharacter}/>;
  return member?<StageSyncProvider lessonId="numbers">{body}</StageSyncProvider>:body;
}
