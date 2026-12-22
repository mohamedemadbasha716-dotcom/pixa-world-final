import {notFound} from 'next/navigation';

/**
 * A drawing of the new shape of map 1: one island, twelve unit locations, each
 * opening into five lessons. A layout to look at and approve, not a map wired to
 * anything - the live map stays untouched.
 *
 * Same visual language as the island that is live now: the same painting, the
 * same amber pin, the same dark plate, the same Leo.
 *
 * The twelve unit names are the ministry's own for the 2026 Grade 1 book, term 1
 * and term 2, as the owner read them from the student book.
 *
 * PROVISIONAL: the Arabic line under each unit name is a working gloss, not the
 * book's wording. It is waiting for the owner's own Arabic and must be swapped,
 * not carried into a redesign.
 */
const UNITS: {name: string; phonics?: string; gloss: string}[] = [
  {name: 'Welcome to My School', phonics: 'T I', gloss: 'التحيات والتعريف بالنفس'},
  {name: 'The Garden of Colors and Shapes', phonics: 'S A', gloss: 'الألوان والأشكال'},
  {name: 'I Love My Family', phonics: 'N P H D', gloss: 'الأسرة'},
  {name: 'My Body and My Senses', phonics: 'R E C K', gloss: 'الجسم والحواس'},
  {name: 'On the Farm', phonics: 'M G O F', gloss: 'المزرعة'},
  {name: 'Animals Around Me', phonics: 'B L U J', gloss: 'الحيوانات'},
  {name: 'My Week', phonics: 'W Q V Z', gloss: 'الأسبوع والأكل والوجبات'},
  {name: 'Feelings', phonics: 'Y X', gloss: 'المشاعر والضمائر'},
  {name: 'Seasons', gloss: 'الشهور والمواسم والطقس'},
  {name: 'My House', gloss: 'غرف البيت وأفعالها'},
  {name: 'Neighborhood', gloss: 'الحي والأماكن والأفعال'},
  {name: 'Story: Two Friends and One Apple', gloss: 'قصة تفاحة وصديقين'},
];

/**
 * One road, bottom-left to top-right, walked in order: two columns that climb,
 * so the child always sees where he came from and where he is going, and 12 is
 * the far end at the top. The same coordinates are used at every width - the
 * drawing scales, the road does not move.
 */
const PINS: [number, number][] = [
  [14, 86], [33, 74], [52, 82], [70, 66], [84, 52], [66, 44],
  [46, 50], [27, 42], [16, 30], [34, 24], [55, 30], [76, 22],
];

export default async function MapPreview({searchParams}: {searchParams: Promise<{token?: string}>}) {
  const {token} = await searchParams;
  const secret = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
  if (!secret || token !== secret) notFound();
  const road = PINS.map(([x, y]) => `${x},${y}`).join(' ');
  return (
    <main dir="rtl" className="relative h-[100dvh] w-full overflow-hidden bg-slate-950 text-white">
      <style>{`
        .unit-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:5px;z-index:10}
        .unit-plate{background:#0b1220;border:1px solid rgba(253,230,138,.55);border-radius:12px;padding:3px 8px;font-weight:800;font-size:10px;line-height:1.25;text-align:center;max-width:108px;color:#f8fafc;box-shadow:0 6px 16px rgba(0,0,0,.55)}
        .unit-num{width:34px;height:34px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:15px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.5)}
        .unit-sub{display:none}
        @media(min-width:1024px){
          .unit-plate{font-size:11.5px;max-width:158px;padding:3px 8px;line-height:1.2}
          .unit-num{width:44px;height:44px;font-size:18px}
          .unit-sub{display:block}
        }
        .unit-lessons{font-size:9px;color:#fde68a}
        @media(min-width:1024px){.unit-lessons{font-size:10px}}
        .map-head{display:flex;flex-direction:column;gap:4px;line-height:1.5}
      `}</style>
      <img src="/api/english-adventure/identity-art/map.webp" alt="" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-slate-950/30"/>
      {/* One stage, one geometry: the road is drawn in a box with a fixed shape,
          centred on the screen and scaled to fit, so a phone and a laptop walk
          the same road in the same order with the same gaps. */}
      <div className="absolute inset-0 grid place-items-center">
      <div className="relative" style={{width: 'min(calc(100vw - 28px), calc(100dvh * 0.75))', aspectRatio: '0.75'}}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <polyline points={road} fill="none" stroke="rgba(245,158,11,.95)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2.4 1.6" vectorEffect="non-scaling-stroke"/>
      </svg>
      <div className="absolute top-3 right-3 left-3 z-20 rounded-xl bg-slate-950/85 border border-amber-200/50 px-4 py-2 text-center map-head">
        <p className="text-[12px] md:text-base font-black text-amber-100">الخريطة 1 · الصف الأول · 12 وحدة · 5 دروس لكل وحدة</p>
        <p className="text-[9px] md:text-[11px] text-amber-100/70 leading-relaxed">شكل مقترح للمراجعة · الخريطة الحالية شغّالة زي ما هي</p>
      </div>
      {UNITS.map((unit, i) => (
        <div key={i} className="unit-pin" style={{['--x' as string]: PINS[i][0] + '%', ['--y' as string]: PINS[i][1] + '%'} as React.CSSProperties}>
          <span className="unit-num">{i + 1}</span>
          <span className="unit-plate">
            {unit.name}
            <small className="unit-sub font-normal text-amber-200/90">{unit.phonics}</small>
            <small className="unit-sub font-normal opacity-75">{unit.gloss}</small>
            <small className="unit-lessons block">5 دروس</small>
          </span>
        </div>
      ))}
      </div>
      </div>
      <img src="/api/english-adventure/identity-art/leo.webp" alt="" className="absolute left-[50%] bottom-0 h-[9%] md:h-[15%] object-contain pointer-events-none"/>
    </main>
  );
}
