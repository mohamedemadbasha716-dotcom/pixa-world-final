import 'server-only';

/** The unit map: the illustrated world with one point on each landmark, in curriculum
 * order. Unit 1 is open; the other eleven are visibly locked. The same fractions place
 * every point at any width and any zoom, because they are read against the picture. */
export const UNIT_POINTS=[[9.2,70],[33,66],[58,72],[74,75],[81,24],[88,55],[59,37],[54,19],[38,28],[9.2,28],[26,43],[10.4,44]] as const;
/** The same twelve units on the portrait picture he drew for the phone: the two
 * compositions are different pictures, so each carries its own fractions. */
export const UNIT_POINTS_TALL=[[18,73],[47,84],[60,74],[78,77],[83,55],[84,26],[65,38],[68,16],[46,30],[26,35],[17,41],[15,18]] as const;

export const unitMapStyles=`
.unit-map-wrap{position:relative;width:100%;aspect-ratio:1344/756;isolation:isolate;background:#162f49}
.unit-map{position:absolute;inset:0;overflow:hidden}
.unit-map-track{position:absolute;inset:0}
.unit-map-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.unit-map-art--tall{display:none}
.unit-point{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);width:58px;height:58px;min-width:0;border-radius:50%;border:3px solid #fff4d9;background:linear-gradient(140deg,#ffe6a5,#d6a85b);color:#24324c;padding:0;display:grid;place-items:center;box-shadow:0 4px 0 #926438,0 0 0 7px #ffe4a92e;filter:drop-shadow(0 4px 8px #06102ba8);cursor:pointer}
.unit-point.open{animation:unitPulse 2.8s ease-in-out infinite}
.unit-point.locked{background:linear-gradient(140deg,#3c4762,#232c44);border-color:#9aa6c4;color:#e7e2d4;box-shadow:0 4px 0 #151b2c;cursor:default;opacity:.94}
.unit-dot{font:bold 22px Arial;line-height:1;display:grid;place-items:center}
@keyframes unitPulse{0%,100%{box-shadow:0 4px 0 #926438,0 0 0 7px #ffe4a92e}50%{box-shadow:0 4px 0 #926438,0 0 0 13px #ffe4a91c}}
.unit-pan-hint{display:none}
.units-screen .lion-guide{display:none}
.units-screen .map-intro{padding:16px 5% 10px}
.units-screen .map-intro h1{font-size:28px;margin:2px 0}
.units-screen .map-progress{padding:10px 16px}
.units-back{display:inline-flex;align-items:center;gap:8px;margin:0 5% 10px;padding:10px 16px;min-height:44px;border-radius:12px;border:1px solid #8db4b5;background:#224750;color:#fff0ce;font:bold 14px Arial;cursor:pointer}
@media(max-width:700px){
 .units-screen .map-intro{padding:14px 20px 8px}
 .units-screen .map-intro h1{font-size:24px;margin:2px 0}
 .units-screen .map-intro .intro{display:none}
 .units-screen .map-progress{margin-top:6px;padding:5px 12px}
 .units-screen .map-progress strong{font-size:15px}
 .units-screen .map-intro,.units-screen .journey-bottom,.units-screen footer{display:none}
 .unit-map-wrap{aspect-ratio:auto;height:calc(100dvh - 76px);min-height:300px}
 .unit-map{position:relative;inset:auto;height:100%;overflow:hidden;display:grid;place-items:center;direction:ltr}
 .unit-map-track{position:relative;inset:auto;height:auto;width:100%;max-height:100%}
 .unit-map-art--wide{display:none}
 .unit-map-art--tall{display:block;position:relative;inset:auto;width:100%;height:auto;max-height:100%;object-fit:contain}
 .unit-point{left:var(--mx);top:var(--my);width:44px;height:44px}
 .unit-dot{font-size:16px}
 .unit-dot svg{width:20px;height:20px}
 .unit-pan-hint{display:grid;place-items:center;position:absolute;top:0;bottom:0;right:0;width:54px;background:linear-gradient(90deg,#10182f00,#10182fe0);color:#ffe4a9;pointer-events:none;animation:unitHint 1.9s ease-in-out infinite}
 .units-back{margin:0 20px 10px}
}
@keyframes unitHint{0%,100%{opacity:.45;transform:translateX(4px)}50%{opacity:1;transform:translateX(-4px)}}
@media(prefers-reduced-motion:reduce){.unit-point.open,.unit-pan-hint{animation:none}}
`;

