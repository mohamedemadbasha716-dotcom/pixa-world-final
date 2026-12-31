'use client';
import React from 'react';
import {WRITE_CARD_CSS} from './writeCardKit';
import type {WritePairText} from './writeCardKit';
export {WRITE_CARD_CSS};

/** The same card as React, for the letters lesson. */
export function WritePair({word, gloss, art, pill, label, value, onChange, onCheck, status = 'idle', inputRef, onSpeak, locked = false, autoFocus = false}: WritePairText & {
  art: React.ReactNode; value: string; onChange: (v: string) => void; onCheck: () => void;
  status?: 'idle' | 'correct' | 'wrong'; inputRef?: React.Ref<HTMLInputElement>;
  onSpeak?: () => void; locked?: boolean; autoFocus?: boolean;
}) {
  return (
    <div className="wc-row">
      <section className="wc-card wc-write">
        <div className="wc-label"><PenIcon /><span>{label || 'Type the Word'}</span></div>
        <input ref={inputRef} className={'wc-input' + (status === 'correct' ? ' ok' : status === 'wrong' ? ' wrong' : '')}
          value={value} onChange={e => onChange(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') onCheck(); }}
          placeholder={word} dir="ltr" lang="en" autoComplete="off" autoCapitalize="off" spellCheck={false}
          disabled={locked} autoFocus={autoFocus}/>
        <button className="wc-go" onClick={onCheck} disabled={!value || locked}>تحقق <CheckIcon /></button>
      </section>
      <section className="wc-card wc-wordcard">
        <div className="wc-pill">{pill || 'اسمع الكلمة واكتبها'}</div>
        <div className="wc-art">{art}</div>
        <div className="wc-word" lang="en" dir="ltr">{word}</div>
        {/* No meaning and no Arabic: omit the row entirely so the card closes up. Never invent one. */}
        {gloss ? <div className="wc-gloss">{gloss}</div> : null}
        <button className="wc-snd" onClick={onSpeak} aria-label="اسمع"><SpeakerIcon /></button>
      </section>
    </div>
  );
}

export function PenIcon() {
  return <svg className="wc-pen" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20.5l1.3-4.3L16.5 5a2.1 2.1 0 0 1 3 3L8.3 19.2 4 20.5z"/><path d="M14.9 6.6l3 3"/></svg>;
}
export function CheckIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7"/></svg>;
}
export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"/>
      <path d="M15.4 9.2a4 4 0 0 1 0 5.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
