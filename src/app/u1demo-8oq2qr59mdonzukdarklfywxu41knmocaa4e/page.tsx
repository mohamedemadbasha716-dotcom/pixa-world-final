/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * One lesson, full screen, no map, no account screen, no link back into the app.
 * It exists only so the owner can open lesson 1 of unit 1 on his phone.
 */
export const dynamic = 'force-dynamic';

export default function Unit1Demo() {
  const base = '/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e';
  return (
    <main style={{position: 'fixed', inset: 0, background: '#020617'}}>
      <iframe
        title="Unit 1, lesson 1"
        src={base + '/play'}
        style={{width: '100%', height: '100%', border: 0, background: 'transparent'}}
        allow="autoplay; microphone"
      />
    </main>
  );
}
