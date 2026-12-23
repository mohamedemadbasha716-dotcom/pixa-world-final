'use client';
import {useEffect, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';
import {MAP_CSS} from '@/lib/englishAdventure/mapPlate';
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
const BUILT = new Set<string>(['g4u1l1','g4u2l1','g4u3l1','g4u4l1','g4u5l1','g4u6l1','g4u7l1','g4u8l1','g4u9l1','g4u10l1','g4u11l1','g4u12l1']);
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
        map={4}
        lesson={{id: open, name: UNITS[LESSON_IDS.indexOf(open)] ?? ''}}
        member={signedIn}
        frameBase={signedIn ? '/api/english-adventure/play' : FRAME}
        onExit={() => setOpen(null)}
        onCharacter={() => {}}
      />
    );
  }
  return (
    <main dir="rtl" style={{position: 'fixed', inset: 0, overflow: 'hidden', background: '#020617', color: '#fff', ['--plate-fs' as string]: '10.5px', ['--plate-max' as string]: '96px', ['--plate-fs-m' as string]: '10.5px', ['--plate-max-m' as string]: '96px'} as React.CSSProperties}>
      <style>{MAP_CSS}</style>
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
