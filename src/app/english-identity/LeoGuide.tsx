'use client';

import LeoWave from './LeoWave';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type LeoMood = 'idle' | 'happy' | 'sad' | 'celebrate';

export interface LeoMessage {
  en: string;
  ar: string;
}

interface LeoLionProps {
  mood: LeoMood;
  message: LeoMessage | null;
  /** Tap the character to hear the current guide line again. */
  onTap?: () => void;
  /** Shows the character as speaking while a guide line plays. */
  speaking?: boolean;
  idleGlowColor?: string;
  mobilePosition?: {
    top?: number;
    right?: number;
    topWithKeyboard?: number;
  };
}

export default function LeoLion({
  mood,
  message,
  onTap,
  speaking = false,
  idleGlowColor = '#FFB703',
  mobilePosition,
}: LeoLionProps) {
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'laptop' | 'desktop'>('desktop');
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  const isMobile = screenSize === 'mobile';

  // 📱 كشف حجم الشاشة
  useEffect(() => {
    const checkSize = () => {
      if (typeof window === 'undefined') return;
      const w = window.innerWidth;
      if (w < 640) setScreenSize('mobile');
      else if (w < 1024) setScreenSize('tablet');
      else if (w < 1440) setScreenSize('laptop');
      else setScreenSize('desktop');
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  // ⌨️ كشف فتح الكيبورد على الموبايل
  useEffect(() => {
    if (!isMobile || typeof window === 'undefined') return;

    const initialHeight = window.innerHeight;

    const handleResize = () => {
      const currentHeight = window.innerHeight;
      const heightDiff = initialHeight - currentHeight;
      setKeyboardOpen(heightDiff > 150);
    };

    window.addEventListener('resize', handleResize);

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
      }
    };
  }, [isMobile]);

  // 🎯 حجم الأسد ليو
  const lionSize =
    screenSize === 'mobile' ? (keyboardOpen ? 34 : 46) :
    screenSize === 'tablet' ? 60 :
    screenSize === 'laptop' ? 76 :
    90;

  // 🎯 التموضع والمحاذاة
  const mobileTop = mobilePosition?.top ?? 90;
  const mobileRight = mobilePosition?.right ?? 9;
  const mobileTopWithKeyboard = mobilePosition?.topWithKeyboard ?? 60;

  const positionStyle =
    screenSize === 'mobile' ? {
      top: keyboardOpen ? mobileTopWithKeyboard : mobileTop,
      right: mobileRight,
    } :
    screenSize === 'tablet' ? {
      top: '35%',
      right: 15,
    } :
    {
      top: '30%',
      right: 25,
    };

  return (
    <div
      className="fixed pointer-events-none transition-all duration-300"
      style={{ zIndex: 50, ...positionStyle }}
    >
      {/* 🦁 ليو + الفقاعة فوقه */}
      <div className="relative">

        {/* 💬 بلون الرسالة التشجيعية */}
        <AnimatePresence>
          {message && !keyboardOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3, y: 10 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.5,
                y: 5,
                transition: { duration: 0.15 }
              }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 20,
              }}
              className="absolute right-0 md:left-1/2 md:right-auto md:-translate-x-1/2 pointer-events-none"
              style={{
                bottom: '100%',
                marginBottom: '6px',
                whiteSpace: 'normal',
                maxWidth: 'min(228px, 56vw)',
                textAlign: 'center',
              }}
            >
              <div
                className="relative px-3 py-1.5 rounded-2xl shadow-xl border backdrop-blur-md"
                style={{
                  background:
                    mood === 'celebrate'
                      ? 'linear-gradient(135deg, rgba(255,215,0,0.98), rgba(255,140,0,0.98))'
                      : mood === 'happy'
                      ? 'linear-gradient(135deg, rgba(88,204,2,0.98), rgba(76,201,240,0.98))'
                      : 'linear-gradient(135deg, rgba(255,107,107,0.98), rgba(247,37,133,0.98))',
                  borderColor: 'rgba(255,255,255,0.5)',
                  boxShadow:
                    mood === 'celebrate'
                      ? '0 6px 20px rgba(255,215,0,0.5)'
                      : mood === 'happy'
                      ? '0 6px 20px rgba(88,204,2,0.4)'
                      : '0 6px 20px rgba(255,107,107,0.4)',
                }}
              >
                {message.en === message.ar ? (
                  /* سطر الدليل: عربي واحد، من غير تكرار */
                  <div
                    className="text-[11px] font-bold text-white text-right leading-snug"
                    style={{ textShadow: '0 1px 2px rgba(0,0,0,0.35)' }}
                    dir="rtl"
                  >
                    {message.ar}
                  </div>
                ) : (
                  <>
                    <div
                      className="text-xs font-black text-white text-center leading-tight"
                      style={{ textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}
                      dir="ltr"
                    >
                      {message.en}
                    </div>
                    <div
                      className="text-[9px] font-bold text-white/95 text-center leading-tight mt-0.5"
                      style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
                    >
                      {message.ar}
                    </div>
                  </>
                )}

                {/* السهم الموجه للأسد */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 w-0 h-0"
                  style={{
                    bottom: '-6px',
                    borderLeft: '6px solid transparent',
                    borderRight: '6px solid transparent',
                    borderTop: `6px solid ${
                      mood === 'celebrate'
                        ? 'rgba(255,140,0,0.98)'
                        : mood === 'happy'
                        ? 'rgba(76,201,240,0.98)'
                        : 'rgba(247,37,133,0.98)'
                    }`,
                    filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.2))',
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🦁 شخصية ليو الأسد */}
        <motion.div
          animate={
            mood === 'celebrate'
              ? { y: [-12, 0, -12], rotate: [-15, 15, -15], scale: [1, 1.15, 1] }
              : mood === 'happy'
              ? { y: [-8, 0, -8], rotate: [-8, 8, -8] }
              : mood === 'sad'
              ? { y: [0, -3, 0], rotate: [-3, 3, -3] }
              : { y: [-4, 4, -4] }
          }
          transition={{
            duration: mood === 'celebrate' ? 0.5 : mood === 'happy' ? 0.8 : 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          {/* موجات صوت خارجى من ليو بدل الدايره اللي كانت حواليه */}
          <LeoWave size={lionSize} active={!!speaking} />

          {/* توهج ضوئي خلف الأسد */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                mood === 'celebrate'
                  ? 'radial-gradient(circle, #FFD70066, transparent 70%)'
                  : mood === 'happy'
                  ? 'radial-gradient(circle, #58CC0266, transparent 70%)'
                  : mood === 'sad'
                  ? 'radial-gradient(circle, #FF6B6B44, transparent 70%)'
                  : `radial-gradient(circle, ${idleGlowColor}44, transparent 70%)`,
              filter: 'blur(15px)',
              transform: 'scale(1.5)',
            }}
            animate={{ scale: [1.4, 1.7, 1.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          <img
            src="/api/english-adventure/identity-art/leo.webp"
            onClick={onTap}
            role={onTap ? 'button' : undefined}
            tabIndex={onTap ? 0 : undefined}
            aria-label={onTap ? 'اسمع الشرح تاني' : undefined}
            onKeyDown={onTap ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(); } } : undefined}
            alt="Leo The Lion"
            style={{
              width: `${lionSize * 1.6}px`,
              height: `${lionSize * 2.4}px`,
              objectFit: 'contain',
              position: 'relative',
              zIndex: 1,
              filter:
                mood === 'celebrate'
                  ? 'drop-shadow(0 8px 20px rgba(255,215,0,0.8))'
                  : mood === 'happy'
                  ? 'drop-shadow(0 6px 16px rgba(88,204,2,0.7))'
                  : mood === 'sad'
                  ? 'drop-shadow(0 4px 12px rgba(255,107,107,0.5)) saturate(0.6)'
                  : `drop-shadow(0 6px 14px ${idleGlowColor}80)`,
              transition: 'all 0.3s ease',
              cursor: onTap ? 'pointer' : undefined,
            }}
            draggable={false}
          />
        </motion.div>
      </div>
    </div>
  );
}
