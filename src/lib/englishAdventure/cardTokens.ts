import {WRITE_CARD_CSS} from '@/app/components/lesson/writeCardKit';

/**
 * The card, in one place.
 *
 * These are the letters lesson's own values, read off its card component rather
 * than chosen by eye: the violet panel with the purple glow, the framed picture,
 * the white pill tight to its text, the white word buttons with a moderate
 * corner, the large amber speaker. Every lesson that draws a card reads from
 * here, so two lessons cannot drift into two different purples again.
 */
export const CARD = {
  // the panel - the letters lesson's desktop glass card
  surface: 'linear-gradient(180deg, rgba(30,20,80,0.95) 0%, rgba(20,15,60,0.98) 100%)',
  surfaceFlat: 'rgba(25,17,70,0.96)',
  accent: '#9D4EDD',
  border: '2px solid #9D4EDD66',
  borderWidth: 2,
  radius: 32,
  radiusMobile: 24,
  shadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 40px #9D4EDD44, inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.3)',
  glow: 'radial-gradient(ellipse at 50% 0%, #9D4EDD33, transparent 60%)',
  gap: 20,
  // the pill: white, tight to its text
  pillBg: 'linear-gradient(135deg, rgba(255,255,255,.95), rgba(245,245,255,.9))',
  pillColor: '#1f2937',
  pillPadding: '6px 16px',
  pillRadius: 16,
  pillFont: 14,
  // the picture in its frame
  artRadius: 24,
  artBg: 'linear-gradient(145deg, rgba(35,25,85,0.9), rgba(20,15,55,0.95))',
  artBorder: '2px solid #9D4EDD99',
  artShadow: '0 10px 30px #9D4EDD77, inset 0 1px 0 #9D4EDD66',
  artSize: 110,
  // the word and its meaning
  wordFont: 28,
  glossFont: 15,
  glossColor: '#c4a7f5',
  // the answers
  optionRadius: 12,
  optionHeight: 56,
  optionBg: 'linear-gradient(145deg, rgba(255,255,255,0.98), rgba(245,245,255,0.95))',
  optionColor: '#1e1b4b',
  optionFont: 20,
  // the speaker and the mic
  sndSize: 56,
  micSize: 64,
  // the write field and its check
  inputBorder: '2px solid #f3a9c2',
  inputRadius: 14,
  inputHeight: 48,
  checkBg: 'linear-gradient(135deg,#16a34a,#15803d)',
  // the small grey note
  noteFont: 11,
  noteColor: '#cbd5e1',
} as const;

/** The same values as CSS, for the lessons that draw their card in a string. */
export const CARD_CSS = `
.tw-card{background:${CARD.surface}!important;border:${CARD.border}!important;border-radius:${CARD.radius}px!important;box-shadow:${CARD.shadow}!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.tw-badge{background:${CARD.pillBg}!important;color:${CARD.pillColor}!important;border:0!important;border-radius:${CARD.pillRadius}px!important;padding:${CARD.pillPadding}!important;font-size:${CARD.pillFont}px!important;font-weight:900!important;box-shadow:0 4px 14px rgba(0,0,0,.25)!important}
.tw-art{background:${CARD.artBg}!important;border:${CARD.artBorder}!important;border-radius:${CARD.artRadius}px!important;box-shadow:${CARD.artShadow}!important;width:${CARD.artSize}px!important;height:${CARD.artSize}px!important}
.tw-art-blank{background:none!important;border:0!important;box-shadow:none!important;margin:${CARD.borderWidth}px!important}.tw-glyph{font-size:64px;line-height:1;display:block}
.tw-word{font-size:${CARD.wordFont}px!important}
.tw-ar{font-size:${CARD.glossFont}px!important;color:${CARD.glossColor}!important}
.tw-opt,.tw-w{background:${CARD.optionBg}!important;color:${CARD.optionColor}!important;border:0!important;border-radius:${CARD.optionRadius}px!important;min-height:${CARD.optionHeight}px!important;font-size:${CARD.optionFont}px!important;font-weight:900!important;box-shadow:0 6px 16px rgba(0,0,0,.25)!important}
.tw-snd{width:${CARD.sndSize}px!important;height:${CARD.sndSize}px!important;font-size:24px!important}
.tw-say .tw-snd{width:48px!important;height:48px!important;font-size:20px!important}
.tw-say .tw-mic{width:${CARD.micSize}px!important;height:${CARD.micSize}px!important}
.tw-input{border:${CARD.inputBorder}!important;border-radius:${CARD.inputRadius}px!important;min-height:${CARD.inputHeight}px!important;background:rgba(255,255,255,.06)!important;color:#f3e8ff!important}
.tw-input::placeholder{color:#c9a7f0!important;opacity:.85}
.tw-go{background:${CARD.checkBg}!important;color:#fff!important;border:0!important;border-radius:${CARD.inputRadius}px!important}
.tw-row.one{display:flex;justify-content:center}
.tw-row.two{display:grid;gap:${CARD.gap}px;grid-template-columns:1fr}
@media(min-width:760px){.tw-row.two{grid-template-columns:1fr 1fr;align-items:stretch;max-width:700px;margin:0 auto}}
.tw-card .tw-label{font-weight:900;font-size:18px;color:#fff;display:flex;align-items:center;gap:8px;justify-content:center}
@media(max-width:600px){.tw-card{border-radius:${CARD.radiusMobile}px!important}.tw-row.two{gap:12px}}
.tw-game{padding-top:150px!important;padding-bottom:156px!important}
@media(min-width:768px){.tw-game{padding-top:130px!important}}
.tw-hud-mid{background:transparent!important;border:0!important;box-shadow:none!important}
.tw-lesson{flex:0 0 auto!important;max-width:max-content!important;width:auto!important;display:inline-block!important;background:rgba(11,18,32,.92)!important;border:1px solid rgba(253,230,138,.4)!important;border-radius:999px!important;padding:5px 12px!important;font-size:13px!important}
.tw-hud .tw-logo{width:34px!important;height:34px!important}
${WRITE_CARD_CSS}
.tw-prompt{max-width:560px;margin:0 auto 10px;text-align:center;font-weight:900;font-size:19px;line-height:1.35;color:#fff0cf;direction:ltr;unicode-bidi:isolate}
@media(max-width:700px){.tw-prompt{font-size:17px;margin-bottom:8px}}
`;

/**
 * The same CSS as a script the player can append, kept last in the head so it
 * wins over the player's own theme however late that theme is injected.
 */
export const CARD_STYLE_SCRIPT = `
const pixaCardStyle=document.createElement('style');pixaCardStyle.id='pixa-card-tokens';
pixaCardStyle.textContent=${JSON.stringify(CARD_CSS)};
document.head.append(pixaCardStyle);
setInterval(()=>{try{document.head.append(pixaCardStyle)}catch(e){}},400);
`;
