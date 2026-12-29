/**
 * The card family the owner drew, in one place.
 *
 * Four cards, one frame: the word card, the writing card, the choosing card and
 * the saying card. He drew them for «Hello» and sent them stage by stage, so the
 * values below are read off his four images rather than chosen here: the deep
 * indigo fill and its gradient, the thin gold border, the hairline frame inset
 * from it, the small gold filigree in each corner, the cream chip, the gold
 * dashed field, the orange speaker, the green check and the green mic.
 *
 * Nothing else belongs on these cards. No badge across the top, no extra button,
 * no second frame: he has been handed his own design back with additions before,
 * and the additions are what he objected to.
 *
 * Sizes are given against a card 360px wide and 520px tall - the proportion he
 * drew, 293x424 inside a 1280 frame - and scale with the card's own width so the
 * frame keeps its shape at every screen size.
 */

export const CARD4 = {
  // the panel: sampled from the middle of his card, away from the art
  // A frosted panel over the classroom, warm rather than violet: the room's gold and wood show
  // through it, and the glow stops being the loudest thing on the screen.
  // A pale veil over the room at the top, deepening at the bottom so the white word and the
  // gold gloss keep their contrast. Two veils rather than one gradient, so the pale top does
  // not slide into a grey band across the middle.
  /* His fixed card: a deep violet panel, nearly black at the bottom, and a thin warm gold frame
     with a darker inner edge. Sampled from the reference he sent again on 28 Dec. */
  fillTop: '#32214d',
  fillMid: '#281944',
  fillBottom: '#221539',
  gold: '#bc955e',
  goldBright: '#d9b184',
  hairline: '#8f633e',
  radius: 14,
  border: 3,
  inset: 2,
  ornament: 18,
  // type
  wordColor: '#fff0d4',
  glossColor: '#bc9a74',
  // the speaker and the mic
  speaker: '#f3c15a',
  speakerRing: '#ffeaa9',
  mic: '#51a885',
  micRing: 'rgba(255,255,255,.30)',
  // the writing card
  chipBg: '#F8E7C2',
  chipColor: '#6B4A18',
  fieldBorder: 'rgba(210,168,99,.75)',
  fieldFill: 'rgba(255,255,255,.055)',
  ghost: 'rgba(255,255,255,.09)',
  checkBg: '#3FBF44',
  checkEdge: '#2E9A33',
  // the choosing card
  optionBorder: 'rgba(210,168,99,.55)',
  optionFill: 'rgba(255,255,255,.055)',
  optionColor: '#FFFFFF',
  // the boy
  // His boy, generated from his own two mocks: one full figure, and two frames of the same
  // figure that hold the pose - a blink and the waving hand a little higher. The three are
  // the same size and sit on the same baseline, so swapping them cannot make him jump.
  boy: '/characters/card/boy-hello-a.webp',
  boyBlink: '/characters/card/boy-hello-b.webp',
  boyWave: '/characters/card/boy-hello-c.webp',
  // The same figure, holding a book out, and writing: the gesture is the word.
  boyBookA: '/characters/card/boy-book-a.webp',
  boyBookB: '/characters/card/boy-book-b.webp',
  boyPenA: '/characters/card/boy-pen-a.webp',
  boyPenB: '/characters/card/boy-pen-b.webp',
  // Eight poses of the same arm, low to high: the wave is a stepped sequence, not two
  // pictures fading into each other.
  wave: ['/characters/card/boy-wave-2.webp','/characters/card/boy-wave-1.webp','/characters/card/boy-wave-3.webp',
    '/characters/card/boy-wave-4.webp','/characters/card/boy-wave-5.webp','/characters/card/boy-wave-6.webp',
    '/characters/card/boy-wave-7.webp','/characters/card/boy-wave-8.webp'],
  // The closed eyes, cut to the eye band only, so a blink can happen without touching the arm.
  blinkEyes: '/characters/card/boy-blink-eyes.webp',
} as const;

/** The four corner filigrees, as one SVG drawn once and placed in each corner. */
const CORNER =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M1.6 22.4V9.2A7.6 7.6 0 0 1 9.2 1.6H22.4' fill='none' stroke='%23bc955e' stroke-width='2.1' stroke-linecap='round'/><circle cx='6.4' cy='6.4' r='2.5' fill='%23bc955e'/></svg>\")";

