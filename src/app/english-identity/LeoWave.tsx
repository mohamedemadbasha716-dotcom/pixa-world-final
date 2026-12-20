'use client';

import { useEffect, useRef, useState } from 'react';
import { currentTake, envelopeFor, levelAt } from '@/lib/guide/wave';

/**
 * Sound leaving Leo, in place of the ring that used to circle him.
 *
 * Four arcs open outward from his body. Their weight and reach follow the
 * loudness of the take that is playing right now, sampled from the recording
 * itself; when nothing is playing - or a take is missing and so silent - the
 * arcs settle into a thin, still outline.
 */
export default function LeoWave({ size, active }: { size: number; active: boolean }) {
  const [level, setLevel] = useState(0);
  const raf = useRef<number | null>(null);
  const envRef = useRef<Awaited<ReturnType<typeof envelopeFor>>>(null);
  const srcRef = useRef<string>('');

  useEffect(() => {
    let last = 0;
    const tick = () => {
      const take = currentTake();
      if (!take) {
        envRef.current = null;
        srcRef.current = '';
        setLevel(0);
      } else {
        if (take.src !== srcRef.current) {
          srcRef.current = take.src;
          envRef.current = null;
          void envelopeFor(take.src).then((env) => {
            if (srcRef.current === take.src) envRef.current = env;
          });
        }
        const now = performance.now();
        if (now - last > 60) {
          last = now;
          setLevel(levelAt(envRef.current, take.time));
        }
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, []);

  const w = size * 1.9;
  const h = size * 2.7;
  const cx = w / 2;
  const cy = h / 2;
  const speak = active || level > 0.02;
  const arcs = [0, 1, 2, 3];

  return (
    <svg
      aria-hidden="true"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 0, overflow: 'visible' }}
    >
      {arcs.map((i) => {
        // each arc trails the one inside it, so the shape reads as sound moving out
        const lag = Math.min(1, Math.max(0, level - i * 0.12));
        const reach = speak ? 1 + lag * 0.5 + i * 0.16 : 1 + i * 0.12;
        const rx = (w / 2) * 0.62 * reach;
        const ry = (h / 2) * 0.62 * reach;
        const width = speak ? 1.4 + lag * 3.4 : 1;
        const opacity = speak ? 0.16 + lag * 0.55 - i * 0.06 : 0.12 - i * 0.018;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="#FFD79A"
            strokeWidth={width}
            opacity={Math.max(0.03, opacity)}
            strokeDasharray={`${Math.round(46 + i * 8)} ${Math.round(30 + i * 10)}`}
            strokeDashoffset={i * 14}
            strokeLinecap="round"
            style={{ transition: 'rx 120ms linear, ry 120ms linear, stroke-width 120ms linear, opacity 120ms linear' }}
          />
        );
      })}
    </svg>
  );
}
