'use client';
import {useEffect,useRef,useState} from 'react';

// «شاهد الفيديو التعريفي» in the closing section used to send the visitor to the pricing
// page. It opens the intro video in place instead: no navigation, the video plays inline
// in the page, and it closes on the close button, on Escape and on a backdrop click, which
// also stops the playback so nothing keeps running behind the page.
export default function IntroVideoModal({open,onClose}:{open:boolean;onClose:()=>void}) {
  const video = useRef<HTMLVideoElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {if (e.key === 'Escape') {e.preventDefault(); onClose()}};
    document.addEventListener('keydown', onKey);
    // The click that opened this is a user gesture, so playback is normally allowed.
    // If the browser still refuses, the native controls are right there.
    void video.current?.play?.().catch(() => {});
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      const v = video.current;
      if (v) {try {v.pause(); v.currentTime = 0} catch {}}
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 p-4"
      onClick={(e) => {if (e.target === e.currentTarget) onClose()}}
    >
      <div className="relative w-full max-w-3xl" role="dialog" aria-modal="true" aria-label="الفيديو التعريفي لـ Pixa World">
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="إغلاق الفيديو"
          className="absolute -top-11 right-0 md:-top-12 z-10 h-10 w-10 rounded-full bg-white/15 border border-white/40 text-white text-lg font-black flex items-center justify-center hover:bg-white/25"
        >✕</button>
        {failed ? (
          <div className="rounded-2xl bg-slate-900 border border-white/20 p-6 text-center text-white">
            <p className="font-bold mb-3">الفيديو مش راضي يشتغل هنا.</p>
            <a href="/videos/pixa-intro.mp4" className="underline text-amber-200" target="_blank" rel="noreferrer">افتح الفيديو في تاب جديد</a>
          </div>
        ) : (
          <video
            ref={video}
            className="w-full max-h-[78vh] rounded-2xl bg-black shadow-2xl"
            src="/videos/pixa-intro.mp4"
            poster="/videos/pixa-intro-poster.jpg"
            controls
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