export const CARD4_CSS = `
.c4{position:relative;box-sizing:border-box;width:100%;height:100%;
 /* The card can never fall back to its content: if the row's --c4h is missing (a stylesheet
    still loading, a frame without dvh), the card carries its own bound. */
 --c4h:min(520px,calc(100vh - 140px));max-height:var(--c4h);
 background:linear-gradient(180deg,${CARD4.fillTop} 0%,${CARD4.fillMid} 58%,${CARD4.fillBottom} 100%);
 border:${CARD4.border}px solid ${CARD4.gold};border-radius:calc(var(--c4h) * .033);
 box-shadow:0 24px 54px rgba(6,3,16,.55),0 0 0 1px ${CARD4.hairline} inset;
 display:flex;flex-direction:column;align-items:center;justify-content:flex-start;
 padding:0;overflow:hidden;color:${CARD4.wordColor}}
/* The hairline frame inset from the gold border, and the filigree in its four corners. */
.c4:before{content:'';position:absolute;inset:0;border:1px solid ${CARD4.hairline};
 border-radius:inherit;pointer-events:none;z-index:1}
.c4:after{content:'';position:absolute;inset:${CARD4.inset + 4}px;pointer-events:none;z-index:2;
 background-image:${CORNER},${CORNER},${CORNER},${CORNER};
 background-repeat:no-repeat;
 background-size:${CARD4.ornament}px ${CARD4.ornament}px;
 background-position:0 0,100% 0,0 100%,100% 100%}
.c4-corner-r{transform:scaleX(-1)}
.c4>*{position:relative;z-index:3}
/* The card arrives on a spring: it overshoots a little and settles, rather than sliding for a
   fixed time. */
.c4{animation:c4In .52s cubic-bezier(.34,1.56,.64,1) both}
@keyframes c4In{0%{transform:scale(.94);opacity:0}62%{transform:scale(1.015);opacity:1}100%{transform:scale(1)}}
.c4-check,.c4-opt,.c4-snd,.c4-mic{transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .16s ease}
.c4-hit{transform:scale(.93);filter:brightness(1.18)}
/* While the three frames are still coming, the card shows its shape instead of an empty hole. */
.c4-boy.c4-wait .c4-fig{opacity:0}
.c4-boy.c4-wait:after{content:'';position:absolute;left:50%;top:50%;width:44%;height:58%;transform:translate(-50%,-50%);
 border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));
 animation:c4Shimmer 1.4s ease-in-out infinite}
@keyframes c4Shimmer{0%,100%{opacity:.45}50%{opacity:.9}}

/* The boy: large in the upper half, and never still. One flat render is all the
   app has of him, so the life comes from the whole figure - a slow breath, a
   sway, and a bob timed against it - plus the light behind him. */
/* The card keeps air above the head and below the button at every size: a twentieth of the card's
   height each, so a short screen shrinks the figure rather than pressing it against the gold. */
/* He is a bust: head, shoulders and chest, filling the top of the card. The frames are the same
   full-body renders, cropped by the container rather than rescaled, so the figure keeps its
   proportions and the crop does the work his reference asks for. */
/* His box is wider than the card and hangs off both sides, so its own edges are clipped away by
   the card instead of landing inside the panel. The figure inside keeps exactly the width it had:
   57.333% of the wide box is the 86% of the card it was, so he is neither bigger nor smaller. */
/* His box is wider than the card and never clips him: its own side edges are cut away by the card,
   which is where the rounded corners need a clip anyway. No mask, no clip-path and no filter
   anywhere on this figure or between it and the card - a mask is what made the compositor tile
   the figure, and a tile edge is a straight line that shows on some GPUs and never here. The chest
   is faded by a plain overlay instead (.c4-fade). */
.c4-boy{position:relative;width:150%;flex:0 0 auto;margin-top:0;margin-left:-25%;margin-right:-25%;display:block;
 height:57%;min-height:0;overflow:visible;pointer-events:none}
/* One figure, three frames, stacked on the same baseline: the whole body breathes together, and
   the blink and the wave swap in place. The stack is sized by the first frame, so the three
   cannot drift apart. */
/* The figure scales with the card: 57.333% of the wide box is 86% of the card's inner width, and
   the box is square, so cover fills its width exactly and crops nothing horizontally. */
.c4-fig{position:absolute;left:50%;top:0;transform:translateX(-50%);width:57.333%;height:100%;display:block;line-height:0}
.c4-boy img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;
 max-width:none;z-index:1;transform-origin:50% 40%}
/* The chest dissolves into the panel instead of being cut off. A plain overlay in the panel's own
   colour - rgb(40,25,68) is CARD4.fillMid, the panel exactly at the figure's bottom - so it is
   static CSS with no mask, no tiling and no compositor edge, and it holds on a machine with
   animation turned off. */
.c4-fade{position:absolute;left:0;right:0;bottom:0;height:22%;z-index:2;pointer-events:none;
 background:linear-gradient(to bottom,rgba(40,25,68,0) 0%,rgb(40,25,68) 100%)}
/* One image, always visible. The gesture swaps that single element's src, so nothing here hides
   or stacks a frame: there is no second element that could ever be composited over him, and a
   machine with animation turned off still has him on the card. */
.c4-boy .c4-fig img.w{opacity:1;z-index:1}
/* Each card gets its own phase, so two cards in a row are never in the same frame. The
   steps() timing above is what makes a step a cut: with a linear curve every pose faded out
   over its own eighty-five milliseconds and the boy strobed. */

.c4-word,.c4-gloss,.c4-actions{flex:0 0 auto}
.c4-word{font-weight:900;color:${CARD4.wordColor};line-height:1;letter-spacing:-.5px;
 margin-top:calc(var(--c4h) * .045)}
.c4-gloss{font-weight:800;color:${CARD4.glossColor};line-height:1.35;margin-top:calc(var(--c4h) * .022);padding-bottom:.5%;
 flex:0 0 auto;min-height:calc(var(--c4h) * .05);display:flex;align-items:center;justify-content:center}
.c4-actions{display:flex;align-items:center;justify-content:center;gap:calc(var(--c4h) * .038);
 margin-top:auto;margin-bottom:calc(var(--c4h) * .062)}

/* The round buttons: his orange speaker and his green mic, each with its own
   light ring and its own glow. */
.c4-snd,.c4-mic{border:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;padding:0;
 width:calc(var(--c4h) * .124);aspect-ratio:1;flex:0 0 auto;position:relative}
.c4-snd{background:radial-gradient(circle at 40% 32%,#fff8de,${CARD4.speakerRing} 46%,${CARD4.speaker} 100%);
 box-shadow:0 0 0 2px rgba(255,234,169,.45),0 8px 18px rgba(0,0,0,.35)}
.c4-mic{background:radial-gradient(circle at 36% 30%,#6cc7a4,${CARD4.mic} 58%,#3f8f70 100%);
 box-shadow:0 0 0 2px ${CARD4.micRing},0 8px 18px rgba(0,0,0,.32)}
.c4-snd svg{width:50%;height:50%;color:#7a5a1f}
.c4-mic svg{width:50%;height:50%;color:#fff}
.c4-snd:active,.c4-mic:active{transform:translateY(1px) scale(.97)}
.c4-mic.on{animation:c4Mic 1.1s ease-in-out infinite}
@keyframes c4Mic{0%,100%{box-shadow:0 0 0 2px ${CARD4.micRing},0 0 0 0 rgba(34,173,117,.55)}50%{box-shadow:0 0 0 2px ${CARD4.micRing},0 0 0 14px rgba(34,173,117,0)}}

/* The pair: one card height, one card width, the two bottoms on one line. */
.c4-pair{display:flex;align-items:stretch;justify-content:center;gap:22px;width:100%}
.c4-pair>.c4{flex:0 0 auto}
.c4-write{justify-content:flex-start}
.c4-chip{margin-top:8%;background:${CARD4.chipBg};color:${CARD4.chipColor};font-weight:900;
 border-radius:999px;padding:.55em 1.1em;box-shadow:0 4px 12px rgba(0,0,0,.25)}
.c4-field{width:76%;flex:1 1 auto;margin-top:calc(var(--c4h) * .04);margin-bottom:calc(var(--c4h) * .03);min-height:22%;border:2px dashed ${CARD4.fieldBorder};
 border-radius:16px;background:${CARD4.fieldFill};display:flex;align-items:center;justify-content:center;position:relative}
.c4-field input{width:100%;height:100%;background:none;border:0;outline:none;text-align:center;
 font-weight:900;color:#fff;letter-spacing:.06em;padding:0 .2em;box-sizing:border-box;position:relative;z-index:2}
.c4-field .c4-ghost{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
 font-weight:900;color:${CARD4.ghost};letter-spacing:.06em;pointer-events:none;z-index:1}
.c4-field.ok{border-color:${CARD4.checkBg}}
.c4-field.wrong{border-color:#ef4444}
.c4-check{margin-top:0;margin-bottom:calc(var(--c4h) * .04);border:0;border-radius:999px;background:${CARD4.checkBg};
 color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;gap:.4em;
 box-shadow:0 6px 0 ${CARD4.checkEdge},0 10px 22px rgba(63,191,68,.35);cursor:pointer;padding:.55em 1.4em}
.c4-check:disabled{opacity:.45;box-shadow:none;cursor:default}
.c4-check:active:not(:disabled){transform:translateY(2px);box-shadow:0 3px 0 ${CARD4.checkEdge}}

/* The choosing card: his three buttons along the bottom, gold hairline, no fill
   loud enough to pull the eye off the word. */
.c4-opts{display:flex;justify-content:center;align-items:stretch;gap:3.5%;width:80%;margin-top:auto;margin-bottom:11%}
.c4-opt{border:1.5px solid ${CARD4.optionBorder};background:${CARD4.optionFill};color:${CARD4.optionColor};
 font-weight:900;border-radius:999px;padding:.6em .45em;cursor:pointer;white-space:nowrap;flex:1 1 0;min-width:0;
 display:flex;align-items:center;justify-content:center;
 box-shadow:0 4px 0 rgba(0,0,0,.28),0 8px 18px rgba(0,0,0,.22)}
.c4-opt:active{transform:translateY(1px)}
.c4-opt.ok{border-color:${CARD4.checkBg};background:rgba(63,191,68,.22)}
.c4-opt.no{border-color:#ef4444;background:rgba(239,68,68,.18)}

.c4-status{margin:.6em 0 0;text-align:center;line-height:1.4;color:#EADFC8;min-height:0}
/* The foot of the card: the line that tells him what to do, the disclosure and
   the way out. Inside the gold frame, under the buttons, small and quiet. */
.c4-foot{margin-top:auto;width:100%;padding:0 6% 4%;box-sizing:border-box;display:flex;flex-direction:column;
 align-items:center;gap:0;text-align:center;z-index:4}
.c4-foot .c4-status{margin:0;max-width:100%}
.c4-note{font-size:calc(var(--c4h) * .019);color:rgba(255,255,255,.5);line-height:1.45;margin:0;max-width:100%}
.c4-skip{background:none;border:0;color:rgba(248,231,194,.8);font:inherit;font-weight:800;
 text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:.3em .5em;margin-top:.1em}
.c4-skip:hover,.c4-skip:focus-visible{color:#F8E7C2}
/* The saying card carries four lines under the buttons, so the figure gives them room,
   and the buttons sit closer to the word. */
.c4-say .c4-boy{height:42%}
.c4-write .c4-check{margin-bottom:calc(var(--c4h) * .02)}
.c4-gloss-w{margin-top:1.5%;min-height:calc(var(--c4h) * .05);font-size:calc(var(--c4h) * .050)}
.c4-foot .tw-fb{font-size:calc(var(--c4h) * .024);line-height:1.5;padding:.4em .7em;border-radius:10px}
.c4-say .c4-actions{margin-top:auto;margin-bottom:calc(var(--c4h) * .045)}
.c4-say .c4-snd,.c4-say .c4-mic{width:calc(var(--c4h) * .124)}
/* The choosing card carries the speaker, the meaning and the pills, so the figure gives them
   room: listen, then choose. */
.c4-choose .c4-boy{height:50%}
.c4-choose .c4-actions{margin-top:auto;margin-bottom:calc(var(--c4h) * .045)}
.c4-choose .c4-snd{width:calc(var(--c4h) * .124)}
@supports (height:100dvh){
 .c4{--c4h:min(520px,calc(100dvh - 140px))}
}
@media(max-width:759px){
 .c4-pair{flex-direction:column;gap:12px;align-items:center}
 .c4{border-radius:22px}
 .c4:before{inset:8px;border-radius:16px}
 .c4-boy{height:38%}
}
`;

