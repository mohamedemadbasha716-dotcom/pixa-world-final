/**
 * The write card, one component for every caller.
 *
 * The letters lesson draws it as React; the lesson player draws its screens as
 * HTML strings. Both render the markup below from this file and both are styled
 * by WRITE_CARD_CSS, so the two uses cannot drift into two different cards
 * again. What differs between a caller is only what the card is about: the
 * label, the word, the picture and the icon.
 */

export const WRITE_CARD = {
  accent: '#9D4EDD',
  surface: 'linear-gradient(180deg, rgba(30,20,80,0.95) 0%, rgba(20,15,60,0.98) 100%)',
  border: '2px solid #9D4EDD66',
  shadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 40px #9D4EDD44, inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.3)',
  radius: 32,
  radiusMobile: 24,
  width: 320,
  gap: 20,
  pad: 20,
  pill: {bg: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(245,245,255,0.9))', color: '#1f2937', pad: '5px 14px', radius: 16, font: 13},
  art: {size: 110, radius: 24, bg: 'linear-gradient(145deg, rgba(35,25,85,0.9), rgba(20,15,55,0.95))', border: '2px solid #9D4EDD99', shadow: '0 10px 30px #9D4EDD77, inset 0 1px 0 #9D4EDD66'},
  word: 26,
  gloss: 15,
  glossColor: '#f472b6',
  label: 18,
  input: {height: 56, radius: 14, border: '2px solid #f3a9c2', bg: 'rgba(255,255,255,0.04)', color: '#fff', font: 20, ghost: '#c58fb0'},
  check: {height: 44, radius: 14, bg: 'linear-gradient(135deg,#58CC02,#4AA802)', color: '#f0ffe0', font: 17},
  snd: 48,
} as const;

