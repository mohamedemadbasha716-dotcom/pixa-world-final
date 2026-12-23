'use client';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Grade 6's map, «أرض الكنوز»: the twelve units of the ministry's Grade 6 English
 * book, on the unit map, in the book's own order and with the book's own names.
 * No account, no token, no link back into the app.
 *
 * The map screen is the app's own, served by this door's route for map 6, so the
 * pins a reviewer taps here are the pins a child gets. This page only frames it
 * and says which map you are looking at.
 */
// One lesson id per unit of the book's Grade 6 year, in the book's order.
const LESSON_IDS = [
  'g6u1l1', 'g6u2l1', 'g6u3l1', 'g6u4l1', 'g6u5l1', 'g6u6l1',
  'g6u7l1', 'g6u8l1', 'g6u9l1', 'g6u10l1', 'g6u11l1', 'g6u12l1',
];
// The units that already have a lesson page. A pin whose unit is not built stays
// visibly locked rather than opening something that does not exist.
const BUILT = new Set<string>(['g6u1l1','g6u2l1','g6u3l1','g6u4l1','g6u5l1','g6u6l1','g6u7l1','g6u8l1','g6u9l1','g6u10l1','g6u11l1','g6u12l1']);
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
const FRAME = '/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play';

export default function Grade6Demo() {
  const ready = LESSON_IDS.filter((id) => BUILT.has(id)).length;
  return (
    <main dir="rtl" style={{position: 'fixed', inset: 0, overflow: 'hidden', background: '#020617', color: '#fff'}}>
      <div style={{position: 'absolute', top: 10, right: 10, left: 10, zIndex: 20, borderRadius: 12, background: 'rgba(2,6,23,.85)', border: '1px solid rgba(253,230,138,.5)', padding: '6px 10px', textAlign: 'center', fontSize: 12, fontWeight: 900, color: '#fde68a'}}>
        الخريطة ٦ · أرض الكنوز · الصف السادس · {ready} من {UNITS.length} وحدة جاهزة
      </div>
      <iframe
        src={FRAME}
        title="خريطة الصف السادس: أرض الكنوز"
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, paddingTop: 40, boxSizing: 'border-box'}}
        allow="microphone; autoplay"
      />
    </main>
  );
}
