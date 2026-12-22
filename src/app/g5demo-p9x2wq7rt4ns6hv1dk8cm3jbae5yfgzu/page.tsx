'use client';
import {useEffect, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';
import {MAP_CSS} from '@/lib/englishAdventure/mapPlate';
import {supabase} from '@/lib/supabase';
import {useRouter} from 'next/navigation';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Grade 5's map: the year laid out on one illustrated landscape, one pin per unit
 * of the ministry's own Grade 5 English book, in the book's own order and with the
 * book's own names. No account, no token, no link back into the app.
 *
 * Unit 1 opens into its lesson: the book's own unit, taught by Leo.
 */
const LESSON_READY = true;
// One lesson id per unit of the book's Grade 5 year, in the book's order.
const LESSON_IDS = [
  'g5u1l1', 'g5u2l1', 'g5u3l1', 'g5u4l1', 'g5u5l1', 'g5u6l1',
  'g5u7l1', 'g5u8l1', 'g5u9l1', 'g5u10l1', 'g5u11l1', 'g5u12l1',
];
// The units that already have a lesson page. A pin whose unit is not built stays
// visibly locked rather than opening something that does not exist.
const BUILT = new Set<string>(['g5u1l1','g5u2l1','g5u3l1','g5u4l1','g5u5l1','g5u6l1','g5u7l1','g5u8l1','g5u9l1','g5u10l1','g5u11l1','g5u12l1']);
const FRAME = '/api/g5demo-p9x2wq7rt4ns6hv1dk8cm3jbae5yfgzu/play';

// The ministry's Grade 5 English student book, term 1 then term 2, in its order.
const UNITS = [
  'Food, Nature, and Culture',
  'My Healthy Body',
  'When Nature Changes',
  'My Community',
  'Our World, Our Resources',
  'The Talking Earth',
  'Hobbies Make Us Shine!',
  "At the Doctor's",
  'Suitcase Stories',
  'Jobs in The Animal Kingdom',
  'Our Solar System',
  'Offline but Happy',
];
// Where each unit sits on the illustrated map, as fractions of the picture. Each pin
// stands on the place that unit is about, in the book's order: the market stall for
// food, nature and culture; the bench and the paper kite for a healthy body; the hill
// with the wind vane for when nature changes; the town square for the community; the
// water wheel and the bins for the world's resources; the cave mouth for the talking
// earth; the workshop with the guitar for hobbies; the clinic with the green door for
// the doctor; the jetty and the suitcases for travelling; the animal pen for jobs in
// the animal kingdom; the observatory dome for the solar system; the tall tree for
// being offline and happy.
const PINS: [number, number][] = [
  [14, 15],
  [37, 19],
  [60, 12],
  [86, 17],
  [12, 46],
  [36, 47],
  [61, 47],
  [87, 47],
  [12, 73],
  [36, 81],
  [61, 80],
  [87, 77],
];
// The portrait picture is a different composition, so the phone carries its own
// fractions for the same twelve units.
const PINS_TALL: [number, number][] = [
  [25, 9],
  [80, 10],
  [25, 19],
  [71, 23],
  [20, 38],
  [74, 38],
  [22, 54],
  [74, 54],
  [71, 67],
  [19, 85],
  [21, 66],
  [74, 85],
];
// Where each plate sits relative to its number on the phone, in px. A plate that is
// merely centred on its own number lands on a neighbour's plate in the crowded
// rows; each pair here pulls a plate clear of the one beside it and lifts a few
// above their number, so every landmark stays visible under its own plate.
const PLATE_SHIFT: [number, number][] = [
  [0, -20],
  [0, 2],
  [0, 14],
  [0, 15],
  [0, 10],
  [0, 10],
  [0, -8],
  [0, 8],
  [0, 20],
  [0, 11],
  [0, 18],
  [0, 23],
];

export default function Grade5Demo() {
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
    router.push('/login?next=' + encodeURIComponent('/g5demo-p9x2wq7rt4ns6hv1dk8cm3jbae5yfgzu?lesson=' + id));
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
      <style>{MAP_CSS}</style>
      <div className="um-wrap">
        <div className="um-scroll">
          <div className="um-track">
            <img className="um-art um-art--wide" src="/api/english-adventure/assets/grade5-map.webp" alt="خريطة وحدات الصف الخامس: اثناشر محطة في بلد واحد، شجرة كبيرة ومدرسة بجرس وهضبة فيها ديك بيتحدد بيه اتجاه الريح وميدان فيه نافورة وقبة مرصد بتلسكوب ودكان فاكهة وعيش وعيادة بباب أخضر وطاحونة مية وسلتين إعادة تدوير وورشة فيها جيتار وألوان وكهف وجزيرة خشب عليها شنطتين ومركب وحوش فيه عنزة وفرخة وجنينة فيها طيارة ورق"/>
            <img className="um-art um-art--tall" src="/api/english-adventure/assets/grade5-map-portrait.webp" alt="خريطة وحدات الصف الخامس: اثناشر محطة في بلد واحد، شجرة كبيرة ومدرسة بجرس وهضبة فيها ديك بيتحدد بيه اتجاه الريح وميدان فيه نافورة وقبة مرصد بتلسكوب ودكان فاكهة وعيش وعيادة بباب أخضر وطاحونة مية وسلتين إعادة تدوير وورشة فيها جيتار وألوان وكهف وجزيرة خشب عليها شنطتين ومركب وحوش فيه عنزة وفرخة وجنينة فيها طيارة ورق"/>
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
        الخريطة ٥ · الصف الخامس · ١٢ وحدة
      </div>
    </main>
  );
}