/** The one stylesheet both callers read. */
export const WRITE_CARD_CSS = `
.wc-row{display:flex;gap:${WRITE_CARD.gap}px;justify-content:center;align-items:stretch;direction:ltr;max-width:${WRITE_CARD.width * 2 + WRITE_CARD.gap}px;margin:0 auto;width:100%;box-sizing:border-box}
.wc-card{position:relative;flex:1 1 0;min-width:0;max-width:${WRITE_CARD.width}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;box-sizing:border-box;overflow:hidden;border-radius:${WRITE_CARD.radius}px;background:${WRITE_CARD.surface};border:${WRITE_CARD.border};box-shadow:${WRITE_CARD.shadow}}
.wc-card:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%, ${WRITE_CARD.accent}33, transparent 60%);pointer-events:none}
.wc-card>*{position:relative;z-index:1}
.wc-label{display:flex;align-items:center;gap:8px;font-weight:900;font-size:${WRITE_CARD.label}px;color:#fff;line-height:1.2}
.wc-pen{width:20px;height:20px;flex:0 0 auto;fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.wc-input{width:100%;max-width:280px;height:${WRITE_CARD.input.height}px;box-sizing:border-box;border-radius:${WRITE_CARD.input.radius}px;border:${WRITE_CARD.input.border};background:${WRITE_CARD.input.bg};color:${WRITE_CARD.input.color};text-align:center;font-weight:900;font-size:${WRITE_CARD.input.font}px;outline:none;direction:ltr}
.wc-input::placeholder{color:${WRITE_CARD.input.ghost};opacity:.8;font-weight:900}
.wc-input.ok{border-color:#58CC02}
.wc-input.wrong{border-color:#ef4444}
.wc-go{width:100%;max-width:280px;height:${WRITE_CARD.check.height}px;border:0;border-radius:${WRITE_CARD.check.radius}px;background:${WRITE_CARD.check.bg};color:${WRITE_CARD.check.color};font-weight:900;font-size:${WRITE_CARD.check.font}px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;box-shadow:0 6px 20px rgba(88,204,2,.35)}
.wc-go:disabled{opacity:.6;cursor:default}
.wc-pill{background:${WRITE_CARD.pill.bg};color:${WRITE_CARD.pill.color};border-radius:${WRITE_CARD.pill.radius}px;padding:${WRITE_CARD.pill.pad};font-size:${WRITE_CARD.pill.font}px;font-weight:900;box-shadow:0 4px 14px rgba(0,0,0,.25);text-align:center}
.wc-art{width:${WRITE_CARD.art.size}px;height:${WRITE_CARD.art.size}px;border-radius:${WRITE_CARD.art.radius}px;background:${WRITE_CARD.art.bg};border:${WRITE_CARD.art.border};box-shadow:${WRITE_CARD.art.shadow};display:grid;place-items:center;overflow:hidden;animation:wcFloat 3s ease-in-out infinite}
.wc-art img,.wc-art svg{max-width:78%;max-height:78%}
.wc-art-blank{background:none;border:0;box-shadow:none;animation:none}
@keyframes wcFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.wc-word{font-size:${WRITE_CARD.word}px;font-weight:900;color:#fff;line-height:1.1;text-shadow:0 0 20px ${WRITE_CARD.accent}aa,0 2px 6px rgba(0,0,0,.6)}
.wc-gloss{font-size:${WRITE_CARD.gloss}px;font-weight:800;color:${WRITE_CARD.glossColor};margin-top:-4px}
.wc-snd{width:${WRITE_CARD.snd}px;height:${WRITE_CARD.snd}px;border-radius:50%;border:2px solid #ffd9a0;background:radial-gradient(circle at 35% 30%,#ffc247,#f59e0b 60%,#b45309);display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 20px rgba(245,158,11,.45);color:#3b2f00;padding:0}
.wc-snd svg{width:24px;height:24px}
.wc-status{min-height:0;margin:0;font-size:13px;line-height:1.7;color:#e6edf8;text-align:center}
.wc-row.wc-solo,.wc-row.wc-solo .wc-card{max-width:448px}
@media(max-width:759px){
 .wc-row{flex-direction:column;gap:12px;max-width:none}
 .wc-write{order:2}.wc-wordcard{order:1}
 .wc-card{flex:0 0 auto;max-width:none;width:100%;border-radius:${WRITE_CARD.radiusMobile}px;gap:10px;padding:16px}
 .wc-art{width:92px;height:92px}
 .wc-word{font-size:22px}
 .wc-snd{width:44px;height:44px}
 .wc-input{height:50px}
}
`;

