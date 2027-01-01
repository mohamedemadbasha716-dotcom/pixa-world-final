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
  fillTop: '#2C1C4E',
  fillMid: '#1E1340',
  fillBottom: '#160F33',
  gold: '#D2A863',
  goldBright: '#F2CE86',
  hairline: 'rgba(210,168,99,.55)',
  radius: 28,
  border: 2,
  inset: 10,
  ornament: 18,
  // type
  wordColor: '#FFFDF8',
  glossColor: '#E8C88A',
  // the speaker and the mic
  speaker: '#F89E04',
  speakerRing: '#FFD98A',
  mic: '#22AD75',
  micRing: '#9FE8C8',
  // the writing card
  chipBg: '#F8E7C2',
  chipColor: '#6B4A18',
  fieldBorder: 'rgba(210,168,99,.75)',
  fieldFill: 'rgba(255,255,255,.055)',
  ghost: 'rgba(226,214,255,.34)',   // a hint the child can actually read, still clearly not typed text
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
  boy: '/characters/boy-hello-a.webp',
  boyBlink: '/characters/boy-hello-b.webp',
  boyWave: '/characters/boy-hello-c.webp',
} as const;

/** The four corner filigrees, as one SVG drawn once and placed in each corner. */
const CORNER =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'><path d='M0 0h9a9 9 0 0 1-9 9z' fill='%23F2CE86'/></svg>\")";