/* ---- The card's own size, and the type inside it -------------------------
   One card size, set by height: 520px where there is room, less on a short
   screen, never scaled with the width of the window. The pair uses the same
   number, so the two cards of a word are the same size on every screen and
   their bottoms land on one line. */
export const CARD4_SIZE_CSS = `
/* The card's own safe area is the device's: on an installed Android app the camera and the
   home bar take real space, and the card is sized from what is left. Inside the card the gold
   border is the safe area. */
.c4-row{--c4h:min(520px,calc(100vh - 140px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)));display:flex;align-items:stretch;justify-content:center;gap:22px;width:100%;direction:ltr;
 padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);box-sizing:border-box;
 transform:translateY(var(--c4shift,0px));transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
/* dvh where it exists, vh everywhere else: with neither, the height fell back to the content and
   the card grew past the frame, which is how the saying card ended up cut off at the top. */
@supports (height:100dvh){.c4-row{--c4h:min(520px,calc(100dvh - 140px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)))}}
.c4-row>.c4{width:calc(var(--c4h) / 1.5);height:var(--c4h)}
.c4-word{font-size:calc(var(--c4h) * .086)}
.c4-gloss{font-size:calc(var(--c4h) * .058)}
.c4-chip{font-size:calc(var(--c4h) * .030)}
.c4-field{font-size:calc(var(--c4h) * .062)}
.c4-field .c4-ghost{font-size:calc(var(--c4h) * .062)}
.c4-check{font-size:calc(var(--c4h) * .034);min-height:calc(var(--c4h) * .085)}
.c4-opt{font-size:calc(var(--c4h) * .034);min-height:calc(var(--c4h) * .082)}
.c4-foot .c4-status{font-size:calc(var(--c4h) * .028)}
.c4-note{font-size:calc(var(--c4h) * .019)}
.c4-skip{font-size:calc(var(--c4h) * .026)}
.c4-status{font-size:calc(var(--c4h) * .026);max-width:88%}
.c4-snd,.c4-mic{width:calc(var(--c4h) * .124)}
@media(max-width:759px){
 .c4-row{--c4h:min(460px,calc(100dvh - 190px));flex-direction:column;align-items:center;gap:12px}
 .c4-row>.c4{width:calc(var(--c4h) / 1.5);height:var(--c4h)}
}
`;

