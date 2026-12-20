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
  // A live profile, so a single frame already shows sound rather than a circle.
  const bars = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <svg
      aria-hidden="true"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 0, overflow: 'visible' }}
    >
      {arcs.map((i) => {
        const lag = Math.min(1, Math.max(0, level - i * 0.1));
        const reach = speak ? 1 + lag * 0.42 + i * 0.15 : 1 + i * 0.1;
        const rx = (w / 2) * 0.6 * reach;
        const ry = (h / 2) * 0.6 * reach;
        const width = speak ? 2 + lag * 5 : 1.2;
        const opacity = speak ? 0.3 + lag * 0.55 - i * 0.07 : 0.14 - i * 0.02;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="#FFB703"
            strokeWidth={width}
            opacity={Math.max(0.06, opacity)}
            strokeDasharray={`${Math.round(54 + i * 10)} ${Math.round(26 + i * 9)}`}
            strokeDashoffset={i * 18}
            strokeLinecap="round"
            style={{ transition: 'rx 110ms linear, ry 110ms linear, stroke-width 110ms linear, opacity 110ms linear' }}
          />
        );
      })}
      {bars.map((k, idx) => {
        // each bar carries its own slice of the take's loudness, so the row is
        // uneven at any instant - the shape of a voice, not a pulsing ring
        const swing = Math.sin((idx + 1) * 1.7) * 0.18;
        const amp = Math.min(1, Math.max(0, level + swing));
        const angle = (k / 3.4) * (Math.PI / 2.6);
        const dir = k < 0 ? -1 : 1;
        const a = dir * Math.abs(angle) - Math.PI / 2 + (k === 0 ? Math.PI : 0);
        const r0 = (w / 2) * 0.62;
        const len = speak ? 8 + amp * 30 : 4;
        const x1 = cx + Math.cos(a) * r0;
        const y1 = cy + Math.sin(a) * (h / 2) * 0.62;
        const x2 = cx + Math.cos(a) * (r0 + len);
        const y2 = cy + Math.sin(a) * ((h / 2) * 0.62 + len);
        return (
          <line
            key={`b${k}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#FFE0A3"
            strokeWidth={speak ? 3.2 : 1.6}
            strokeLinecap="round"
            opacity={speak ? 0.45 + amp * 0.5 : 0.16}
            style={{ transition: 'all 110ms linear' }}
          />
        );
      })}
    </svg>
  );
}
