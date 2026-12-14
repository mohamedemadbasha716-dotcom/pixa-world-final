'use client';
import {useEffect, useState} from 'react';
import {usePathname} from 'next/navigation';
import {activeChild, childProfilesOnClient, setActiveChild} from '@/lib/childProfile';
import {linkChildByName, pick, type Child} from '@/lib/children';
import {readSharedHero} from '@/lib/sharedHero';

/**
 * Child profiles without an extra screen: the name typed on the character screen (any language) says
 * who is playing on this device. Every language saves its hero to localStorage, so one hook on those
 * writes catches the name wherever it was typed. Same name = same child; new name = new child.
 * The page reloads only when the child actually changes, so their own progress loads.
 */
const HERO_KEY = /^(pixa-hero-|pixa-en-guest-hero$|pixa-en-hero:|heroName$|englishHeroName$)/;
const NAME_KEY = 'pixa-current-name';
const PLAY = /^\/(character-and-map|spanish-character-and-map|english-adventure|english-entry|language-adventure|german-|spanish-|english-)/;

function nameFrom(key: string, value: string): string {
  if (key === 'heroName' || key === 'englishHeroName') return value;
  try { const v = JSON.parse(value); return typeof v?.name === 'string' ? v.name : ''; } catch { return ''; }
}

// Reload for the new child, minus "?selectCharacter": that page was just used to type the name.
function reloadForChild() {
  const u = new URL(location.href);
  u.searchParams.delete('selectCharacter');
  location.replace(u.toString());
}

let hooked = false;
function hookHeroWrites() {
  if (hooked || typeof window === 'undefined') return;
  hooked = true;
  const original = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key: string, value: string) {
    original.call(this, key, value);
    if (this !== window.localStorage || !HERO_KEY.test(key)) return;
    const name = nameFrom(key, value).trim();
    if (!name || name === window.localStorage.getItem(NAME_KEY)) return;
    original.call(this, NAME_KEY, name);
    window.dispatchEvent(new CustomEvent('pixa-hero-name', {detail: name}));
  };
}

export default function ChildGate() {
  const path = usePathname() || '/';
  const [full, setFull] = useState<{children: Child[]; limit: number} | null>(null);

  useEffect(() => {
    if (!childProfilesOnClient() || !PLAY.test(path)) return;
    hookHeroWrites();
    let alive = true;
    const link = async (name: string) => {
      const before = activeChild();
      const r = await linkChildByName(name);
      if (!alive) return;
      if (r.state === 'limit') { setFull({children: r.children, limit: r.limit}); return; }
      // reload only if another child's progress may be on screen
      if (r.state === 'linked' && r.changed && (before || !r.child.is_primary)) reloadForChild();
    };
    const fromStorage = () => {
      try { return localStorage.getItem(NAME_KEY) || readSharedHero('')?.name || ''; } catch { return ''; }
    };
    const onName = (e: Event) => { const n = (e as CustomEvent<string>).detail; if (n) void link(n); };
    window.addEventListener('pixa-hero-name', onName);
    const first = fromStorage();
    if (first && !activeChild()) void link(first);
    return () => { alive = false; window.removeEventListener('pixa-hero-name', onName); };
  }, [path]);

  if (!full) return null;
  const choose = (c: Child) => {
    try { localStorage.setItem(NAME_KEY, c.name); } catch { /* ignore */ }
    setActiveChild(pick(c)); reloadForChild();
  };
  return (
    <div role="dialog" aria-modal="true" aria-label="أسماء الأطفال" dir="rtl" style={{position: 'fixed', inset: 0, zIndex: 1000001, display: 'grid', placeItems: 'center', padding: 20, background: 'linear-gradient(140deg,#183d48f2,#151a35f2)'}}>
      <div style={{width: '100%', maxWidth: 380, textAlign: 'center', color: '#fff3d5'}}>
        <div style={{fontSize: 40}}>👦👧</div>
        <h2 style={{fontSize: 22, fontWeight: 900, margin: '6px 0'}}>اختار اسمك من دول</h2>
        <p style={{opacity: .85, margin: '0 0 16px', lineHeight: 1.7}}>الباقة دي فيها {full.limit} {full.limit === 1 ? 'طفل' : 'أطفال'} بس. لو عايزين طفل جديد، ولي الأمر يقدر يكبّر الباقة.</p>
        <div style={{display: 'grid', gap: 10}}>
          {full.children.map(k => (
            <button key={k.id} type="button" onClick={() => choose(k)} style={{padding: '14px 16px', borderRadius: 18, border: '1px solid #f2d48a88', background: '#0c2038', color: '#fff', fontSize: 18, fontWeight: 800, cursor: 'pointer'}}>{k.name}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
