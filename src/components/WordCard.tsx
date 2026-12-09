'use client';
import type {ReactNode} from 'react';

/* One vocabulary card: the word in the language being learned, with the Arabic
   gloss underneath. Two shapes exist on the platform today and both are kept
   exactly as they look, so swapping a page onto this component changes nothing
   on screen:
   - 'card': the German lessons, the word and gloss sit inside the icon card.
   - 'pill': the Spanish lessons, the article chip and the word in a bordered
     pill, the gloss under it.
   A question prompt (an icon the learner has to name) does not use this
   component; it opts in later if the owner wants the label there too. */
export type WordCardProps = {
  word: string;
  ar: string;
  article?: string;
  emoji?: string;
  imageSrc?: string;
  color: string;
  gradient?: [string, string];
  isMobile?: boolean;
  variant?: 'card' | 'pill' | 'pillLg' | 'labels';
  showWord?: boolean;
  icon?: ReactNode;
  wordSpacing?: string;
  center?: boolean;
};

export default function WordCard({word, ar, article, emoji, imageSrc, color, gradient, isMobile = false, variant = 'card', showWord = true, icon, wordSpacing = 'mt-3', center = false}: WordCardProps) {
  if (variant === 'labels') {
    return (
      <>
        <div className={`font-black text-white ${wordSpacing} ${isMobile ? 'text-lg' : 'text-3xl'}${center ? ' text-center' : ''}`} style={{textShadow: '0 2px 8px rgba(0,0,0,0.4)'}}>
          {article && <span className="text-white/70 text-sm mr-1">{article}</span>}
          {word}
        </div>
        <div className={`font-bold text-white/85 mt-1 ${isMobile ? 'text-sm' : 'text-base'}`}>{ar}</div>
      </>
    );
  }
  if (variant === 'pillLg') {
    return (
      <>
        <div
          className="px-4 py-1.5 rounded-xl border-2 font-black text-white text-base md:text-lg max-w-full text-center"
          style={{
            background: `linear-gradient(135deg, ${gradient?.[0] ?? color}, ${gradient?.[1] ?? color})`,
            borderColor: 'rgba(255,255,255,0.5)',
            boxShadow: `0 4px 15px ${color}88`,
            direction: 'ltr',
          }}
        >
          {word}
        </div>
        <div className="text-sm font-bold text-white/90">{ar}</div>
      </>
    );
  }
  if (variant === 'pill') {
    return (
      <>
        <div className="flex items-end gap-1.5" dir="ltr">
          {article && (
            <div className="px-2 py-0.5 rounded-lg font-black text-white text-xs"
              style={{background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.3)', marginBottom: '4px'}}>
              {article}
            </div>
          )}
          <div className="px-5 py-1.5 rounded-xl border-2 font-black text-white text-xl"
            style={{background: `linear-gradient(135deg, ${gradient?.[0] ?? color}, ${gradient?.[1] ?? color})`, borderColor: 'rgba(255,255,255,0.5)', boxShadow: `0 4px 15px ${color}88`}}>
            {word}
          </div>
        </div>
        <div className="text-base font-bold text-white/90">{ar}</div>
      </>
    );
  }
  return (
    <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl p-4"
      style={{background: gradient ? `linear-gradient(180deg, ${gradient[0]}, ${gradient[1]})` : 'transparent', border: gradient ? `3px solid ${color}` : undefined, boxShadow: gradient ? 'inset 0 2px 10px rgba(255,255,255,0.2)' : undefined}}>
      {imageSrc
        ? <img src={imageSrc} alt={word} className="w-full h-full object-contain" draggable={false} />
        : (icon ?? <div className="select-none" style={{fontSize: isMobile ? '7rem' : '11rem', lineHeight: 1}}>{emoji}</div>)}
      {showWord && (
        <>
          <div className={`font-black text-white mt-3 ${isMobile ? 'text-lg' : 'text-3xl'}`} style={{textShadow: '0 2px 8px rgba(0,0,0,0.4)'}}>
            {article && <span className="text-white/70 text-sm mr-1">{article}</span>}
            {word}
          </div>
          <div className={`font-bold text-white/85 mt-1 ${isMobile ? 'text-sm' : 'text-base'}`}>{ar}</div>
        </>
      )}
    </div>
  );
}