export const CARD4_CSS = `
.c4{position:relative;box-sizing:border-box;width:100%;height:100%;
 /* The card can never fall back to its content: if the row's --c4h is missing (a stylesheet
    still loading, a frame without dvh), the card carries its own bound. */
 --c4h:min(520px,calc(100vh - 140px));max-height:var(--c4h);
 background:linear-gradient(180deg,${CARD4.fillTop} 0%,${CARD4.fillMid} 55%,${CARD4.fillBottom} 100%);
 border:${CARD4.border}px solid ${CARD4.gold};border-radius:${CARD4.radius}px;
 box-shadow:0 26px 60px rgba(6,3,20,.62),0 0 0 1px rgba(0,0,0,.25) inset,0 1px 0 rgba(255,255,255,.10) inset;
 display:flex;flex-direction:column;align-items:center;justify-content:flex-start;
 padding:0;overflow:hidden;color:${CARD4.wordColor}}
/* The hairline frame inset from the gold border, and the filigree in its four corners. */
.c4:before{content:'';position:absolute;inset:${CARD4.inset}px;border:1px solid ${CARD4.hairline};
 border-radius:${CARD4.radius - 10}px;pointer-events:none;z-index:1}
.c4:after{content:'';position:absolute;inset:${CARD4.inset}px;pointer-events:none;z-index:2;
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
.c4-boy{position:relative;width:100%;flex:0 0 auto;margin-top:calc(var(--c4h) * .055);display:flex;align-items:flex-end;justify-content:center;
 height:52%;min-height:0;animation:c4Idle 3.4s ease-in-out infinite;animation-delay:var(--c4phase,0s)}
.c4-boy:before{content:'';position:absolute;left:50%;top:46%;width:150%;aspect-ratio:1;transform:translate(-50%,-50%);
 border-radius:50%;background:radial-gradient(circle,rgba(242,206,134,.20),rgba(242,206,134,0) 62%);z-index:0;
 animation:c4Halo 5.2s ease-in-out infinite}
/* One figure, three frames, stacked on the same baseline: the whole body breathes together, and
   the blink and the wave swap in place. The stack is sized by the first frame, so the three
   cannot drift apart. */
.c4-fig{position:relative;height:100%;display:block;line-height:0}
.c4-boy img{position:absolute;inset:0;height:100%;width:auto;max-width:none;z-index:1;
 filter:drop-shadow(0 14px 22px rgba(0,0,0,.45));
 transform-origin:50% 92%;
 animation:c4Idle 3.4s ease-in-out infinite;animation-delay:var(--c4phase,0s)}
@keyframes c4Idle{
 0%{transform:translateY(0) rotate(-.6deg) scale(1)}
 22%{transform:translateY(-2.2%) rotate(.4deg) scale(1.012)}
 48%{transform:translateY(-.6%) rotate(1deg) scale(1.004)}
 70%{transform:translateY(-2.6%) rotate(-.2deg) scale(1.014)}
 100%{transform:translateY(0) rotate(-.6deg) scale(1)}}
@keyframes c4Halo{0%,100%{opacity:.75;transform:translate(-50%,-50%) scale(.96)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.05)}}
/* He moves even when the system asks for less motion: slower, never still. */
@media(prefers-reduced-motion:reduce){.c4-boy,.c4-boy img,.c4-boy img.f1,.c4-boy img.f2{animation-duration:6s}}
.c4-boy img:first-child{position:relative;inset:auto;display:block;
 animation:c4Idle 3.4s ease-in-out infinite var(--c4phase,0s),c4FrameA 3.6s steps(1,end) infinite var(--c4phase,0s)}
/* The blink and the wave frames are hidden in the stylesheet itself, not by their keyframes. On a
   machine with animation turned off the keyframes never run, and three frames left at opacity 1
   stack into a ghost hand, a second arm and a second sleeve edge. With this base state the static
   card is one clean figure. */
.c4-boy img.f1,.c4-boy img.f2{opacity:0}
/* One frame at a time, the whole way through. All three frames run on the same 3.6s timeline from
   the same phase, and their opacity ranges are complementary - the base frame steps aside for
   exactly the percentages a blink or a wave frame is up - so no instant of the cycle can show two
   figures, at the transition moments included. */
.c4-boy img.f1{animation:c4Idle 3.4s ease-in-out infinite var(--c4phase,0s),c4Blink 3.6s steps(1,end) infinite var(--c4phase,0s)}
.c4-boy img.f2{animation:c4Idle 3.4s ease-in-out infinite var(--c4phase,0s),c4Wave 3.6s steps(1,end) infinite var(--c4phase,0s)}
/* The wave starts almost as soon as the card does, and comes round every 3.6s: a boy who
   moves once every six seconds reads as a photograph. Each card is given its own phase, so
   two cards in a row are never in the same frame. */
@keyframes c4FrameA{0%,3%{opacity:1}4%,36%{opacity:0}37%,76%{opacity:1}77%,84%{opacity:0}85%,100%{opacity:1}}
@keyframes c4Blink{0%,76%{opacity:0}77%,84%{opacity:1}85%,100%{opacity:0}}
@keyframes c4Wave{0%,3%{opacity:0}4%,36%{opacity:1}37%,100%{opacity:0}}

.c4-word,.c4-gloss,.c4-actions{flex:0 0 auto}
.c4-word{font-weight:900;color:${CARD4.wordColor};line-height:1;letter-spacing:-.5px;}
.c4-word.c4-clamp{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden;text-overflow:ellipsis;line-height:1.06}
.c4-word{
 text-shadow:0 2px 10px rgba(0,0,0,.55);margin-top:1%}
.c4-gloss{font-weight:800;color:${CARD4.glossColor};line-height:1.3;margin-top:1.5%}
.c4-actions{display:flex;align-items:center;justify-content:center;gap:6%;
 margin-top:calc(var(--c4h) * .015);margin-bottom:calc(var(--c4h) * .04)}

/* The round buttons: his orange speaker and his green mic, each with its own
   light ring and its own glow. */
.c4-snd,.c4-mic{border:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;padding:0;
 width:17%;aspect-ratio:1;flex:0 0 auto;position:relative}
.c4-snd{background:radial-gradient(circle at 34% 26%,#FFC24A,${CARD4.speaker} 62%,#E08A00 100%);
 box-shadow:0 0 0 2px ${CARD4.speakerRing},0 10px 26px rgba(248,158,4,.45),0 0 34px rgba(248,158,4,.35)}
.c4-mic{background:radial-gradient(circle at 34% 26%,#4FD9A0,${CARD4.mic} 62%,#159463 100%);
 box-shadow:0 0 0 2px ${CARD4.micRing},0 10px 26px rgba(34,173,117,.45),0 0 34px rgba(34,173,117,.32)}
.c4-snd svg,.c4-mic svg{width:52%;height:52%;color:#fff}
.c4-snd:active,.c4-mic:active{transform:translateY(1px) scale(.97)}
/* The recording state has to read with motion off. The pulse alone is the whole difference between on
   and off, and on a machine that asks for less motion the pulse never runs - so the button looked dead.
   The static ring below is the state; the pulse is extra for the machines that play it. */
.c4-mic.on{box-shadow:0 0 0 3px ${CARD4.micRing},0 0 0 9px rgba(34,173,117,.55);animation:c4Mic 1.1s ease-in-out infinite}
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
.c4-opts{display:flex;justify-content:center;align-items:stretch;gap:3%;width:88%;margin-top:auto;margin-bottom:6%}
.c4-opt{border:1.5px solid ${CARD4.optionBorder};background:${CARD4.optionFill};color:${CARD4.optionColor};
 font-weight:900;border-radius:999px;padding:.7em 1.1em;cursor:pointer;white-space:nowrap;flex:1 1 0;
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
.c4-say .c4-boy{height:38%}
/* A sentence needs the room the illustration is standing in: on a long line the picture gives up
   height so the words keep their size and are read whole, instead of shrinking to a whisper. */
.c4.c4-tight .c4-boy{height:34%}
.c4-write .c4-check{margin-bottom:calc(var(--c4h) * .02)}
.c4-foot .tw-fb{font-size:calc(var(--c4h) * .024);line-height:1.5;padding:.4em .7em;border-radius:10px}
.c4-say .c4-actions{margin-top:1.5%;margin-bottom:1.5%}
/* The say card carries the buttons, a status line, a notice and the skip link in one column.
   Reserving their room here is what keeps the skip inside the card instead of hanging below it. */
.c4-say{padding-bottom:calc(var(--c4h) * .02)}
.c4-say .c4-actions{margin-top:.8%;margin-bottom:.8%}
.c4-say .c4-foot{margin-top:0;padding-bottom:calc(var(--c4h) * .01)}
.c4-say .tw-note{font-size:calc(var(--c4h) * .020);line-height:1.25;margin:0}
.c4-say #tw-skip{min-height:0;padding:5px 10px;font-size:calc(var(--c4h) * .022)}
.c4-say .c4-snd,.c4-say .c4-mic{width:calc(var(--c4h) * .150)}
/* The choosing card has no word to show, so the figure fills the band the buttons leave. */
.c4-choose .c4-boy{height:60%}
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
.c4-row>.c4{width:calc(var(--c4h) / 1.447);height:var(--c4h)}
.c4-word{font-size:calc(var(--c4h) * .092)}
.c4-gloss{font-size:calc(var(--c4h) * .062)}
.c4-context{font-size:calc(var(--c4h) * .036);line-height:1.25;color:rgba(226,214,255,.72);margin-top:1%;max-width:92%;margin-inline:auto}
.c4-chip{font-size:calc(var(--c4h) * .030)}
.c4-field{font-size:calc(var(--c4h) * .062)}
.c4-field .c4-ghost{font-size:calc(var(--c4h) * .062)}
.c4-check{font-size:calc(var(--c4h) * .034);min-height:calc(var(--c4h) * .085)}
.c4-opt{font-size:calc(var(--c4h) * .040);min-height:calc(var(--c4h) * .085)}
.c4-foot .c4-status{font-size:calc(var(--c4h) * .028)}
.c4-note{font-size:calc(var(--c4h) * .019)}
.c4-skip{font-size:calc(var(--c4h) * .026)}
.c4-status{font-size:calc(var(--c4h) * .026);max-width:88%}
.c4-snd,.c4-mic{width:calc(var(--c4h) * .169)}
@media(max-width:759px){
 .c4-row{--c4h:min(460px,calc(100dvh - 190px));flex-direction:column;align-items:center;gap:12px}
 /* Two cards cannot stack inside a phone frame: 2 x the card height is taller than the screen, and the
    row does not scroll, so the check button ended up below the fold with no way to reach it. On the
    write screen the reference card is redundant - the word is already the ghost inside the field. */
 .c4-row-pair>.c4:not(.c4-write){display:none}
 .c4-row>.c4{width:calc(var(--c4h) / 1.447);height:var(--c4h)}
}
`;

