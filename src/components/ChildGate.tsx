'use client';
import {useEffect, useState} from 'react';
import {usePathname} from 'next/navigation';
import {childProfilesOnClient, setActiveChild} from '@/lib/childProfile';
import {addChild, childrenLimit, ensureChild, pick, type Child} from '@/lib/children';
import {supabase} from '@/lib/supabase';

// Pages where a child plays. Selling, sign-in and parent pages never show the picker.
const PLAY = /^\/(character-and-map|spanish-character-and-map|english-adventure|english-entry|language-adventure|german-|spanish-|english-)/;

async function heroName(): Promise<string> {
  try {
    const {data: {user}} = await supabase.auth.getUser();
    if (!user) return '';
    const {data} = await supabase.from('players').select('hero_name').eq('user_id', user.id).order('created_at', {ascending: false}).limit(1).maybeSingle();
    if (data?.hero_name) return String(data.hero_name);
    const {data: p} = await supabase.from('profiles').select('full_name').eq('id', user.id).maybeSingle();
    return p?.full_name ? String(p.full_name).split(' ')[0] : '';
  } catch { return ''; }
}

/** "مين بيلعب؟": one account, several children, each with their own progress. */
export default function ChildGate() {
  const path = usePathname() || '/';
  const [kids, setKids] = useState<Child[] | null>(null);
  const [limit, setLimit] = useState(1);
  const [name, setName] = useState('');
  const [adding, setAdding] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!childProfilesOnClient() || !PLAY.test(path)) return;
    let alive = true;
    const run = async (forcePick = false) => {
      const r = await ensureChild(heroName);
      if (!alive) return;
      if (r.state === 'pick' || (forcePick && r.children.length)) {
        setKids(r.children); setLimit(await childrenLimit());
      }
    };
    void run();
    const open = () => { void run(true); };
    window.addEventListener('pixa-child-switch', open);
    return () => { alive = false; window.removeEventListener('pixa-child-switch', open); };
  }, [path]);

  if (!kids) return null;
  const choose = (c: Child) => { setActiveChild(pick(c)); location.reload(); };
  const create = async () => {
    setNote('');
    const r = await addChild(name);
    if (r.ok) choose(r.child);
    else setNote(r.reason === 'limit' ? 'باقتك مسموح فيها ' + limit + (limit === 1 ? ' طفل' : ' أطفال') + '. تقدر تكبّر الباقة من صفحة الاشتراكات.' : r.reason === 'name' ? 'اكتب اسم الطفل الأول' : 'حصلت مشكلة، جرّب تاني');
  };
  const card: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '14px 16px', borderRadius: 18, border: '1px solid #f2d48a88', background: '#0c2038', color: '#fff', fontSize: 18, fontWeight: 800, cursor: 'pointer'};
  return (
    <div role="dialog" aria-modal="true" aria-label="مين بيلعب؟" dir="rtl" style={{position: 'fixed', inset: 0, zIndex: 1000001, display: 'grid', placeItems: 'center', padding: 20, background: 'linear-gradient(140deg,#183d48f2,#151a35f2)'}}>
      <div style={{width: '100%', maxWidth: 380, textAlign: 'center', color: '#fff3d5'}}>
        <div style={{fontSize: 44}}>👋</div>
        <h2 style={{fontSize: 26, fontWeight: 900, margin: '6px 0 4px'}}>مين بيلعب؟</h2>
        <p style={{opacity: .8, margin: '0 0 18px'}}>كل طفل ليه تقدمه ونجومه وتقريره الخاص</p>
        <div style={{display: 'grid', gap: 10}}>
          {kids.map((k, i) => (
            <button key={k.id} type="button" onClick={() => choose(k)} style={card}>
              <span style={{width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: ['#f59e0b', '#22c55e', '#3b82f6', '#ec4899'][i % 4], fontSize: 20}}>{k.name.slice(0, 1)}</span>
              <span>{k.name}</span>
            </button>
          ))}
          {kids.length < limit && (adding ? (
            <div style={{display: 'grid', gap: 8, padding: 12, borderRadius: 18, background: '#ffffff14'}}>
              <input autoFocus value={name} onChange={e => setName(e.target.value)} maxLength={30} placeholder="اسم الطفل" style={{padding: '12px 14px', borderRadius: 12, border: '1px solid #f2d48a', background: '#0b142b', color: '#fff', fontSize: 17, textAlign: 'center'}} />
              <button type="button" onClick={create} style={{...card, justifyContent: 'center', background: '#22c55e', border: 'none'}}>ابدأ</button>
            </div>
          ) : (
            <button type="button" onClick={() => setAdding(true)} style={{...card, justifyContent: 'center', background: 'transparent', borderStyle: 'dashed'}}>+ طفل جديد</button>
          ))}
          {note && <p role="alert" style={{margin: 0, color: '#fecaca'}}>{note}</p>}
        </div>
      </div>
    </div>
  );
}
