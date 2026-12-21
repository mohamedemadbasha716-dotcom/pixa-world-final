/**
 * The card, in one place.
 *
 * These are the letters lesson's own values, read off its card rather than
 * chosen: the deep violet panel, the soft white frame around the picture, the
 * white pill tight to its text, and the word buttons with a moderate corner.
 * Every lesson that draws a card reads from here, so the two cannot drift into
 * two different purples again.
 */
export const CARD = {
  // the panel
  surface: 'rgba(20,15,55,0.82)',
  blur: 'blur(24px) saturate(160%)',
  borderColor: 'rgba(255,255,255,0.22)',
  borderWidth: 2,
  radius: 24,
  shadow: '0 20px 60px rgba(0,0,0,.5)',
  // the pill: white, tight to its text
  pillBg: 'linear-gradient(135deg, rgba(255,255,255,.95), rgba(245,245,255,.9))',
  pillColor: '#1f2937',
  pillPadding: '6px 16px',
  pillRadius: 16,
  pillFont: 14,
  // the picture in its frame
  artRadius: 19,
  artBg: 'rgba(255,255,255,.10)',
  artBorder: 'rgba(255,255,255,.18)',
  artInner: 'inset 0 1px 0 rgba(255,255,255,.18)',
  artSize: 110,
  // the word and its meaning
  wordFont: 30,
  glossFont: 18,
  glossColor: '#f7c95c',
  // the answer buttons
  optionRadius: 12,
  optionHeight: 56,
  optionBg: 'linear-gradient(145deg, rgba(255,255,255,0.98), rgba(245,245,255,0.95))',
  optionColor: '#1e1b4b',
  optionFont: 20,
  // the small grey note
  noteFont: 11,
  noteColor: '#cbd5e1',
} as const;

/** The same values as CSS, for the lessons that draw their card in a string. */
export const CARD_CSS = `
.tw-card{background:${CARD.surface}!important;border:${CARD.borderWidth}px solid ${CARD.borderColor}!important;border-radius:${CARD.radius}px!important;box-shadow:${CARD.shadow}!important;backdrop-filter:${CARD.blur}!important;-webkit-backdrop-filter:${CARD.blur}!important}
.tw-badge{background:${CARD.pillBg}!important;color:${CARD.pillColor}!important;border:0!important;border-radius:${CARD.pillRadius}px!important;padding:${CARD.pillPadding}!important;font-size:${CARD.pillFont}px!important;font-weight:900!important;box-shadow:0 4px 14px rgba(0,0,0,.25)!important}
.tw-art{background:${CARD.artBg}!important;border:1px solid ${CARD.artBorder}!important;border-radius:${CARD.artRadius}px!important;box-shadow:${CARD.artInner}!important;width:${CARD.artSize}px!important;height:${CARD.artSize}px!important}
.tw-word{font-size:${CARD.wordFont}px!important}
.tw-ar{font-size:${CARD.glossFont}px!important;color:${CARD.glossColor}!important}
.tw-opt,.tw-w{background:${CARD.optionBg}!important;color:${CARD.optionColor}!important;border:0!important;border-radius:${CARD.optionRadius}px!important;min-height:${CARD.optionHeight}px!important;font-size:${CARD.optionFont}px!important;font-weight:900!important;box-shadow:0 6px 16px rgba(0,0,0,.25)!important}
.tw-note{font-size:${CARD.noteFont}px!important;color:${CARD.noteColor}!important}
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
