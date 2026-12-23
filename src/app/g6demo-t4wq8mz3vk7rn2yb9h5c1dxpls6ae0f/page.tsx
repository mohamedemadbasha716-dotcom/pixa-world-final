'use client';
import {useEffect, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';
import {MAP_CSS} from '@/lib/englishAdventure/mapPlate';
import {supabase} from '@/lib/supabase';
import {useRouter} from 'next/navigation';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Grade 6's map: the year laid out on the unit map, one pin per unit of the
 * ministry's own Grade 6 English book, in the book's own order and with the
 * book's own names. No account, no token, no link back into the app.
 *
 * Unit 1 opens into its lesson: the book's own unit, taught by Leo.
 */
const LESSON_READY = true;
// One lesson id per unit of the book's Grade 6 year, in the book's order.
const LESSON_IDS = [
  'g6u1l1', 'g6u2l1', 'g6u3l1', 'g6u4l1', 'g6u5l1', 'g6u6l1',
  'g6u7l1', 'g6u8l1', 'g6u9l1', 'g6u10l1', 'g6u11l1', 'g6u12l1',
];
// The units that already have a lesson page. A pin whose unit is not built stays
// visibly locked rather than opening something that does not exist.
const BUILT = new Set<string>(['g6u1l1','g6u2l1','g6u3l1','g6u4l1','g6u5l1','g6u6l1','g6u7l1','g6u8l1','g6u9l1','g6u10l1','g6u11l1','g6u12l1']);
const FRAME = '/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play';

// The ministry's Grade 6 English student book, term 1 then term 2, in its order.
const UNITS = [
  'Amazing places in Egypt',
  'Our Nature',
  'Community Builders',
  'Resources Around Us',
  'Made in Egypt',
  'The Water Savers',
  'Celebrating Creativity',
  'Wonderful Inventions',
  'Hidden Gems of Egypt',
  'Egypt on the Move',
  'Safe and Smart Transportation',
  'The Library That Time Forgot',
];
// Where each unit sits on the illustrated map, as fractions of the picture. These are
// the twelve places the map itself draws, in its own order (the same fractions the
// app's units screen uses), because the book's twelve units are numbered the way the
// map's twelve landmarks are: nothing here is placed by eye.
const PINS: [number, number][] = [
  [9.2, 70],
  [33, 66],
  [58, 72],
  [74, 75],
  [81, 24],
  [88, 55],
  [59, 37],
  [54, 19],
  [38, 28],
  [9.2, 28],
  [26, 43],
  [10.4, 44],
];
// The portrait picture is a different composition, so the phone carries its own
// fractions for the same twelve units.
const PINS_TALL: [number, number][] = [
  [18, 73],
  [47, 84],
  [60, 74],
  [78, 77],
  [83, 55],
  [84, 26],
  [65, 38],
  [68, 16],
  [46, 30],
  [26, 35],
  [17, 41],
  [15, 18],
];
// No plate is nudged: the twelve places on this picture are spread out, so every
// plate sits under its own number without crowding its neighbour.
const PLATE_SHIFT: [number, number][] = [
  [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0],
  [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0],
];

export default function Grade6Demo() {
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
    router.push('/login?next=' + encodeURIComponent('/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f?lesson=' + id));
  };
  if (open) {
    return (
      <PracticeLesson
        map={6}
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
      <style>{MAP_CSS}</style>
      <div className="um-wrap">
        <div className="um-scroll">
          <div className="um-track">
            <img className="um-art um-art--wide" src="/api/english-adventure/assets/unit-map.webp" alt="خريطة وحدات الصف السادس: أرض الكنوز، اثناشر محطة على خريطة واحدة" style={{display: 'block'}} />
            <img className="um-art um-art--tall" src="/api/english-adventure/assets/unit-map-portrait.webp" alt="خريطة وحدات الصف السادس: أرض الكنوز، اثناشر محطة على خريطة واحدة" />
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
        الخريطة ٦ · أرض الكنوز · الصف السادس · ١٢ وحدة
      </div>
    </main>
  );
}
