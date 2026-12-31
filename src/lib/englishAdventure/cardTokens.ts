import {WRITE_CARD_CSS} from '@/app/components/lesson/writeCardKit';
import {CARD4_CSS, CARD4_SIZE_CSS} from './cardDesign';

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

/* ---- The lesson shell ---------------------------------------------------
   One centred grid, built for both widths. Before this the game sat 150px down the page and every
   card was a 560px column floating in the dark, which on a large screen reads as a narrow strip
   with bars either side. Now the game is centred in the viewport, and on a desktop the card puts
   the picture beside the word instead of stacking everything in one narrow column. */
.tw-game{display:grid!important;place-items:center!important;min-height:100dvh!important;padding:96px 24px 118px!important;box-sizing:border-box!important}
.tw{width:100%!important;max-width:980px!important;margin:0 auto!important;justify-self:center!important;align-self:stretch!important;
 display:flex!important;flex-direction:column!important;justify-content:center!important}
.tw-row.one{display:flex!important;justify-content:center!important;width:100%!important}
.tw-row.one .tw-card{width:100%!important;max-width:448px!important;margin:0 auto!important}
/* No wide-card variant: the reference lesson's own card is max-w-md (448px) at every width and
   its inside is one centred column, badge then listen row then word then meaning then speaker then
   the button. A 900px-wide card spread the listen row to the far edge. */
@media(max-width:600px){.tw-game{padding:88px 12px 108px!important}}
/* On a phone the card must take the width it is given. As a flex child it was shrinking to its
   own content, which made a 390px screen draw a 155px strip with the text spilling out of it. */
.tw-row.one>.tw-card{flex:1 1 auto!important;min-width:0!important;max-width:448px!important}
.tw-row.one>.tw-card>.tw-word,.tw-row.one>.tw-card>.tw-ar,.tw-row.one>.tw-card>#tw-status{max-width:100%!important;overflow-wrap:anywhere!important}
@media(max-width:899px){.tw{max-width:100%!important}.tw-game{padding-left:12px!important;padding-right:12px!important}}
@media(max-width:899px){
 .tw,.tw-row,.tw-row.one{width:100%!important;max-width:100%!important;display:block!important}
 .tw-row>.tw-card,.tw-row.one>.tw-card{width:100%!important;max-width:100%!important;margin:0 auto!important;box-sizing:border-box!important}
}
/* The lesson bar spans the page. It used to sit inside the centred column, so the lesson pill and
   the way back to the map floated in the middle of the page above the card. */
.tw-hud{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:20!important;
 margin:0!important;border-radius:0!important;padding:10px max(16px,calc((100vw - 1500px)/2 + 16px))!important;
 background:linear-gradient(180deg,rgba(9,6,30,.92),rgba(9,6,30,.55))!important;
 border:0!important;border-bottom:1px solid rgba(253,230,138,.25)!important;
 backdrop-filter:blur(6px)!important;-webkit-backdrop-filter:blur(6px)!important;
 padding-top:calc(env(safe-area-inset-top,0px) + 10px)!important}
.tw-hud-mid{flex:1 1 auto!important;min-width:0!important;display:flex!important;align-items:center!important;gap:10px!important;justify-content:flex-start!important}
/* On a phone the card sits right under that bar, optically centred in what is left of the screen,
   instead of a third of the way down with an empty band above it. */
