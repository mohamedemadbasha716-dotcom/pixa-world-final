'use client';
import {useEffect, useState} from 'react';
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
const PINS: [number, number][] = [
  [14, 86], [33, 74], [52, 82], [70, 66], [84, 52], [66, 44],
  [46, 50], [27, 42], [16, 30], [34, 24], [55, 30], [76, 22],
];

export default function Unit1Demo() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    fetch(FRAME.replace('/play', '/unlock'), {cache: 'no-store'}).finally(() => setReady(true));
  }, []);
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
        .u-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:inherit;font:inherit}
        .u-num{width:34px;height:34px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:15px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.5)}
        .u-plate{background:#0b1220;border:1px solid rgba(253,230,138,.55);border-radius:12px;padding:3px 8px;font-size:10px;font-weight:800;max-width:112px;text-align:center;color:#f8fafc;box-shadow:0 6px 16px rgba(0,0,0,.55)}
        .u-lock{opacity:.55}
      `}</style>
      <img src="/api/english-adventure/identity-art/map.webp" alt="" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(2,6,23,.3)'}}/>
      <div style={{position: 'absolute', top: 10, right: 10, left: 10, zIndex: 20, borderRadius: 12, background: 'rgba(2,6,23,.85)', border: '1px solid rgba(253,230,138,.5)', padding: '6px 10px', textAlign: 'center', fontSize: 12, fontWeight: 900, color: '#fde68a'}}>
        الخريطة 1 · الصف الأول · 12 وحدة
      </div>
      <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}>
        <div style={{position: 'relative', width: 'min(calc(100vw - 28px), calc(100dvh * 0.75))', aspectRatio: '0.75'}}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} aria-hidden>
            <polyline points={PINS.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="rgba(245,158,11,.95)" strokeWidth="0.9" strokeDasharray="2.4 1.6" vectorEffect="non-scaling-stroke"/>
          </svg>
          {UNITS.map((name, i) => (
            <button key={i} className={'u-pin' + (i === 0 ? '' : ' u-lock')} style={{['--x' as string]: PINS[i][0] + '%', ['--y' as string]: PINS[i][1] + '%'} as React.CSSProperties} onClick={() => { if (i === 0 && ready) setOpen(true); }} aria-disabled={i !== 0}>
              <span className="u-num">{i + 1}</span>
              <span className="u-plate">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
