'use client';
import {useEffect, useRef, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * The first lesson of unit 1, inside the map rather than standing alone: the
 * child sees the year laid out, opens unit 1, and the lesson is taught there.
 * No account, no token, no link back into the app.
 */
const DEMO_LESSON = {id: 'u1l1', name: 'الوحدة ١: أهلًا بمدرستي'};
const FRAME = '/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play';

const UNITS = [
  'Welcome to My School', 'The Garden of Colors and Shapes', 'I Love My Family',
  'My Body and My Senses', 'On the Farm', 'Animals Around Me', 'My Week',
  'Feelings', 'Seasons', 'My House', 'Neighborhood', 'Story',
];
// Where each unit sits on the illustrated map, as fractions of the picture:
// school, garden, family home, senses playground, farm, animal meadow,
// seven-stall market, four-faced hill, my house, seasons wood, shops, library.
const PINS: [number, number][] = [
  [9.2, 70], [33, 66], [58, 72], [74, 75], [81, 24], [88, 55],
  [59, 37], [54, 19], [38, 28], [9.2, 28], [26, 43], [10.4, 44],
];

export default function Unit1Demo() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    fetch(FRAME.replace('/play', '/unlock'), {cache: 'no-store'}).finally(() => setReady(true));
  }, []);
  // On a phone the map is taller than the screen is wide: it is drawn at full
  // height and the child travels along the road. It starts on the school, and a
  // chevron says the map moves until the first drag.
  useEffect(() => {
    if (open) return;
    const scroller = scrollRef.current;
    if (!scroller) return;
    const start = () => {
      if (!scroller.scrollWidth || scroller.scrollWidth - scroller.clientWidth < 40) {
        hintRef.current?.remove();
        return;
      }
      scroller.scrollLeft = 0;
      let seen = false;
      try { seen = localStorage.getItem('pixa-unit-pan') === '1'; } catch {}
      const done = () => {
        hintRef.current?.remove();
        try { localStorage.setItem('pixa-unit-pan', '1'); } catch {}
        scroller.removeEventListener('scroll', done);
      };
      scroller.addEventListener('scroll', done, {passive: true});
      if (seen) hintRef.current?.remove();
    };
    const image = scroller.querySelector('img');
    if (image && !image.complete) image.addEventListener('load', start, {once: true});
    else start();
  }, [open]);
  if (open) {
    return (
      <PracticeLesson
        map={1}
        lesson={DEMO_LESSON}
        member={false}
        frameBase={FRAME}
        onExit={() => setOpen(false)}
        onCharacter={() => {}}
      />
    );
  }
  return (
    <main dir="rtl" style={{position: 'fixed', inset: 0, overflow: 'hidden', background: '#020617', color: '#fff'}}>
      <style>{`
        .um-wrap{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:#162f49}
        .um-scroll{position:relative;width:100%;aspect-ratio:1344/756;max-height:100%;overflow:hidden}
        .um-track{position:absolute;inset:0}
        .um-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
        .u-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:inherit;font:inherit;padding:0;cursor:pointer}
        .u-num{width:34px;height:34px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:15px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.5)}
        .u-plate{background:#0b1220;border:1px solid rgba(253,230,138,.55);border-radius:12px;padding:3px 8px;font-size:10px;font-weight:800;max-width:112px;text-align:center;color:#f8fafc;box-shadow:0 6px 16px rgba(0,0,0,.55)}
        .u-lock{opacity:.55;cursor:default}
        .u-lock .u-num{background:linear-gradient(#475569,#1e293b);color:#e2e8f0;border-color:#94a3b8}
        .u-hint{display:none}
        @media(max-width:700px){
          .um-scroll{position:absolute;inset:0;width:auto;aspect-ratio:auto;height:100%;max-height:none;overflow-x:auto;overflow-y:hidden;direction:ltr;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none}
          .um-scroll::-webkit-scrollbar{display:none}
          .um-track{position:relative;inset:auto;height:100%;width:max-content}
          .um-art{position:relative;inset:auto;width:auto;height:100%;max-width:none;object-fit:fill}
          .u-num{width:44px;height:44px;font-size:19px}
          .u-plate{font-size:12px;max-width:130px}
          .u-hint{display:grid;place-items:center;position:absolute;top:0;bottom:0;right:0;width:54px;background:linear-gradient(90deg,#02061700,#020617e0);color:#fde68a;pointer-events:none;animation:umHint 1.9s ease-in-out infinite}
        }
        @keyframes umHint{0%,100%{opacity:.45;transform:translateX(4px)}50%{opacity:1;transform:translateX(-4px)}}
        @media(prefers-reduced-motion:reduce){.u-hint{animation:none}}
      `}</style>
      <div className="um-wrap">
        <div className="um-scroll" ref={scrollRef}>
          <div className="um-track">
            <img className="um-art" src="/api/english-adventure/assets/unit-map.webp" alt="خريطة الوحدات: مدرسة وجنينة وبيت العيلة وملعب الحواس ومزرعة ومرعى وسبع دكاكين وهضبة بأربع وجوه وبيت الطفل وغابة الفصول وشارع دكاكين ومكتبة"/>
            {UNITS.map((name, i) => (
              <button key={i} className={'u-pin' + (i === 0 ? '' : ' u-lock')} style={{['--x' as string]: PINS[i][0] + '%', ['--y' as string]: PINS[i][1] + '%'} as React.CSSProperties} onClick={() => { if (i === 0 && ready) setOpen(true); }} aria-disabled={i !== 0} aria-label={'الوحدة ' + (i + 1) + (i === 0 ? '، مفتوحة' : '، مقفولة')}>
                <span className="u-num">{i + 1}</span>
                <span className="u-plate" lang="en" dir="ltr">{name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="u-hint" ref={hintRef} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
      <div style={{position: 'absolute', top: 10, right: 10, left: 10, zIndex: 20, borderRadius: 12, background: 'rgba(2,6,23,.85)', border: '1px solid rgba(253,230,138,.5)', padding: '6px 10px', textAlign: 'center', fontSize: 12, fontWeight: 900, color: '#fde68a'}}>
        الخريطة 1 · الصف الأول · 12 وحدة
      </div>
    </main>
  );
}
