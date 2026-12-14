'use client';
import {useEffect, useState} from 'react';
import {addChild, childrenLimit, ensureChild, listChildren, renameChild, type Child} from '@/lib/children';

/** Parents dashboard: one tab per child; the report below follows the selected tab. */
export default function ChildTabs({selected, onSelect}: {selected: string | null; onSelect: (c: Child | null) => void}) {
  const [kids, setKids] = useState<Child[]>([]);
  const [limit, setLimit] = useState(1);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const load = async (pickId?: string) => {
    let list = await listChildren();
    if (!list.length) list = (await ensureChild(async () => '')).children; // first child = the account's existing progress
    setKids(list); setLimit(await childrenLimit());
    const want = list.find(k => k.id === (pickId || selected)) || list[0] || null;
    if (want && want.id !== selected) onSelect(want);
  };
  useEffect(() => { void load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async () => {
    setNote('');
    if (editing) { if (await renameChild(editing, name)) { setEditing(null); setName(''); void load(editing); } return; }
    const r = await addChild(name);
    if (r.ok) { setAdding(false); setName(''); void load(r.child.id); }
    else setNote(r.reason === 'limit' ? `باقتك مسموح فيها ${limit} ${limit === 1 ? 'طفل' : 'أطفال'}. كبّر الباقة عشان تضيف طفل كمان.` : r.reason === 'name' ? 'اكتب اسم الطفل' : 'حصلت مشكلة، جرّب تاني');
  };

  if (!kids.length) return null;
  const pill = (on: boolean): React.CSSProperties => ({padding: '10px 18px', borderRadius: 999, fontWeight: 900, fontSize: 15, border: on ? '2px solid #FF4D6D' : '1px solid #ffffff33', background: on ? '#FF4D6D22' : '#ffffff0d', color: '#fff', cursor: 'pointer', whiteSpace: 'nowrap'});
  return (
    <section dir="rtl" aria-label="أطفالك" className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-lg font-black">أطفالك</h2>
        <span className="text-xs text-gray-400">{kids.length} من {limit} في باقتك</span>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        {kids.map(k => (
          <button key={k.id} type="button" onClick={() => onSelect(k)} onDoubleClick={() => { setEditing(k.id); setName(k.name); setAdding(false); }} style={pill(k.id === selected)} title="دوس مرتين لتغيير الاسم">
            {k.name}
          </button>
        ))}
        {kids.length < limit && !adding && !editing && (
          <button type="button" onClick={() => { setAdding(true); setName(''); }} style={{...pill(false), borderStyle: 'dashed'}}>+ أضف طفل</button>
        )}
      </div>
      {(adding || editing) && (
        <div className="flex gap-2 mt-3 max-w-sm">
          <input autoFocus value={name} onChange={e => setName(e.target.value)} maxLength={30} placeholder="اسم الطفل" className="flex-1 rounded-xl px-3 py-2 bg-[#0b142b] border border-white/20 text-white" />
          <button type="button" onClick={save} className="rounded-xl px-4 py-2 bg-[#22c55e] font-black">{editing ? 'حفظ' : 'إضافة'}</button>
          <button type="button" onClick={() => { setAdding(false); setEditing(null); setNote(''); }} className="rounded-xl px-3 py-2 bg-white/10">إلغاء</button>
        </div>
      )}
      {note && <p role="alert" className="text-sm text-red-300 mt-2">{note}</p>}
      {kids.length > 1 && <p className="text-xs text-gray-400 mt-2">كل طفل بيكتب اسمه في شاشة الشخصية، وتقدمه بيتحسب له لوحده. نفس الاسم يعني نفس الطفل.</p>}
    </section>
  );
}
