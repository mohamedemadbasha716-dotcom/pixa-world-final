import {notFound} from 'next/navigation';

/**
 * A drawing of the new shape of map 1: one island, twelve unit locations, each
 * opening into five lessons. It is a layout to look at and approve, not a map
 * that is wired to anything - the current map stays live and untouched.
 *
 * Same visual language as the island that is live now: the same painting, the
 * same amber pins, the same dark label plate, the same Leo.
 *
 * The twelve unit names are the ministry's own for the 2026 Grade 1 book, term 1
 * and term 2, as the owner read them from the student book's scope and sequence.
 * The phonics beside each unit is the track that unit carries.
 */
const UNITS: {name: string; phonics?: string; note: string}[] = [
  {name: 'Welcome to My School', phonics: 'T I', note: 'التحيات والتعريف بالنفس'},
  {name: 'The Garden of Colors and Shapes', phonics: 'S A', note: 'الألوان والأشكال'},
  {name: 'I Love My Family', phonics: 'N P H D', note: 'الأسرة'},
  {name: 'My Body and My Senses', phonics: 'R E C K', note: 'الجسم والحواس'},
  {name: 'On the Farm', phonics: 'M G O F', note: 'المزرعة'},
  {name: 'Animals Around Me', phonics: 'B L U J', note: 'الحيوانات'},
  {name: 'My Week', phonics: 'W Q V Z', note: 'السبت إلى الجمعة، الأكل والوجبات'},
  {name: 'Feelings', phonics: 'Y X', note: 'المشاعر والضمائر'},
  {name: 'Seasons', note: 'الشهور والمواسم والطقس'},
  {name: 'My House', note: 'غرف البيت وأفعالها'},
  {name: 'Neighborhood', note: 'الحي والأماكن والأفعال'},
  {name: 'Story', note: 'قصة تفاحة وصديقين'},
];

// Where each unit sits on the painting: phone first, then wide.
const PINS: [number, number][] = [
  [18, 78], [38, 66], [62, 74], [80, 60], [64, 46], [40, 52],
  [20, 44], [30, 28], [52, 34], [72, 26], [84, 38], [60, 16],
];
const WIDE: [number, number][] = [
  [12, 72], [26, 58], [40, 70], [54, 56], [46, 38], [30, 40],
  [16, 34], [26, 20], [42, 26], [58, 20], [74, 34], [66, 60],
];

export default async function MapPreview({searchParams}: {searchParams: Promise<{token?: string}>}) {
  const {token} = await searchParams;
  const secret = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
  if (!secret || token !== secret) notFound();
  return (
    <main dir="rtl" className="relative h-[100dvh] w-full overflow-hidden bg-slate-950 text-white">
      <style>{`
        .unit-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px}
        @media(min-width:1024px){.unit-pin{left:var(--dx);top:var(--dy)}}
        .unit-plate{background:rgba(2,6,23,.9);border:1px solid rgba(253,230,138,.5);border-radius:12px;padding:3px 6px;font-weight:700;font-size:9px;line-height:1.3;text-align:center;max-width:96px}
        @media(min-width:1024px){.unit-plate{font-size:12px;max-width:150px;padding:4px 10px}}
        .unit-num{width:32px;height:32px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:14px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.45)}
        @media(min-width:1024px){.unit-num{width:42px;height:42px;font-size:17px}}
        .unit-lessons{font-size:8px;color:#fde68a;opacity:.9}
        @media(min-width:1024px){.unit-lessons{font-size:10px}}
      `}</style>
      <img src="/api/english-adventure/identity-art/map.webp" alt="" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-slate-950/25"/>
      <div className="absolute top-3 right-3 left-3 z-20 rounded-xl bg-slate-950/85 border border-amber-200/50 px-3 py-2 text-center">
        <p className="text-[11px] md:text-sm font-black text-amber-100">الخريطة 1 · الصف الأول · 12 وحدة · 5 دروس لكل وحدة</p>
        <p className="text-[9px] md:text-[11px] text-amber-100/70">شكل مقترح للمراجعة · الخريطة الحالية شغّالة زي ما هي</p>
      </div>
      {UNITS.map((unit, i) => (
        <button key={i} className="unit-pin" style={{['--x' as string]: PINS[i][0] + '%', ['--y' as string]: PINS[i][1] + '%', ['--dx' as string]: WIDE[i][0] + '%', ['--dy' as string]: WIDE[i][1] + '%'} as React.CSSProperties}>
          <span className="unit-num">{i + 1}</span>
          <span className="unit-plate">
            {unit.name}
            {unit.phonics && <small className="block font-normal text-amber-200/90">{unit.phonics}</small>}
            <small className="block font-normal opacity-75">{unit.note}</small>
            <small className="unit-lessons block">5 دروس</small>
          </span>
        </button>
      ))}
      <img src="/api/english-adventure/identity-art/leo.webp" alt="" className="absolute left-[46%] bottom-[6%] h-[12%] md:h-[20%] object-contain pointer-events-none"/>
    </main>
  );
}