export const PEN_SVG = `<svg class="wc-pen" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20.5l1.3-4.3L16.5 5a2.1 2.1 0 0 1 3 3L8.3 19.2 4 20.5z"/><path d="M14.9 6.6l3 3"/></svg>`;
export const CHECK_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`;
export const SPEAKER_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.2 6.6a7.6 7.6 0 0 1 0 10.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

export type WritePairText = {
  word: string;
  gloss: string;
  pill?: string;
  label?: string;
};

/**
 * The same markup as browser JS, for the player: its screens are built inside
 * the iframe from a string, so the builder travels as source rather than as an
 * import. It is the only copy of the markup - the React component below renders
 * the same classes and is styled by the same WRITE_CARD_CSS.
 */
export const WRITE_PAIR_JS = `
var WC_PEN='${PEN_SVG}',WC_CHECK='${CHECK_SVG}',WC_SPK='${SPEAKER_SVG}';
// The phone's write stage: shuffled letter buttons the child presses to build the word, because a
// keyboard on a phone hides the card and a ghost text under a keyboard is not something a six year
// old can aim at. The letters are the word's own letters plus two decoys, shuffled once per render.
function tileBank(word){
  var letters=String(word||'').replace(/\\s/g,'').split('');
  var pool=letters.slice();
  var decoys='etaoinsrhldcumfpgwybvkxjqz'.split('');
  while(pool.length<letters.length+2){var d=decoys[Math.floor(Math.random()*decoys.length)];pool.push(d)}
  for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t}
  return pool.map(function(ch,i){return '<button type="button" class="wc-tile" data-tile="'+i+'" data-ch="'+ch+'">'+ch+'</button>'}).join('');
}
function wireTiles(root,onSubmit){
  var wrap=root.querySelector('#tw-tiles');if(!wrap)return;
  var track=wrap.querySelector('#tw-track');var check=wrap.querySelector('#tw-tile-check');
  var word=wrap.getAttribute('data-word')||'';
  var built='';
  var paint=function(){track.textContent=built;check.disabled=!built.length};
  wrap.querySelectorAll('.wc-tile').forEach(function(b){b.onclick=function(){
    if(b.disabled)return;b.disabled=true;built+=b.getAttribute('data-ch');paint();
  }});
  var undo=document.createElement('button');undo.type='button';undo.className='wc-tile wc-undo';undo.textContent='⌫';
  undo.onclick=function(){if(!built)return;var last=built.slice(-1);built=built.slice(0,-1);paint();
    var back=[].slice.call(wrap.querySelectorAll('.wc-tile[data-ch="'+last+'"]')).filter(function(b){return b.disabled});
    if(back.length)back[back.length-1].disabled=false};
  wrap.querySelector('#tw-bank').append(undo);
  check.onclick=function(){if(!built)return;onSubmit(built)};
  paint();
}
function writePairHtml(o){
  var pill=o.pill||'اسمع الكلمة واكتبها';
  var label=o.label||(/\\s/.test(String(o.word))?'اكتب الجملة':'اكتب الكلمة');
  // The whole word, faint, under the child's typing: he types over it. It used to be the first
  // letter and a dot per remaining letter, which made the child guess rather than read.
  var hint=String(o.word||'');
  // solo: the writing on its own. A card that has already introduced the word does not show the
  // word panel again - the picture, the word and its meaning belong to the card that taught them,
  // and repeating them here is what made one word read as two cards.
  var panel='<section class="wc-card wc-write">'
   +'<div class="wc-label">'+WC_PEN+'<span>'+label+'</span></div>'
   +(o.leo?'<p class="tw-leo">'+o.leo+'</p>':'')
   +'<input id="tw-in" class="wc-input'+(o.locked?' ok':'')+'" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" dir="ltr" placeholder="'+hint+'"'+(o.locked?' disabled':'')+'>'
   +'<div class="wc-tiles" id="tw-tiles" data-word="'+String(o.word||'').replace(/"/g,'&quot;')+'" aria-label="ابني الكلمة من الحروف">'
   +'<div class="wc-track" id="tw-track" aria-live="polite"></div>'
   +'<div class="wc-bank" id="tw-bank">'+tileBank(String(o.word||''))+'</div>'
   +'<button class="wc-go" id="tw-tile-check" disabled>تحقق '+WC_CHECK+'</button>'
   +'</div>'
   +'<button class="wc-go" id="tw-check" disabled>تحقق '+WC_CHECK+'</button>'
   +(o.feedback||'')
   +'</section>';
  if(o.solo)return '<div class="wc-row wc-solo">'+panel+'</div>';
  return '<div class="wc-row">'+panel
   +'<section class="wc-card wc-wordcard">'
   +'<div class="wc-pill">'+pill+'</div>'
   +(o.art?'<div class="wc-art">'+o.art+'</div>':'<div class="wc-art wc-art-blank" aria-hidden="true"></div>')
   +'<div class="wc-word" lang="en" dir="ltr">'+(o.locked?o.word:'')+'</div>'
   /* No meaning and no Arabic means a listening card: the row is omitted so the card closes up.
      Nothing here ever invents a meaning - a wrong Arabic line is worse than no line. */
   +(o.gloss?'<div class="wc-gloss">'+o.gloss+'</div>':'')
   +'<button class="wc-snd" id="tw-snd" aria-label="اسمع">'+WC_SPK+'</button>'
   +'</section></div>';
}
`;
