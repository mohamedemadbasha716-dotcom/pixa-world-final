'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { lessonIdForRoute } from '@/lib/lessonRouteMap';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share, Plus, Download, Smartphone, Monitor } from 'lucide-react';

// His rules: once right after signup, once when someone closes the platform and comes
// back, and otherwise a reminder about every three hours while they are online, on
// whatever page they are on. A real install ends it for good.
const INSTALLED_KEY = 'pixa_a2hs_installed';
const LAST_KEY = 'pixa_a2hs_last_shown';
const SIGNUP_KEY = 'pixa_a2hs_signup';
const SESSION_KEY = 'pixa_a2hs_session';
const REMIND_MS = 3 * 60 * 60 * 1000;

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(display-mode: standalone)').matches) return true;
  if ((window.navigator as any).standalone === true) return true;
  return false;
}

function getPlatform(): 'ios' | 'android' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  if (isIOS) return 'ios';
  if (isAndroid) return 'android';
  return 'desktop';
}

export default function AddToHomeScreen() {
  const pathname = usePathname();
  // Never over a form, and never inside a lesson: a popup in the middle of a lesson
  // interrupts the child, which he asked me to stop. Everything else is fair game.
  const formPage = ['/login', '/signup', '/register', '/session-migrate'].includes(pathname);
  const lessonFlow = ['/language-adventure', '/english-adventure', '/english-entry', '/review', '/adults-world', '/g'].some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + '/'),
  ) || lessonIdForRoute(pathname) !== null;
  // Not over the pages that sell either: a parent deciding whether to pay should see the
  // offer, not an install prompt. The home page keeps its own "ثبّت التطبيق" button.
  const sellingPage = ['/', '/plans', '/pricing', '/checkout', '/books', '/coming-soon'].includes(pathname);
  // The unit 1 demo door is a lesson, not a page: nothing may cover it.
  // Every grade map door, and the selector that leads to them, is a map: nothing may
  // cover it on first load. The old check only knew the Grade 1 door, so the sheet sat
  // over Grade 2 and Grade 3 and stopped the pins being tapped at all.
  const demoDoor = pathname.includes('demo-') || pathname.startsWith('/english-grades');
  const noPopup = formPage || lessonFlow || sellingPage || demoDoor;
  const noPopupRef = useRef(noPopup);
  noPopupRef.current = noPopup;
  const [show, setShow] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android' | 'desktop'>('desktop');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [step, setStep] = useState<'main' | 'guide'>('main');

  useEffect(() => {
    const isInstalled = () => {
      if (isStandalone()) {
        try { localStorage.setItem(INSTALLED_KEY, '1'); } catch { /* storage blocked */ }
        return true;
      }
      try { return localStorage.getItem(INSTALLED_KEY) === '1'; } catch { return false; }
    };
    if (isInstalled()) { setShow(false); return; }

    // Without a service worker the browser never offers a real install, so «تنزيل» could
    // only ever fall back to manual instructions. This is what had been missing.
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => { /* installability is a bonus, never a blocker */ });
    }

    const onBeforeInstall = (e: Event) => { e.preventDefault(); setDeferredPrompt(e); };
    const onInstalled = () => {
      try { localStorage.setItem(INSTALLED_KEY, '1'); } catch { /* storage blocked */ }
      setDeferredPrompt(null);
      setShow(false);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    setPlatform(getPlatform());

    // Offering is what raises it; the three hour clock is stamped below, when it is
    // actually in front of someone, so a lesson it stayed out of never starts the clock.
    const offer = () => { if (!noPopupRef.current) setShow(true); };

    let fromSignup = false;
    try {
      fromSignup = localStorage.getItem(SIGNUP_KEY) === '1';
      if (fromSignup) localStorage.removeItem(SIGNUP_KEY);
    } catch { /* storage blocked */ }

    let freshSession = false;
    try {
      freshSession = sessionStorage.getItem(SESSION_KEY) !== '1';
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch { /* storage blocked */ }

    let due = true;
    try {
      const last = Number(localStorage.getItem(LAST_KEY) || 0);
      due = !last || Date.now() - last >= REMIND_MS;
    } catch { /* storage blocked */ }

    if (fromSignup || freshSession || due) offer();

    const timer = window.setInterval(() => {
      if (isInstalled()) { setShow(false); return; }
      let last = 0;
      try { last = Number(localStorage.getItem(LAST_KEY) || 0); } catch { /* storage blocked */ }
      if (!last || Date.now() - last >= REMIND_MS) offer();
    }, 60_000);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const markDone = () => {
    try { localStorage.setItem(INSTALLED_KEY, '1'); } catch { /* storage blocked */ }
    setShow(false);
  };

  useEffect(() => {
    if (!show || noPopup) return;
    try { localStorage.setItem(LAST_KEY, String(Date.now())); } catch { /* storage blocked */ }
  }, [show, noPopup]);

  // «لاحقاً» only closes it: the three hour clock already started when it was shown.
  const dismiss = () => setShow(false);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (outcome === 'accepted') {
        markDone();
        return;
      }
      setStep('guide');
      return;
    }
    setStep('guide');
  };

  return (
    <>
    {!show && pathname === "/" && <div style={{background:"#100d23",padding:"20px",textAlign:"center"}}><button onClick={()=>{setPlatform(getPlatform());setShow(true)}} style={{border:"1px solid #b796e566",borderRadius:16,padding:"12px 20px",color:"#fff",background:"#35205c"}}>تثبيت Pixa World على الجهاز</button></div>}
    <AnimatePresence>
      {show && !noPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
          onClick={dismiss}
        >
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(180deg, #1a1435 0%, #0f0a1f 100%)',
              border: '2px solid rgba(255,215,0,0.35)',
              fontFamily: "'Tajawal', sans-serif",
            }}
            dir="rtl"
          >
            {/* Header */}
            <div
              className="relative p-5 text-center"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(114,9,183,0.2))',
              }}
            >
              <button
                onClick={dismiss}
                aria-label="إغلاق تعليمات التثبيت"
                className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70"
              >
                <X size={16} />
              </button>

              {/* 🆕 أيقونة المنصة الجديدة المظبوطة */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mx-auto mb-3 w-20 h-20 rounded-2xl overflow-hidden border-2 border-yellow-400/50 shadow-lg"
                style={{ boxShadow: '0 0 20px rgba(255,215,0,0.4)' }}
              >
                <img
                  src="/icons/icon-192.png"
                  alt="Pixa World"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <h2 className="text-xl font-black text-white mb-1">
                ثبّت بيكسا وورلد على جهازك!
              </h2>
              <p className="text-sm text-white/70 font-bold leading-relaxed">
                هتفتحها بضغطة واحدة زي أي تطبيق 🚀
              </p>
            </div>

            <div className="p-5 space-y-4">
              {step === 'main' ? (
                <>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: '⚡', t: 'فتح فوري' },
                      { icon: '📶', t: 'بدون لينك' },
                      { icon: '🏠', t: 'من الشاشة' },
                    ].map((f) => (
                      <div
                        key={f.t}
                        className="rounded-xl p-3 text-center"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}
                      >
                        <div className="text-2xl mb-1">{f.icon}</div>
                        <div className="text-[11px] font-black text-white/80">
                          {f.t}
                        </div>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleInstallClick}
                    className="w-full py-4 rounded-2xl font-black text-base text-white flex items-center justify-center gap-2 shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #FFD700, #FF8C00)',
                      borderBottom: '4px solid #B8860B',
                      boxShadow: '0 8px 30px rgba(255,215,0,0.35)',
                    }}
                  >
                    <Download size={20} />
                    تنزيل التطبيق
                  </motion.button>

                  <button
                    onClick={dismiss}
                    className="w-full py-2.5 rounded-xl font-bold text-sm text-white/50 hover:text-white/80 transition-colors"
                  >
                    لاحقاً
                  </button>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 justify-center mb-1">
                    {platform === 'ios' ? (
                      <Smartphone size={18} className="text-blue-300" />
                    ) : platform === 'android' ? (
                      <Smartphone size={18} className="text-green-300" />
                    ) : (
                      <Monitor size={18} className="text-purple-300" />
                    )}
                    <span className="font-black text-white text-sm">
                      {platform === 'ios'
                        ? 'آيفون / آيباد'
                        : platform === 'android'
                        ? 'أندرويد'
                        : 'كمبيوتر'}
                    </span>
                  </div>

                  {platform === 'ios' && (
                    <div className="space-y-3">
                      {[
                        {
                          n: '1',
                          text: 'اضغط زر المشاركة',
                          icon: <Share size={16} className="text-blue-400" />,
                          hint: 'في أسفل أو أعلى المتصفح ⬆',
                        },
                        {
                          n: '2',
                          text: 'اختر "إضافة إلى الشاشة الرئيسية"',
                          icon: <Plus size={16} className="text-green-400" />,
                          hint: 'Add to Home Screen',
                        },
                        {
                          n: '3',
                          text: 'اضغط "إضافة"',
                          icon: <Download size={16} className="text-yellow-400" />,
                          hint: 'هتظهر أيقونة بيكسا وورلد 🏠',
                        },
                      ].map((s) => (
                        <div
                          key={s.n}
                          className="flex items-start gap-3 p-3 rounded-xl"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-black text-xs text-black flex-shrink-0">
                            {s.n}
                          </div>
                          <div className="flex-1 text-right">
                            <div className="flex items-center gap-1.5 justify-end font-black text-white text-sm">
                              {s.icon} {s.text}
                            </div>
                            <div className="text-[11px] text-white/50 font-bold mt-0.5">
                              {s.hint}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {platform === 'android' && (
                    <div className="space-y-3">
                      {[
                        {
                          n: '1',
                          text: 'اضغط قائمة ⋮ أعلى المتصفح',
                          hint: 'التلت نقط في كروم',
                        },
                        {
                          n: '2',
                          text: 'اختر "إضافة إلى الشاشة الرئيسية"',
                          hint: 'Add to Home screen / Install app',
                        },
                        {
                          n: '3',
                          text: 'اضغط "تثبيت" أو "إضافة"',
                          hint: 'هتظهر أيقونة بيكسا وورلد 🏠',
                        },
                      ].map((s) => (
                        <div
                          key={s.n}
                          className="flex items-start gap-3 p-3 rounded-xl"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center font-black text-xs text-black flex-shrink-0">
                            {s.n}
                          </div>
                          <div className="flex-1 text-right">
                            <div className="font-black text-white text-sm">
                              {s.text}
                            </div>
                            <div className="text-[11px] text-white/50 font-bold mt-0.5">
                              {s.hint}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {platform === 'desktop' && (
                    <div className="space-y-3">
                      {[
                        {
                          n: '1',
                          text: 'في كروم: أيقونة التثبيت ⊕ في شريط العنوان',
                          hint: 'يمين شريط اللينك',
                        },
                        {
                          n: '2',
                          text: 'أو من القائمة ⋮ ← "تثبيت بيكسا وورلد..."',
                          hint: 'Install Pixa World',
                        },
                        {
                          n: '3',
                          text: 'هتفتح كنافذة مستقلة زي البرنامج',
                          hint: 'من سطح المكتب أو قائمة ابدأ',
                        },
                      ].map((s) => (
                        <div
                          key={s.n}
                          className="flex items-start gap-3 p-3 rounded-xl"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-violet-600 flex items-center justify-center font-black text-xs text-white flex-shrink-0">
                            {s.n}
                          </div>
                          <div className="flex-1 text-right">
                            <div className="font-black text-white text-sm">
                              {s.text}
                            </div>
                            <div className="text-[11px] text-white/50 font-bold mt-0.5">
                              {s.hint}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={markDone}
                    className="w-full py-3.5 rounded-2xl font-black text-sm text-white"
                    style={{
                      background: 'linear-gradient(135deg, #58CC02, #3A8A01)',
                    }}
                  >
                    تمام، ثبّتته! ✅
                  </motion.button>

                  <button
                    onClick={() => setStep('main')}
                    className="w-full py-2 font-bold text-xs text-white/50 hover:text-white/80"
                  >
                    ← رجوع
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}