const UNITS_JS=`const UNIT_POINTS=${JSON.stringify(UNIT_POINTS)};
const UNIT_POINTS_TALL=${JSON.stringify(UNIT_POINTS_TALL)};
const unitLockSVG='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="15" r="1.4" fill="currentColor"/></svg>';
const unitPanSVG='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function unitBottom(next){return '<section class="journey-bottom"><div class="next-stop"><div class="mini-icon">'+trainSVG+'</div><div><small>محطتك الجاية</small><h2>'+next.name+'</h2><p>'+next.goal+'</p></div><button class="primary" data-lesson="'+next.id+'">'+(progress()===5?'راجع والعب':'يلا نبدأ')+' <span>←</span></button></div><div class="finale-card"><span class="crown">♛</span><div><strong>تاج الجزيرة</strong><small>'+(progress()===5?'كمّلت دروس الخريطة الخمسة. تقدر ترجع لأي محطة.':'التحدّي الختامي جوا الدرس الخامس. كمّل الرحلة عشان تجمع التاج.')+'</small></div><span>'+(progress()===5?'✦':'◇')+'</span></div></section><footer><span>تعلم تأسيسي للأطفال · التقدّم مرتبط بحسابك</span><button class="text-button" id="about">للأهل والمعلّم</button></footer>'}
function unitPanStart(){const hint=$('.unit-pan-hint');if(hint)hint.remove()}
function unitsDone(){return lessons.length&&progress()>=lessons.length?1:0}
function renderUnits(){stopAudio();state.screen='units';state.lesson=null;main.classList.add('units-screen');document.title='Pixa World | '+UNIT_MAP_NAME;
 const next=lessons.find(l=>!saved.done.includes(l.id))||lessons[0];
 const points=UNIT_POINTS.map((p,i)=>{const open=i===0||(lessons[i]&&lessons.slice(0,i).every(l=>saved.done.includes(l.id)));const q=UNIT_POINTS_TALL[i];return '<button type="button" class="unit-point '+(open?'open':'locked')+'" style="--x:'+p[0]+'%;--y:'+p[1]+'%;--mx:'+q[0]+'%;--my:'+q[1]+'%" data-unit="'+(i+1)+'"'+(open?'':' disabled')+' aria-label="الوحدة '+(i+1)+(open?'، مفتوحة':'، مقفولة')+'"><span class="unit-dot">'+(open?'1':unitLockSVG)+'</span></button>'}).join('');
 main.innerHTML='<section class="map-intro"><div><p class="eyebrow">رحلة صغيرة، اكتشاف كبير</p><h1>'+UNIT_MAP_NAME+'</h1><p class="intro">اثناشر وحدة على خريطة واحدة. اختار محطتك، والوحدة الجديدة بتفتح بعد اللي قبلها.</p></div><div class="map-progress"><span class="star">✦</span><div><strong>'+unitsDone()+' / '+UNIT_POINTS.length+'</strong><small>وحدات اكتملت</small></div></div></section>'+guide('نكتشف الجزيرة سوا، محطة ورا محطة. جاهز للمغامرة؟')+'<div class="unit-map-wrap"><div class="unit-map" id="unit-map"><div class="unit-map-track"><img src="/api/english-adventure/assets/unit-map.webp" class="unit-map-art unit-map-art--wide" alt="خريطة الوحدات: اثناشر محطة على خريطة واحدة، كل محطة وحدة من وحدات السنة"><img src="/api/english-adventure/assets/unit-map-portrait.webp" class="unit-map-art unit-map-art--tall" alt="خريطة الوحدات على الموبايل: نفس الاثناشر محطة">'+points+'</div></div><div class="unit-pan-hint" aria-hidden="true">'+unitPanSVG+'</div></div>'+unitBottom(next);
 main.querySelectorAll('[data-unit]').forEach(b=>{b.onclick=()=>{const l=lessons[Number(b.dataset.unit)-1];if(l){overview(l.id);setTimeout(()=>{const b=document.querySelector('#start');if(b)b.click()},80)}}});
 main.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>overview(b.dataset.lesson));
 $('#about').onclick=about;unitPanStart();heading()}
`;

/** Map 1's first screen becomes the unit map. Everything else on the screen is kept:
 * the top bar, the guide, the progress, the bottom card and the footer. Tapping the
 * school opens unit 1, which is the station screen the child already knows. */
export function unitMapApp(app:string,mapName='جزيرة البدايات'){
 if(!app.includes('function renderMap(){'))throw new Error('unit_map_ui_version_mismatch');
 const unitOpen="function renderMap(){stopAudio();state.screen='map';state.lesson=null;";
 if(!app.includes(unitOpen))throw new Error('unit_map_station_missing');
 app=app.replace(unitOpen,unitOpen+"main.classList.remove('units-screen');");
 // The back link on unit 1 returns to the units, not to itself.
 app=app.replace(`main.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>overview(b.dataset.lesson));$('#about').onclick=about;heading()}`,
  `main.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>overview(b.dataset.lesson));$('#about').onclick=about;if($('#units-back'))$('#units-back').onclick=renderUnits;heading()}`);
 if(!app.includes("if($('#units-back'))$('#units-back').onclick=renderUnits"))throw new Error('unit_map_back_missing');
 app=app.replace('<section class="island-map"','<button type="button" class="units-back" id="units-back">→ كل الوحدات</button><section class="island-map"');
 app='const UNIT_MAP_NAME='+JSON.stringify(mapName)+';\n'+UNITS_JS+app;
 // Boot on the units, and the brand returns there.
 app=app.replace("$('.brand').onclick=e=>{e.preventDefault();renderMap()};","$('.brand').onclick=e=>{e.preventDefault();renderUnits()};");
 const tail="$('#close-dialog').onclick=()=>$('#dialog').close();renderMap();";
 if(!app.includes(tail))throw new Error('unit_map_boot_missing');
 app=app.replace(tail,"$('#close-dialog').onclick=()=>$('#dialog').close();renderUnits();");
 return app;
}
