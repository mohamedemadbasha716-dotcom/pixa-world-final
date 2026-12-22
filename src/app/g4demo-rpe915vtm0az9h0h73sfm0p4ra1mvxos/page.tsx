'use client';
import {useEffect, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';
import {supabase} from '@/lib/supabase';
import {useRouter} from 'next/navigation';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Grade 4's map: the year laid out on one illustrated landscape, one pin per unit
 * of the ministry's own Grade 4 English book, in the book's own order and with the
 * book's own names. No account, no token, no link back into the app.
 *
 * Unit 1 opens into its lesson: the book's own unit, taught by Leo.
 */
const LESSON_READY = true;
// One lesson id per unit of the book's Grade 4 year, in the book's order.
const LESSON_IDS = [
  'g4u1l1', 'g4u2l1', 'g4u3l1', 'g4u4l1', 'g4u5l1', 'g4u6l1',
  'g4u7l1', 'g4u8l1', 'g4u9l1', 'g4u10l1', 'g4u11l1', 'g4u12l1',
];
// The units that already have a lesson page. A pin whose unit is not built stays
// visibly locked rather than opening something that does not exist.
const BUILT = new Set<string>(['g4u1l1','g4u2l1','g4u3l1','g4u4l1','g4u5l1','g4u6l1','g4u7l1','g4u8l1','g4u9l1','g4u10l1','g4u11l1']);
const FRAME = '/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play';

// The ministry's Grade 4 English student book, term 1 then term 2, in its order.
const UNITS = [
  "The Five Senses",
  "My Community",
  "Animals In Our World",
  "Egypt - My Homeland",
  "A Day At Work",
  "The Hundred Dresses",
  "This Is Where I Live",
  "Our World, Our Responsibility",
  "What's in the Package?",
  "Let's Celebrate",
  "Exploring Wonders in Egypt",
  "Story Time - The Lost Kite",
];
// Where each unit sits on the illustrated map, as fractions of the picture:
// school, shapes garden, playground, neighbourhood houses, gate house,
// cutaway doll-house, park bench and bin, shops row, sports field,
// road with bus and car, pyramids with the camel, family picnic.
const PINS: [number, number][] = [
  [11, 80],
  [26, 60],
  [47, 72],
  [35, 26],
  [53, 55],
  [68, 57],
  [60, 33],
  [84, 47],
  [90, 31],
  [70, 18],
  [52, 12],
  [90, 9],
];
// The portrait picture is a different composition, so the phone carries its own
// fractions for the same twelve units.
const PINS_TALL: [number, number][] = [
  [25, 88],
  [25, 58],
  [50, 80],
  [27, 16],
  [47, 57],
  [68, 58],
  [50, 40],
  [78, 47],
  [85, 30],
  [63, 19],
  [50, 15],
  [85, 8],
];
// Where each plate sits relative to its number on the phone, in px. The picture is
// crowded at the top and in the middle: a plate that is merely centred on its own
// number there lands on the next landmark's plate. Each pair is pulled apart and a
// few plates are lifted above their number, so every landmark stays visible under
// its own plate.
const PLATE_SHIFT: [number, number][] = [
  [0, 0],
  [-60, 0],
  [0, 0],
  [-36, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [0, 0],
  [30, 4],
  [-26, 0],
  [0, 0],
];

export default function Grade4Demo() {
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
    router.push('/login?next=' + encodeURIComponent('/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos?lesson=' + id));
  };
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
        .um-scroll{position:relative;width:100%;aspect-ratio:1672/941;max-height:100%;overflow:hidden}
        .um-track{position:absolute;inset:0}
        .um-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
        .um-art--tall{display:none}
        .u-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:inherit;font:inherit;padding:0;cursor:pointer}
        .u-num{width:34px;height:34px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:15px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.5)}
        .u-plate{background:rgba(11,18,32,.72);border:1px solid rgba(253,230,138,.5);border-radius:12px;padding:3px 8px;font-size:10px;font-weight:800;max-width:104px;line-height:1.3;text-align:center;color:#f8fafc;box-shadow:0 6px 16px rgba(0,0,0,.45)}
        .u-lock{opacity:.55;cursor:default}
        .u-lock .u-num{background:linear-gradient(#475569,#1e293b);color:#e2e8f0;border-color:#94a3b8}
        .u-hint{display:none}
        /* The number always sits on its landmark. On a phone the plate of a pin
           near an edge is nudged inwards, so a long unit name is not cut off. */
        .u-pin--edge .u-plate{transform:translate(48px,var(--py,0px))}
        .u-pin--edge-r .u-plate{transform:translate(-14px,var(--py,0px))}
        @media(max-width:700px){.u-plate{transform:translate(var(--px,0px),var(--py,0px))}}
        /* --px is a delta from the pin's own edge rule, so a plate near an edge can be
           pulled further in than the edge rule alone. */
        @media(max-width:700px){.u-pin--edge .u-plate{transform:translate(calc(48px + var(--px,0px)),var(--py,0px))}}
        @media(max-width:700px){.u-pin--edge-r .u-plate{transform:translate(calc(-14px + var(--px,0px)),var(--py,0px))}}
        @media(max-width:700px){
          .um-scroll{position:absolute;inset:0;width:auto;aspect-ratio:auto;height:100%;max-height:none;overflow:hidden;display:flex;justify-content:center;direction:ltr}
          .um-track{position:relative;inset:auto;height:calc(100% - 50px);margin-top:50px;width:max-content}
          .um-art--wide{display:none}
          .um-art--tall{display:block;position:relative;inset:auto;width:auto;height:100%;max-width:none;object-fit:fill}
          .u-pin{left:var(--mx);top:var(--my)}
          .u-num{width:44px;height:44px;font-size:19px}
          .u-plate{font-size:10.5px;max-width:96px;line-height:1.3;padding:2px 6px;background:rgba(11,18,32,.7)}
          .u-hint{display:grid;place-items:center;position:absolute;top:0;bottom:0;right:0;width:54px;background:linear-gradient(90deg,#02061700,#020617e0);color:#fde68a;pointer-events:none;animation:umHint 1.9s ease-in-out infinite}
        }
        @keyframes umHint{0%,100%{opacity:.45;transform:translateX(4px)}50%{opacity:1;transform:translateX(-4px)}}
        @media(prefers-reduced-motion:reduce){.u-hint{animation:none}}
      `}</style>
      <div className="um-wrap">
        <div className="um-scroll">
          <div className="um-track">
            <img className="um-art um-art--wide" src="/api/english-adventure/assets/grade4-map.webp" alt="خريطة وحدات الصف الرابع: اثناشر محطة في بلد واحد، أهرامات ومينا وقلعة وبيت عيلة وسوق ومخبز ودكان هدوم ومحطة إعادة تدوير وبيت بيسلم طرود ومهرجان وطفل بيطيّر طيارة ورق"/>
            <img className="um-art um-art--tall" src="/api/english-adventure/assets/grade4-map-portrait.webp" alt="خريطة وحدات الصف الرابع: اثناشر محطة في بلد واحد، أهرامات ومينا وقلعة وبيت عيلة وسوق ومخبز ودكان هدوم ومحطة إعادة تدوير وبيت بيسلم طرود ومهرجان وطفل بيطيّر طيارة ورق"/>
            {UNITS.map((name, i) => (
              <button key={i} className={'u-pin' + (BUILT.has(LESSON_IDS[i]) ? '' : ' u-lock') + (PINS_TALL[i][0] <= 25 ? ' u-pin--edge' : PINS_TALL[i][0] >= 78 ? ' u-pin--edge-r' : '')} style={{['--x' as string]: PINS[i][0] + '%', ['--y' as string]: PINS[i][1] + '%', ['--mx' as string]: PINS_TALL[i][0] + '%', ['--my' as string]: PINS_TALL[i][1] + '%', ['--px' as string]: PLATE_SHIFT[i][0] + 'px', ['--py' as string]: PLATE_SHIFT[i][1] + 'px'} as React.CSSProperties} onClick={LESSON_READY && BUILT.has(LESSON_IDS[i]) ? () => tap(LESSON_IDS[i]) : undefined} aria-disabled={!BUILT.has(LESSON_IDS[i])} aria-label={'الوحدة ' + (i + 1) + (BUILT.has(LESSON_IDS[i]) ? '، مفتوحة' : '، مقفولة')}>
                <span className="u-num">{i + 1}</span>
                <span className="u-plate" lang="en" dir="ltr">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 10, right: 10, left: 10, zIndex: 20, borderRadius: 12, background: 'rgba(2,6,23,.85)', border: '1px solid rgba(253,230,138,.5)', padding: '6px 10px', textAlign: 'center', fontSize: 12, fontWeight: 900, color: '#fde68a'}}>
        الخريطة ٤ · الصف الرابع · ١٢ وحدة
      </div>
    </main>
  );
}
