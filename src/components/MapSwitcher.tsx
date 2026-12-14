'use client';
import type {CSSProperties} from 'react';

/**
 * The map arrows every language shares: the French look (round gold-edged buttons
 * at the top right of the map, under the guide) with "خريطة N" between them.
 * current is 1-based. Pages keep their own map logic and pass the handlers.
 */
const box: CSSProperties = {position: 'fixed', top: 70, right: 8, zIndex: 50, display: 'flex', alignItems: 'center', gap: 4, direction: 'rtl'};
const btn = (disabled: boolean): CSSProperties => ({width: 30, height: 30, minHeight: 30, borderRadius: '50%', border: '1px solid #f2d48aaa', background: '#0c2038ef', color: '#ffe0a0', fontSize: 14, fontWeight: 900, padding: 0, display: 'grid', placeItems: 'center', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.35 : 1});
const label: CSSProperties = {display: 'grid', placeItems: 'center', height: 30, padding: '0 12px', borderRadius: 12, border: '1px solid #f2d48a', background: '#0b142bea', color: '#ffe0a0', fontWeight: 900, fontSize: 14, whiteSpace: 'nowrap'};

export default function MapSwitcher({current, total = 5, onPrev, onNext, pending = false}: {current: number; total?: number; onPrev: () => void; onNext: () => void; pending?: boolean}) {
  const first = current <= 1, last = current >= total;
  return (
    <nav aria-label="تنقل الخرائط" style={box}>
      <button type="button" aria-label="الخريطة السابقة" disabled={first} onClick={onPrev} style={btn(first)}>→</button>
      <output className="current-map-number" aria-label="رقم الخريطة الحالية" aria-busy={pending ? 'true' : undefined} style={label}>
        خريطة {current}{pending ? <span aria-live="polite"> …</span> : null}
      </output>
      <button type="button" aria-label="الخريطة التالية" disabled={last} onClick={onNext} style={btn(last)}>←</button>
    </nav>
  );
}