/* ---- The builders --------------------------------------------------------
   The player builds its screens as strings inside the iframe, so the card
   travels as source, the way the write pair already does. One builder per card,
   and one pair builder that puts card 1 and the writing card side by side, so
   the left card of the pair cannot drift away from card 1. */
export const CARD4_JS = `
var C4_BOY='${CARD4.boy}',C4_BOY_B='${CARD4.boyBlink}',C4_BOY_C='${CARD4.boyWave}';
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
 try{
  var card=document.querySelector('.c4');if(!card)return;
  var row=card.parentElement;if(!row||row.className.indexOf('c4-row')<0)return;
  var host=row.parentElement;if(!host)return;
  var hr=host.getBoundingClientRect();var cs=getComputedStyle(host);
  var top=hr.top+(parseFloat(cs.paddingTop)||0),bottom=hr.bottom-(parseFloat(cs.paddingBottom)||0);
  var rr0=row.getBoundingClientRect();
  [].forEach.call(host.children,function(ch){
   if(ch===row)return;var r=ch.getBoundingClientRect();if(!r.height)return;
   if(r.bottom<=rr0.top+1&&r.bottom>top)top=r.bottom;
   if(r.top>=rr0.bottom-1&&r.top<bottom)bottom=r.top;
  });
  if(bottom-top<120)return;
  var margin=Math.max(6,Math.round((bottom-top)*.02));
  var avail=bottom-top-margin*2;
  var h=Math.min(520,avail);
  row.style.setProperty('--c4h',h+'px');
  [].forEach.call(row.querySelectorAll('.c4'),function(c){c.style.setProperty('--c4h',h+'px')});
  var rr=row.getBoundingClientRect();
  row.dataset.c4dy=String(Math.round(top+margin+(avail-h)/2-rr.top));
  c4Sheet();
  if(!window.__c4fitOn){window.__c4fitOn=1;window.addEventListener('resize',function(){c4Fit();c4FitText()});window.addEventListener('orientationchange',function(){setTimeout(c4Fit,120)})}
 }catch(e){}
}
function c4Sheet(){try{var vv=window.visualViewport;if(!vv)return;var apply=function(){try{var row=document.querySelector('.c4-row');if(!row)return;var card=document.querySelector('.c4-write');var lift=0;if(card){var r=card.getBoundingClientRect();var visible=vv.height+vv.offsetTop;var hidden=window.innerHeight-visible;if(hidden>60){var over=r.bottom-(visible-8);if(over>0)lift=over}}var dy=parseInt(row.dataset.c4dy||'0',10)||0;row.style.setProperty('--c4shift',Math.round(dy-lift)+'px')}catch(e){}};vv.addEventListener('resize',apply);vv.addEventListener('scroll',apply);setTimeout(apply,0)}catch(e){}}
/* The boy's frames come after the card: show the card's shape, then fill it in. */
function c4Skeleton(){try{var fig=document.querySelector('.c4-boy');if(!fig)return;var imgs=fig.querySelectorAll('img');if(!imgs.length)return;var first=imgs[0];if(first.complete){fig.classList.remove('c4-wait');return}fig.classList.add('c4-wait');first.addEventListener('load',function(){fig.classList.remove('c4-wait')},{once:true});first.addEventListener('error',function(){fig.classList.remove('c4-wait')},{once:true})}catch(e){}}
function c4Boy(phase){var ph=(phase==null?0:phase);var st=ph?' style="--c4phase:'+ph+'s"':'';if(!C4_BOY)return '<div class="c4-boy" data-empty="1"'+st+'></div>';return '<div class="c4-boy"'+st+'><span class="c4-fig"><img src="'+C4_BOY+'" alt="" draggable="false">'+'<img class="f f1" src="'+C4_BOY_B+'" alt="" draggable="false">'+'<img class="f f2" src="'+C4_BOY_C+'" alt="" draggable="false"></span></div>'}
function c4WordCard(o){
  o=o||{};
  var acts='<button class="c4-snd" id="tw-snd" aria-label="اسمع">'+C4_SPK+'</button>';
  if(o.mic)acts+='<button class="c4-mic" id="tw-mic" aria-label="ابدأ المايك">'+C4_MIC+'</button>';
  var opts='';
  if(o.options&&o.options.length)opts='<div class="c4-opts">'+o.options.map(function(x){return '<button class="c4-opt" data-opt="'+x+'" lang="en">'+x+'</button>'}).join('')+'</div>';
  var kind=o.options&&o.options.length?'choose':(o.mic?'say':'word');
  var ph=(o.phase==null?-((String(o.word||'').charCodeAt(0)||0)%9)*0.4:o.phase);
  return '<div class="c4'+(o.cls?' '+o.cls:'')+'" data-card="'+kind+'">'+c4Boy(ph)
   +(o.withWord?'<div class="c4-word" lang="en" dir="ltr">'+o.word+'</div>':'')
   +(o.gloss?'<div class="c4-gloss" dir="rtl">'+o.gloss+'</div>':'')
   // A word card that came from a sentence keeps the sentence in view as context, so the child
   // sees where the word lives - but the answer stays the word.
   +(o.context?'<div class="c4-context" dir="ltr" lang="en">'+o.context+'</div>':'')
   +(opts||('<div class="c4-actions">'+acts+'</div>'))
   +(o.extra||'')
   +'</div>';
}
function c4WriteCard(o){
  o=o||{};
  // A sentence is not a word: the card asks for what it is actually asking for, so a child reading
  // «اكتب الكلمة» over a fifteen-word sentence is not told to do something impossible.
  var label=/\s/.test(String(o.word||'').trim())?'اكتب الجملة':'اكتب الكلمة';
  return '<div class="c4 c4-write" data-card="write">'
   +'<div class="c4-chip">'+label+'</div>'
   // The answer used to sit inside the writing box as a faint ghost: unreadable as a hint and, when
   // it was readable, the answer itself sitting where the child is meant to write. It is gone; the
   // card already prints the sentence on the panel beside it.
   +'<div class="c4-field" id="c4-field">'
   +'<input id="tw-in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" dir="ltr" aria-label="'+label+'"'+(o.locked?' disabled':'')+'></div>'
   +'<button class="c4-check" id="tw-check" disabled>تحقق '+C4_CHECK+'</button>'
   +'<div class="c4-foot">'+(o.feedback||'')+'<button class="c4-skip" id="tw-wskip" hidden>تخطّي التدريب، من غير نقاط</button></div>'
   +'</div>';
}
function c4Pair(o){
  o=o||{};
  setTimeout(c4Fit,0);setTimeout(c4FitText,0);setTimeout(c4Skeleton,0);
  return '<div class="c4-row c4-row-pair">'+c4WordCard({word:o.word,gloss:o.gloss,context:o.context,withWord:true})+c4WriteCard({word:o.word,locked:o.locked,feedback:o.feedback})+'</div>';
}

/* A sentence is one thing to read, so it has to fit the panel it is printed on. The card's height
   is measured by c4Fit; the type inside it is not. This shrinks the line until it fits, stops at a
   floor that stays readable, and only then shortens what is shown with an ellipsis - a card that
   clips the last words of a sentence teaches a child the wrong sentence. */
function c4FitText(){
 try{
  [].forEach.call(document.querySelectorAll('.c4'),function(card){
   var w=card.querySelector('.c4-word');if(!w)return;
   if(!w.getAttribute('data-c4base')){w.setAttribute('data-c4base',String(parseFloat(getComputedStyle(w).fontSize)||0))}
   var base=parseFloat(w.getAttribute('data-c4base'))||0;if(!base)return;
   // a long line takes room from the picture first, so the words keep their size
   if(String(w.textContent||'').trim().length>26){card.classList.add('c4-tight')}else{card.classList.remove('c4-tight')}
   var floor=Math.max(15,Math.round(base*.42));
   w.classList.remove('c4-clamp');w.style.fontSize='';
   var guard=0,size=base;
   while(card.scrollHeight>card.clientHeight+1&&size>floor&&guard++<90){size-=1;w.style.fontSize=size+'px'}
   // the meaning is part of the card, not a footnote: if the card still does not fit, the gloss
   // gives up size before anything is cut, and only then does it show fewer lines.
   var gl=card.querySelector('.c4-gloss');
   if(gl&&card.scrollHeight>card.clientHeight+1){
    if(!gl.getAttribute('data-c4base')){gl.setAttribute('data-c4base',String(parseFloat(getComputedStyle(gl).fontSize)||0))}
    var gbase=parseFloat(gl.getAttribute('data-c4base'))||0, gfloor=Math.max(11,Math.round(gbase*.62)), gsize=gbase, guard2=0;
    while(card.scrollHeight>card.clientHeight+1&&gsize>gfloor&&guard2++<40){gsize-=1;gl.style.fontSize=gsize+'px'}
    if(card.scrollHeight>card.clientHeight+1){gl.style.display='-webkit-box';gl.style.webkitBoxOrient='vertical';gl.style.overflow='hidden'}
   }
   // the skip link sits in the card's footer; if it hangs below the card's own box, the card is
   // overflowing even when its scroll height says otherwise, so the same shrink applies.
   var sk=card.querySelector('#tw-skip,#tw-wskip');
   if(sk){
    var guard3=0, gsize3=parseFloat(getComputedStyle(gl||w).fontSize)||base;
    while(sk.getBoundingClientRect().bottom>card.getBoundingClientRect().bottom+1&&gsize3>Math.max(11,Math.round(base*.42))&&guard3++<60){
      gsize3-=1;
      if(gl) gl.style.fontSize=gsize3+'px'; else w.style.fontSize=gsize3+'px';
    }
   }
   if(card.scrollHeight>card.clientHeight+1){
    // still too tall at the readable floor: show fewer lines rather than clipping words mid-line
    w.classList.add('c4-clamp');
    for(var n=5;n>=1&&card.scrollHeight>card.clientHeight+1;n--){w.style.webkitLineClamp=String(n)}
   }
  });
 }catch(e){}
}
try{window.c4Fit=c4Fit;window.c4FitText=c4FitText}catch(e){}
function c4Single(o){setTimeout(c4Fit,0);setTimeout(c4FitText,0);setTimeout(c4Skeleton,0);return '<div class="c4-row">'+c4WordCard(o)+'</div>'}
`;
