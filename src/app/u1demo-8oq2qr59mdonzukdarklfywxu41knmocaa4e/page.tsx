'use client';
import {useEffect, useRef, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';
import {supabase} from '@/lib/supabase';
import {useRouter} from 'next/navigation';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * The first lesson of unit 1, inside the map rather than standing alone: the
 * child sees the year laid out, opens unit 1, and the lesson is taught there.
 * No account, no token, no link back into the app.
 */
const LESSON_IDS = [
  'g1u1l1', 'g1u2l1', 'g1u3l1', 'g1u4l1', 'g1u5l1', 'g1u6l1',
  'g1u7l1', 'g1u8l1', 'g1u9l1', 'g1u10l1', 'g1u11l1', 'g1u12l1',
];
// Units that already have a lesson page. A pin whose unit is not built stays locked.
const BUILT = new Set(['g1u1l1', 'g1u2l1', 'g1u3l1', 'g1u4l1', 'g1u5l1', 'g1u6l1', 'g1u7l1', 'g1u8l1', 'g1u9l1', 'g1u10l1', 'g1u11l1', 'g1u12l1']);
const LESSON_READY = true;
const FRAME = '/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play';

const UNITS = [
  'Welcome to My School', 'The Garden of Colors and Shapes', 'I Love My Family',
  'My Body and My Senses', 'On the Farm', 'Animals Around Me', 'My Week',
  'Feelings', 'Seasons', 'My House', 'Neighborhood', 'Story: Two Friends and One Apple',
];
// Where each unit sits on the illustrated map, as fractions of the picture:
// school, garden, family home, senses playground, farm, animal meadow,
// seven-stall market, four-faced hill, my house, seasons wood, shops, library.
const PINS: [number, number][] = [
  [9.2, 70], [33, 66], [58, 72], [74, 75], [81, 24], [88, 55],
  [59, 37], [54, 19], [38, 28], [9.2, 28], [26, 43], [10.4, 44],
];
// The portrait picture is a different composition, so the phone carries its own
// fractions for the same twelve units.
const PINS_TALL: [number, number][] = [
  [18, 73], [47, 84], [60, 74], [78, 77], [83, 55], [84, 26],
  [65, 38], [68, 16], [46, 30], [26, 35], [17, 41], [15, 18],
];

export default function Unit1Demo() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const router = useRouter();
  // A pin leads to a lesson only through the real lesson endpoint, and that endpoint
  // answers a signed-in child. Signed out, the pin sends them to sign in and back to
  // the very lesson they tapped; nothing here plays without an account.
  useEffect(() => {
    let live = true;
    void (async () => {
      try {
        const {data} = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (!live || !token) return;
        setSignedIn(true);
        await fetch('/api/english-adventure/bootstrap', {method: 'POST', headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'}, body: '{}', cache: 'no-store'});
      } catch { /* no session: the pins send the child to sign in */ }
    })();
    return () => { live = false };
  }, []);
  // Coming back from sign-in lands on the pin that was tapped, not on the map.
  useEffect(() => {
    if (!signedIn) return;
    let wanted = '';
    try { wanted = new URLSearchParams(location.search).get('lesson') || ''; } catch { return; }
    if (wanted && BUILT.has(wanted)) setOpen(wanted);
  }, [signedIn]);
  // The production host is the only one that refuses the door; everywhere else the
  // server-side guard decides, and it answers 404 unless this is a preview build.
  const previewDoor = () => { try { return location.hostname !== 'pixa-world.vercel.app'; } catch { return false; } };
  const tap = (id: string) => {
    if (!LESSON_READY || !BUILT.has(id)) return;
    // A preview build is for review: the demo door plays without an account there, and
    // nowhere else. Production always sends the child to sign in.
    if (signedIn || previewDoor()) { setOpen(id); return; }
    router.push('/login?next=' + encodeURIComponent('/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e?lesson=' + id));
  };
  useEffect(() => {
    // This used to fetch the door's /unlock on load, which handed every visitor the QA
    // cookie and switched the lesson into the harness: a fake recogniser that answers
    // with the card's own word, so a recording card passed with no microphone and no
    // speech. Nothing here may turn that on. A child now plays through their own
    // session, and QA turns the harness on deliberately, per browser.
    setReady(true);
  }, []);
  // The phone has its own portrait picture, so the map does not pan: nothing to drag,
  // no chevron, no landmark off the screen.
  if (open) {
    return (
      <PracticeLesson
        map={1}
        lesson={{id: open, name: UNITS[LESSON_IDS.indexOf(open)] ?? ''}}
        member={signedIn}
        frameBase={signedIn ? '/api/english-adventure/play' : FRAME}
        onExit={() => setOpen(null)}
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
        .um-art--tall{display:none}
        .u-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:inherit;font:inherit;padding:0;cursor:pointer}
        .u-num{width:34px;height:34px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:15px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.5)}
        .u-plate{background:#0b1220;border:1px solid rgba(253,230,138,.55);border-radius:12px;padding:3px 8px;font-size:10px;font-weight:800;max-width:112px;text-align:center;color:#f8fafc;box-shadow:0 6px 16px rgba(0,0,0,.55)}
        .u-lock{opacity:.55;cursor:default}
        .u-lock .u-num{background:linear-gradient(#475569,#1e293b);color:#e2e8f0;border-color:#94a3b8}
        .u-hint{display:none}
        /* The number always sits on its landmark. On a phone the plate of a pin
           near an edge is nudged inwards, so a long unit name is not cut off. */
        .u-pin--edge .u-plate{transform:translateX(48px)}
        .u-pin--edge-r .u-plate{transform:translateX(-14px)}
        @media(max-width:700px){
          .um-scroll{position:absolute;inset:0;width:auto;aspect-ratio:auto;height:100%;max-height:none;overflow:hidden;display:flex;justify-content:center;direction:ltr}
          .um-track{position:relative;inset:auto;height:100%;width:max-content}
          .um-art--wide{display:none}
          .um-art--tall{display:block;position:relative;inset:auto;width:auto;height:100%;max-width:none;object-fit:fill}
          .u-pin{left:var(--mx);top:var(--my)}
          .u-num{width:44px;height:44px;font-size:19px}
          .u-plate{font-size:12px;max-width:130px}
          .u-hint{display:grid;place-items:center;position:absolute;top:0;bottom:0;right:0;width:54px;background:linear-gradient(90deg,#02061700,#020617e0);color:#fde68a;pointer-events:none;animation:umHint 1.9s ease-in-out infinite}
        }
        @keyframes umHint{0%,100%{opacity:.45;transform:translateX(4px)}50%{opacity:1;transform:translateX(-4px)}}
        @media(prefers-reduced-motion:reduce){.u-hint{animation:none}}
      `}</style>
      <div className="um-wrap">
        <div className="um-scroll">
          <div className="um-track">
            <img className="um-art um-art--wide" src="/api/english-adventure/assets/unit-map.webp" alt="خريطة الوحدات: مدرسة وجنينة وبيت العيلة وملعب الحواس ومزرعة ومرعى وسبع دكاكين وهضبة بأربع وجوه وبيت الطفل وغابة الفصول وشارع دكاكين ومكتبة"/>
            <img className="um-art um-art--tall" src="/api/english-adventure/assets/unit-map-portrait.webp" alt="خريطة الوحدات على الموبايل: نفس الاثناشر محطة"/>
            {UNITS.map((name, i) => (
              <button key={i} className={'u-pin' + (BUILT.has(LESSON_IDS[i]) ? '' : ' u-lock') + (PINS_TALL[i][0] <= 18 ? ' u-pin--edge' : PINS_TALL[i][0] >= 80 ? ' u-pin--edge-r' : '')} style={{['--x' as string]: PINS[i][0] + '%', ['--y' as string]: PINS[i][1] + '%', ['--mx' as string]: PINS_TALL[i][0] + '%', ['--my' as string]: PINS_TALL[i][1] + '%'} as React.CSSProperties} onClick={() => { if (ready && BUILT.has(LESSON_IDS[i])) setOpen(LESSON_IDS[i]); }} aria-disabled={!BUILT.has(LESSON_IDS[i])} aria-label={'الوحدة ' + (i + 1) + (BUILT.has(LESSON_IDS[i]) ? '، مفتوحة' : '، مقفولة')}>
                <span className="u-num">{i + 1}</span>
                <span className="u-plate" lang="en" dir="ltr">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 10, right: 10, left: 10, zIndex: 20, borderRadius: 12, background: 'rgba(2,6,23,.85)', border: '1px solid rgba(253,230,138,.5)', padding: '6px 10px', textAlign: 'center', fontSize: 12, fontWeight: 900, color: '#fde68a'}}>
        الخريطة 1 · الصف الأول · 12 وحدة
      </div>
    </main>
  );
}