@media(max-width:899px){
 .tw-game{place-items:start center!important;padding-top:calc(env(safe-area-inset-top,0px) + 74px)!important;padding-bottom:96px!important}
}
.wc-tiles{display:none;flex-direction:column;gap:10px;width:100%;max-width:360px;margin:0 auto}
.wc-track{min-height:52px;border-bottom:3px dashed rgba(255,255,255,.35);border-radius:10px;
 display:flex;align-items:center;justify-content:center;font:900 26px/1.2 Arial;color:#fff;letter-spacing:.14em;direction:ltr}
.wc-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.wc-tile{min-width:46px;min-height:46px;border-radius:12px;border:2px solid #fff;border-bottom:4px solid #c4b5fd;
 background:#fff;color:#1e1b4b;font:900 22px Arial;cursor:pointer}
.wc-tile:disabled{opacity:.25}
.wc-undo{background:#334155;color:#fff;border-color:#475569;border-bottom-color:#1e293b}
@media(max-width:899px){.wc-tiles{display:flex}.wc-write #tw-in,.wc-write #tw-check{display:none}}
/* The write card's ghost: the whole word, faint, under the child's typing. */
#tw-in::placeholder{color:rgba(255,255,255,.30)!important;font-weight:800!important;letter-spacing:.08em!important}
.tw-art .sw{display:block;width:100%;height:100%;border-radius:${CARD.artRadius-10}px!important;box-shadow:inset 0 0 0 6px rgba(255,255,255,.55)!important}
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
.tw-game{padding-top:calc(env(safe-area-inset-top,0px) + 84px)!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 84px)!important;
 grid-template-rows:auto 1fr!important;align-content:stretch!important}
@media(min-width:768px){.tw-game{padding-top:calc(env(safe-area-inset-top,0px) + 84px)!important}}
/* The band under the bar was a 150px page padding plus a -258px margin dragging the card up out of
   its own container, so the gap changed with the card's height. The top block is the fixed HUD; the
   card container is its sibling in normal flow, and the only spacing is the bar's own margin. */
.tw-hud-mid{background:transparent!important;border:0!important;box-shadow:none!important}
.tw-lesson{flex:0 0 auto!important;max-width:max-content!important;width:auto!important;display:inline-block!important;background:rgba(11,18,32,.92)!important;border:1px solid rgba(253,230,138,.4)!important;border-radius:999px!important;padding:5px 12px!important;font-size:13px!important}
.tw-hud .tw-logo{width:34px!important;height:34px!important}
${WRITE_CARD_CSS}
.tw-prompt{max-width:560px;margin:0 auto 10px;text-align:center;font-weight:900;font-size:19px;line-height:1.35;color:#fff0cf;direction:ltr;unicode-bidi:isolate}
@media(max-width:700px){.tw-prompt{font-size:17px;margin-bottom:8px}}
/* One rule at both widths, and it is the last word in this sheet on purpose: the guide bar takes its
   own height, the card container takes what is left of the screen and centres the card in it. Auto
   centring, not a number: on a phone there is little to give away, on a wide screen the empty floor
   splits between the two sides instead of all falling below the card. */
.tw-game{grid-template-rows:auto 1fr!important;align-content:stretch!important}
.tw{display:flex!important;flex-direction:column!important;justify-content:center!important;align-self:stretch!important}

/* ---- FINAL LAYOUT, last in the sheet on purpose -------------------------------
   Everything above this line was written over several days and several of its rules carry
   !important; a rule appended after them is the only way to win without editing them all.
   The scene is the page: it covers the viewport, cropped, and nothing paints a bar over it.
   The two bars are pinned, so the card is the only thing in the flow and it centres on both
   axes. One card width on a wide screen, one card height for all three cards of a word, and
   the badge, the word and the button share one width so the stack reads as one column. */
.tw-bg{position:fixed!important;inset:0!important;z-index:0!important;pointer-events:none!important}
.tw-bg img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important}
/* Fixed to the viewport, not laid out after the app's own top bar: that bar is outside this
   section and took 92px off the top, which put the card 92px below the centre line at every size. */
.tw-game{position:fixed!important;inset:0!important;max-width:none!important;display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;height:100dvh!important;width:100vw!important;padding:0!important;margin:0!important;box-sizing:border-box!important;grid-template-rows:none!important;align-content:center!important;place-items:center!important;overflow:auto!important}
.tw-hud{position:fixed!important;top:0!important;left:0!important;right:0!important}
/* The guide sits at the foot of the frame, not under the top bar. At 58px it sat inside the
   92px header, which is z-index 20 against its 5: the line was covered and the taps landed on
   the header's dots strip. Measured on the first stage at 1280x720 - the bar at y 58 to 99,
   the header 0 to 92, elementFromPoint on the bar's centre returning SPAN.tw-dots. */
.tw-leo-bar{position:fixed!important;top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 12px)!important;left:50%!important;transform:translateX(-50%)!important;z-index:30!important;width:auto!important;max-width:min(640px,calc(100vw - 24px))!important;margin:0!important}
/* While Leo is speaking the bar lifts its border and shows a dot: a press that changes nothing on
   the screen is indistinguishable from a press that did nothing at all. */
.tw-leo-bar.on{border-color:#FFB703!important;box-shadow:0 0 0 1px #FFB70366,0 6px 18px rgba(0,0,0,.35)!important}
.tw-leo-bar.on b::after{content:'';display:inline-block;width:6px;height:6px;border-radius:999px;background:#FFB703;margin-inline-start:6px;vertical-align:middle}
.tw{width:100%!important;max-width:100%!important;margin:0 auto!important;justify-content:center!important;align-self:center!important;display:flex!important;flex-direction:column!important;align-items:center!important}
.tw-card{align-items:center!important;justify-content:center!important;text-align:center!important;gap:14px!important;min-height:420px!important;box-sizing:border-box!important}
.tw-card>.tw-badge,.tw-card>.tw-art,.tw-card>.tw-word,.tw-card>.tw-ar,.tw-card>.tw-snd,.tw-card>.tw-go,.tw-card>.tw-status{margin-left:auto!important;margin-right:auto!important}
.tw-word,.tw-ar{text-align:center!important;width:100%!important;max-width:320px!important}
.tw-badge{width:auto!important;max-width:none!important;display:inline-block!important;text-align:center!important;
 background:rgba(157,78,221,.26)!important;color:#e6d8ff!important;border:1px solid rgba(157,78,221,.45)!important;
 box-shadow:none!important;font-weight:800!important;font-size:13px!important;padding:5px 14px!important}
/* The label is a caption above the picture, not a bar: on a dark card a white pill was the
   loudest thing on the screen, so the eye landed on «اسمع الكلمة» before it landed on the word. */
.tw-go{width:100%!important;max-width:320px!important;margin-left:auto!important;margin-right:auto!important}
.tw-card .wc-row.wc-solo,.tw-card .wc-row.wc-solo .wc-card{max-width:320px!important}
@media(min-width:1100px){
 .tw-row.one .tw-card{max-width:680px!important}
 .tw-card{min-height:460px!important}
 .tw-word,.tw-ar,.tw-badge,.tw-go{max-width:360px!important}
 .tw-card .wc-row.wc-solo,.tw-card .wc-row.wc-solo .wc-card{max-width:520px!important}
}
@media(max-width:759px){.tw-card{min-height:0!important}}

`;

/**
 * The same CSS as a script the player can append, kept last in the head so it
 * wins over the player's own theme however late that theme is injected.
 */
const CARD4_ALL = CARD4_CSS + CARD4_SIZE_CSS;

export const CARD_STYLE_SCRIPT = `
const pixaCardStyle=document.createElement('style');pixaCardStyle.id='pixa-card-tokens';
pixaCardStyle.textContent=${JSON.stringify(CARD_CSS + CARD4_ALL)};
document.head.append(pixaCardStyle);
setInterval(()=>{try{document.head.append(pixaCardStyle)}catch(e){}},400);
`;