/* ---- The builders --------------------------------------------------------
   The player builds its screens as strings inside the iframe, so the card
   travels as source, the way the write pair already does. One builder per card,
   and one pair builder that puts card 1 and the writing card side by side, so
   the left card of the pair cannot drift away from card 1. */
export const CARD4_JS = `
var C4_BOY='${CARD4.boy}',C4_BOY_B='${CARD4.boyBlink}',C4_BOY_C='${CARD4.boyWave}';
/* The movement is the word. Hello is a wave, book is holding the book out, pen is writing:
   each word gets its own frames, generated from the same figure and cut to the same height
   and baseline, so swapping the word swaps the gesture without moving him a pixel. */
var C4_WAVE=${JSON.stringify(CARD4.wave)},C4_BLINK='${CARD4.blinkEyes}';
var C4_GEST={hello:C4_WAVE,book:['${CARD4.boyBookA}','${CARD4.boyBookB}'],pen:['${CARD4.boyPenA}','${CARD4.boyPenB}']};
/* How many tries a child has had on each writing card. Module scope, because the card is
   rebuilt on every render and anything kept on the render's own state is lost with it. */
var C4_TRIES={};
var C4_SPK=${JSON.stringify('<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>')};
var C4_MIC=${JSON.stringify('<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 17v4M9 21h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>')};
var C4_CHECK=${JSON.stringify('<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')};
/* The way out of the writing card. A child who cannot type the word is not left
   on a card with no door: after three wrong tries the skip appears, quiet, under
   the button. It costs the points, which is the line he drew. */
function c4CountWrong(r){try{var t=state.lesson&&state.lesson.tasks&&state.lesson.tasks[state.index];if(!t||t.type!=='word-write')return;if(!state.c4Wrong)state.c4Wrong={};if(r&&r.correct===true){state.c4Wrong[t.id]=0;c4Buzz([10,40,18]);return}state.c4Wrong[t.id]=(state.c4Wrong[t.id]||0)+1}catch(e){}}
/* Haptics: the app installs as a PWA and Android is first, so a real short vibration is
   available there; iOS Safari ignores the call, which is why the button also pulses. */
function c4Buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms==null?12:ms)}catch(e){}}
function c4Pulse(el){if(!el)return;try{el.classList.add('c4-hit');setTimeout(function(){el.classList.remove('c4-hit')},240)}catch(e){}}
/* The write card is a sheet: when the keyboard comes up, the field, the check and the skip lift
   above it together instead of hiding underneath. */
/* The play area is not the viewport. It is the space the lesson actually has inside its own
   container: below the lesson bar, above whatever sits under the card. Both bars are measured
   here rather than assumed, because their heights change with the window. */
function c4Fit(){
 c4Hydrate();c4PoseStart();
 try{
  var card=document.querySelector('.c4');if(!card)return;
  var row=card.parentElement;if(!row||row.className.indexOf('c4-row')<0)return;
  var host=row.parentElement;if(!host)return;
  var hr=host.getBoundingClientRect();var cs=getComputedStyle(host);
  var top=hr.top+(parseFloat(cs.paddingTop)||0),bottom=hr.bottom-(parseFloat(cs.paddingBottom)||0);
  /* Measure the row where it would sit untransformed: after a first fit the row has been
     moved up, and a row that has already moved past a bar cannot tell that bar is above it. */
  var sh0=row.style.getPropertyValue('--c4shift');row.style.setProperty('transition','none');
  row.style.setProperty('--c4shift','0px');var rr0=row.getBoundingClientRect();
  row.style.setProperty('--c4shift',sh0||'0px');void row.offsetHeight;row.style.removeProperty('transition');
  [].forEach.call(host.children,function(ch){
   if(ch===row)return;var r=ch.getBoundingClientRect();if(!r.height)return;
   if(r.bottom<=rr0.top+1&&r.bottom>top)top=r.bottom;
   if(r.top>=rr0.bottom-1&&r.top<bottom)bottom=r.top;
  });
  /* The play area is the region between the lesson bar and the bottom bar, and neither is a
     sibling of the row: the bar is up in the header, the nav is outside the play container.
     The container itself is sized by the card, so measuring it chases the card's own height.
     Take the two chrome edges directly, and fall back to the container only if they are gone. */
  var steps=document.querySelector('.tw-steps');
  if(steps){var sr=steps.getBoundingClientRect();if(sr.height&&sr.bottom>0)top=sr.bottom}
  var navTop=null,navs=document.querySelectorAll('nav,footer,[class*="nav"],[class*="bar"]');
  [].forEach.call(navs,function(nv){var r=nv.getBoundingClientRect();
   if(r.height>30&&r.top>innerHeight*.55&&(navTop===null||r.top<navTop))navTop=r.top});
  if(navTop!==null&&navTop-top>120)bottom=navTop;
  if(bottom-top<120)return;
  var margin=Math.max(6,Math.round((bottom-top)*.02));
  var avail=bottom-top-margin*2;
  var h=Math.min(520,avail);
  row.style.setProperty('--c4h',h+'px');
  [].forEach.call(row.querySelectorAll('.c4'),function(c){c.style.setProperty('--c4h',h+'px')});
  var rr=row.getBoundingClientRect();
  row.dataset.c4dy=String(Math.round(top+margin+(avail-h)/2-rr.top));
  c4Sheet();
  if(!window.__c4fitOn){window.__c4fitOn=1;window.addEventListener('resize',function(){c4Fit()});window.addEventListener('orientationchange',function(){setTimeout(c4Fit,120)});
   /* The lesson bar and the bottom bar lay out after the card does, and the play area is
      whatever they leave: watch them, and measure again the moment either changes height.
      Only the bars are watched, never the row, so a fit cannot trigger another fit. */
   /* Watch the bars only. Watching the host or the card makes the fit chase its own result:
      a shorter card shortens the container, which measures a shorter play area again. */
   try{if(window.ResizeObserver){var ro=new ResizeObserver(function(){clearTimeout(window.__c4rt);window.__c4rt=setTimeout(c4Fit,70)});
    var b1=document.querySelector('.tw-steps');if(b1)ro.observe(b1);
    var b2=document.querySelector('.tw-nav,nav.tw-nav');if(b2)ro.observe(b2)}}catch(e){}
   setTimeout(c4Fit,1500);setTimeout(c4Fit,2600)}
 }catch(e){}
}
function c4Sheet(){try{var vv=window.visualViewport;if(!vv)return;var apply=function(){try{var row=document.querySelector('.c4-row');if(!row)return;var card=document.querySelector('.c4-write');var lift=0;if(card){var r=card.getBoundingClientRect();var visible=vv.height+vv.offsetTop;var hidden=window.innerHeight-visible;if(hidden>60){var over=r.bottom-(visible-8);if(over>0)lift=over}}var dy=parseInt(row.dataset.c4dy||'0',10)||0;row.style.setProperty('--c4shift',Math.round(dy-lift)+'px')}catch(e){}};vv.addEventListener('resize',apply);vv.addEventListener('scroll',apply);setTimeout(apply,0)}catch(e){}}
/* The boy's frames come after the card: show the card's shape, then fill it in. */
/* The gesture plays once, when the card arrives, and then he holds still: the poses step through
   to the last one, come back to the first, and the timer clears itself. Nothing is left running -
   no idle bob, no blink, no second pass. If the script never runs, the stylesheet still shows the
   first pose, so the boy cannot disappear on a machine with animation turned off. */
var c4PoseTimer=null;
function c4PoseStart(){try{
 var boy=document.querySelector('.c4-boy');if(!boy)return;
 if(!boy.hasAttribute('data-ready')||boy.hasAttribute('data-done')||c4PoseTimer)return;
 var img=boy.querySelector('.c4-fig img.w');if(!img)return;
 var seq=String(img.getAttribute('data-seq')||'').split('|').filter(Boolean);
 if(seq.length<2){boy.setAttribute('data-done','1');return}
 var step=0;window.__c4Pose={running:true,step:0};
 c4PoseTimer=setInterval(function(){
  var b=document.querySelector('.c4-boy');
  var im=b&&b.querySelector('.c4-fig img.w');
  if(!b||!im||!b.isConnected){clearInterval(c4PoseTimer);c4PoseTimer=null;window.__c4Pose={running:false,step:-1};return}
  step++;
  if(step>=seq.length){
   im.setAttribute('src',seq[0]);
   b.setAttribute('data-pose','0');b.setAttribute('data-done','1');
   clearInterval(c4PoseTimer);c4PoseTimer=null;window.__c4Pose={running:false,step:step};return}
  im.setAttribute('src',seq[step]);
  b.setAttribute('data-pose',String(step));
  window.__c4Pose={running:true,step:step};
 },83)}catch(e){}}
/* The gesture swaps one image's src, so every frame has to be decoded before it starts: an
   undecoded frame would be a blank instead of a pose. If a frame never decodes he holds the
   resting pose and the gesture does not run at all. */
function c4Hydrate(){try{
 var fig=document.querySelector('.c4-boy');if(!fig)return;
 if(fig.hasAttribute('data-ready'))return;
 var img=fig.querySelector('.c4-fig img.w');
 var seq=img?String(img.getAttribute('data-seq')||'').split('|').filter(Boolean):[];
 if(!img||seq.length<2){fig.setAttribute('data-ready','1');fig.setAttribute('data-done','1');return}
 var left=seq.length,failed=false,settled=false;
 var hold=function(){try{img.setAttribute('src',seq[0])}catch(e){}
  fig.setAttribute('data-pose','0');fig.setAttribute('data-done','1');fig.setAttribute('data-ready','1')};
 var settle=function(){if(settled)return;settled=true;
  if(failed){hold();return}
  fig.setAttribute('data-ready','1');c4PoseStart()};
 var one=function(ok){if(!ok)failed=true;if(--left<=0)settle()};
 for(var i=0;i<seq.length;i++){(function(u){
  var p=new Image();
  p.onload=function(){try{p.decode().then(function(){one(true)},function(){one(false)})}catch(e){one(true)}};
  p.onerror=function(){one(false)};
  try{p.src=u}catch(e){one(false)}
 })(seq[i])}
 setTimeout(function(){if(!settled){settled=true;hold()}},1500)}catch(e){}}
function c4Skeleton(){try{var fig=document.querySelector('.c4-boy');if(!fig)return;var imgs=fig.querySelectorAll('img');if(!imgs.length)return;var first=imgs[0];if(first.complete){fig.classList.remove('c4-wait');return}fig.classList.add('c4-wait');first.addEventListener('load',function(){fig.classList.remove('c4-wait')},{once:true});first.addEventListener('error',function(){fig.classList.remove('c4-wait')},{once:true})}catch(e){}}
function c4Boy(phase,frames){var ph=(phase==null?0:phase);var st=ph?' style="--c4phase:'+ph+'s"':'';
 var fr=frames&&frames.length?frames:[C4_BOY,C4_BOY_B,C4_BOY_C];
 if(!fr[0])return '<div class="c4-boy" data-empty="1"'+st+'></div>';
 /* The poses run up and back down, so the last pose meets the first and the loop has no
    jump in it. Each pose is on screen for one step and then swaps: at twelve frames a
    second the hand is moving the whole time, and nothing is ever fading. */
 var seq=fr.length>2?fr.concat(fr.slice(1,fr.length-1).reverse()):fr.slice(0,2);
 var n=seq.length;
 /* Every pose is the same figure at the same size and position, so a swap never moves him. */
 /* ONE image. The sequence travels in its data attribute and the gesture swaps its src: no
    second element exists in the card that could ever be drawn over him. */
 var imgs='<img class="w" src="'+seq[0]+'" data-seq="'+seq.join('|')+'" alt="" draggable="false">';
 /* The pose he starts on comes from the card's own phase, so two cards in a row are never in the
    same frame. The first frame is the one the stylesheet shows with no script at all. */
 return '<div class="c4-boy"'+st+' data-pose="0"><span class="c4-fig">'+imgs+'</span><div class="c4-fade"></div></div>'}
function c4WordCard(o){
  o=o||{};
  var acts='<button class="c4-snd" id="tw-snd" aria-label="اسمع">'+C4_SPK+'</button>';
  /* His card carries both round buttons: the speaker, and the mic. The mic is on every card that
     shows a word to say - the teaching card and the saying card - and not on the choosing card,
     where the choice is the answer. */
  if(o.mic||(o.word&&!o.options))acts+='<button class="c4-mic" id="tw-mic" aria-label="ابدأ المايك">'+C4_MIC+'</button>';
  var opts='';
  if(o.options&&o.options.length)opts='<div class="c4-opts">'+o.options.map(function(x){return '<button class="c4-opt" data-opt="'+x+'" lang="en">'+x+'</button>'}).join('')+'</div>';
  var kind=o.options&&o.options.length?'choose':(o.mic?'say':'word');
  var ph=(o.phase==null?-((String(o.word||'').charCodeAt(0)||0)%9)*0.4:o.phase);
  var word=o.withWord?'<div class="c4-word" lang="en" dir="ltr">'+o.word+'</div>':'';
  /* The meaning is its own element on every card, with its own box: it is never dropped and
     never squeezed, because it is the one thing on the card a child can always read. */
  var gloss='<div class="c4-gloss" dir="rtl">'+(o.gloss||'')+'</div>';
  var actsRow='<div class="c4-actions">'+acts+'</div>';
  /* On the choosing card the speaker comes first, above the meaning, then the pills: listen,
     then choose. That is the order he drew, and without it the child cannot hear the word. */
  var body=opts?(actsRow+gloss+opts):(word+gloss+actsRow);
  return '<div class="c4'+(o.cls?' '+o.cls:'')+'" data-card="'+kind+'">'+c4Boy(ph,C4_GEST[String(o.word||'').toLowerCase().replace(/[^a-z]/g,'')])
   +body
   +(o.extra||'')
   +'</div>';
}
function c4WriteCard(o){
  o=o||{};
  return '<div class="c4 c4-write" data-card="write">'
   +'<div class="c4-chip">اكتب الكلمة</div>'
   +'<div class="c4-field" id="c4-field"><span class="c4-ghost" aria-hidden="true" dir="ltr">'+(o.word||'')+'</span>'
   +'<input id="tw-in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" dir="ltr" aria-label="اكتب الكلمة"'+(o.locked?' disabled':'')+'></div>'
   +'<div class="c4-gloss c4-gloss-w" dir="rtl">'+(o.gloss||'')+'</div>'
   +'<button class="c4-check" id="tw-check" disabled>تحقق '+C4_CHECK+'</button>'
   +'<div class="c4-foot">'+(o.feedback||'')+'<button class="c4-skip" id="tw-wskip" hidden>تخطّي التدريب، من غير نقاط</button></div>'
   +'</div>';
}
function c4Pair(o){
  o=o||{};
  setTimeout(c4Fit,0);setTimeout(c4Fit,260);setTimeout(c4Fit,900);setTimeout(c4Skeleton,0);
  return '<div class="c4-row">'+c4WordCard({word:o.word,gloss:o.gloss,withWord:true})+c4WriteCard({word:o.word,gloss:o.gloss,locked:o.locked,feedback:o.feedback})+'</div>';
}
function c4Single(o){setTimeout(c4Fit,0);setTimeout(c4Fit,260);setTimeout(c4Fit,900);setTimeout(c4Skeleton,0);return '<div class="c4-row">'+c4WordCard(o)+'</div>'}
`;
