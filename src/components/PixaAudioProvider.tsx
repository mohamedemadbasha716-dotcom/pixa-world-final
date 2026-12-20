'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Info, Volume2, VolumeX } from 'lucide-react';
import { audioEngine, MEASURED_MUSIC } from '@/lib/audio/engine';
import { trackForRoute, type MusicTrack } from '@/lib/audio/musicMap';

/**
 * Mounted once in the root layout. It decides which loop belongs to the open lesson,
 * starts it on the first tap (browsers block sound before that), and renders the one
 * sound control a child or parent needs: mute everything.
 */
export default function PixaAudioProvider() {
  const pathname = usePathname();
  const track: MusicTrack | null = trackForRoute(pathname);
  const [muted, setMuted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [hintGone, setHintGone] = useState(false);

  useEffect(() => {
    audioEngine.install();
    setMuted(audioEngine.isMuted());
    setUnlocked(audioEngine.isUnlocked());
    return audioEngine.subscribe(() => {
      setMuted(audioEngine.isMuted());
      setUnlocked(audioEngine.isUnlocked());
    });
  }, []);

  useEffect(() => {
    audioEngine.setTrack(track?.src ?? null);
  }, [track?.src]);

  // The English map's bed was measured against Leo's own takes: 20 dB under his
  // voice, 26 dB under it while a line plays. Other languages keep what they had.
  useEffect(() => {
    audioEngine.setMusicProfile(track?.lang === 'en' ? MEASURED_MUSIC : null);
  }, [track?.lang]);

  useEffect(() => {
    if (!unlocked) return;
    setHintGone(true);
  }, [unlocked]);

  useEffect(() => {
    if (hintGone || muted) return;
    const timer = window.setTimeout(() => setHintGone(true), 9000);
    return () => window.clearTimeout(timer);
  }, [hintGone, muted]);

  if (!track) return null;

  const label = muted ? 'تشغيل الصوت' : 'إيقاف الصوت';
  const showHint = !muted && !unlocked && !hintGone;

  return (
    <div
      dir="rtl"
      className="pixa-audio-dock"
      style={{
        position: 'fixed',
        left: 10,
        bottom: 72,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 8,
        pointerEvents: 'none',
      }}
    >
      {panelOpen && (
        <div
          style={{
            pointerEvents: 'auto',
            maxWidth: 250,
            padding: '10px 12px',
            borderRadius: 14,
            background: 'rgba(8,20,28,.92)',
            border: '1px solid rgba(245,166,35,.45)',
            boxShadow: '0 12px 32px rgba(0,0,0,.45)',
            color: '#fff',
            fontFamily: 'inherit',
            fontSize: 12,
            lineHeight: 1.7,
          }}
        >
          <div style={{ fontWeight: 800, marginBottom: 2 }}>موسيقى الدرس</div>
          <div>
            {track.langLabel} · {track.variant === 'bright' ? 'درس حركي' : 'درس هادي'}
          </div>
          <div style={{ opacity: 0.85 }}>«{track.title}» — {track.author}</div>
          <a
            href={track.licenceUrl}
            target="_blank"
            rel="noreferrer"
            style={{ color: '#f5a623', textDecoration: 'underline' }}
          >
            {track.licence}
          </a>
          <div style={{ marginTop: 6 }}>
            <Link href="/credits" style={{ color: '#f5a623', textDecoration: 'underline' }}>
              كل مصادر الصوت والتراخيص
            </Link>
          </div>
        </div>
      )}

      {showHint && (
        <div
          data-audio-hint=""
          style={{
            pointerEvents: 'none',
            padding: '6px 10px',
            borderRadius: 12,
            background: 'rgba(8,20,28,.85)',
            border: '1px solid rgba(255,255,255,.18)',
            color: '#fff',
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          الموسيقى هتبدأ أول ما تلمس الشاشة
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button
          type="button"
          onClick={() => audioEngine.toggleMuted()}
          aria-label={label}
          aria-pressed={muted}
          title={label}
          style={{
            pointerEvents: 'auto',
            width: 44,
            height: 44,
            minWidth: 44,
            minHeight: 44,
            borderRadius: 999,
            display: 'grid',
            placeItems: 'center',
            border: `2px solid ${muted ? 'rgba(255,255,255,.35)' : 'rgba(245,166,35,.75)'}`,
            background: muted ? 'rgba(8,20,28,.82)' : 'rgba(8,20,28,.9)',
            color: muted ? 'rgba(255,255,255,.75)' : '#f5a623',
            cursor: 'pointer',
            boxShadow: '0 8px 22px rgba(0,0,0,.35)',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <button
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-label="مصادر الموسيقى"
          aria-expanded={panelOpen}
          title="مصادر الموسيقى"
          style={{
            pointerEvents: 'auto',
            width: 28,
            height: 28,
            borderRadius: 999,
            display: 'grid',
            placeItems: 'center',
            border: '1px solid rgba(255,255,255,.28)',
            background: 'rgba(8,20,28,.7)',
            color: 'rgba(255,255,255,.75)',
            cursor: 'pointer',
          }}
        >
          <Info size={14} />
        </button>
      </div>
    </div>
  );
}
