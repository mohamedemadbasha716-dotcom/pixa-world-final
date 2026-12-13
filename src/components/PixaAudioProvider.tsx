'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Info, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '@/lib/audio/engine';
import { themeFor, trackForRoute, type MusicTrack } from '@/lib/audio/musicMap';

/**
 * Mounted once in the root layout. It decides which loop belongs to the open lesson,
 * starts it on the first tap (browsers block sound before that), and renders the one
 * sound control a child or parent needs: mute everything.
 *
 * The control borrows its colours from the world it sits in — German lessons get the
 * same purple gradient as their own speaker button, Spanish the red-pink listen
 * button, English the amber primary, Language Adventure the gold-on-teal — so it reads
 * as part of the lesson design instead of an overlay on top of it.
 */
export default function PixaAudioProvider() {
  const pathname = usePathname();
  const track: MusicTrack | null = trackForRoute(pathname);
  const theme = themeFor(track);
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

  useEffect(() => {
    if (unlocked) setHintGone(true);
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
            borderRadius: 16,
            background: 'rgba(10,10,26,.94)',
            border: `1.5px solid ${theme.border}`,
            boxShadow: `0 12px 32px rgba(0,0,0,.45), 0 0 22px ${theme.glow}`,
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
            style={{ color: theme.from, textDecoration: 'underline' }}
          >
            {track.licence}
          </a>
          <div style={{ marginTop: 6 }}>
            <Link href="/credits" style={{ color: theme.from, textDecoration: 'underline' }}>
              كل مصادر الصوت والتراخيص
            </Link>
          </div>
        </div>
      )}

      {showHint && (
        <div
          style={{
            pointerEvents: 'none',
            padding: '7px 12px',
            borderRadius: 999,
            background: 'rgba(10,10,26,.9)',
            border: `1.5px solid ${theme.border}`,
            boxShadow: `0 0 18px ${theme.glow}`,
            color: '#fff',
            fontSize: 11,
            fontWeight: 800,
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
            width: 46,
            height: 46,
            minWidth: 46,
            minHeight: 46,
            borderRadius: '999px',
            display: 'grid',
            placeItems: 'center',
            border: `2px solid ${theme.border}`,
            background: muted
              ? 'rgba(18,18,38,.92)'
              : `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
            color: muted ? 'rgba(255,255,255,.72)' : theme.ink,
            cursor: 'pointer',
            boxShadow: muted
              ? '0 6px 18px rgba(0,0,0,.4)'
              : `0 6px 20px ${theme.glow}, 0 0 25px ${theme.glow}`,
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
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
            borderRadius: '999px',
            display: 'grid',
            placeItems: 'center',
            border: `1.5px solid ${theme.border}`,
            background: 'rgba(10,10,26,.82)',
            color: theme.from,
            cursor: 'pointer',
            boxShadow: `0 0 12px ${theme.glow}`,
          }}
        >
          <Info size={14} />
        </button>
      </div>
    </div>
  );
}
