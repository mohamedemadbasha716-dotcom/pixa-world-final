export function normalizeSpeech(value, locale = 'en-US') {
    return (/^(ja|ru|tr)(-|$)/i.test(locale) ? value.normalize('NFKC') : value.normalize('NFKD').replace(/\p{M}/gu, '')).toLocaleLowerCase(locale).replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}
function distance(a, b) { const x = Array.from(a), y = Array.from(b); let row = y.map((_, i) => i + 1); row.unshift(0); for (let i = 0; i < x.length; i++) {
    const next = [i + 1];
    for (let j = 0; j < y.length; j++)
        next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (x[i] === y[j] ? 0 : 1)));
    row = next;
} return row[y.length]; }
// Text recognition tolerance only. Never a pronunciation score or arbitrary sound acceptance.
const numberWords = {
    en: [['zero'], ['one'], ['two'], ['three'], ['four'], ['five'], ['six'], ['seven'], ['eight'], ['nine'], ['ten']],
    de: [['null'], ['eins', 'ein'], ['zwei'], ['drei'], ['vier'], ['fünf'], ['sechs'], ['sieben'], ['acht'], ['neun'], ['zehn']],
    es: [['cero'], ['uno', 'un'], ['dos'], ['tres'], ['cuatro'], ['cinco'], ['seis'], ['siete'], ['ocho'], ['nueve'], ['diez']],
    fr: [['zéro'], ['un'], ['deux'], ['trois'], ['quatre'], ['cinq'], ['six'], ['sept'], ['huit'], ['neuf'], ['dix']],
    it: [['zero'], ['uno'], ['due'], ['tre'], ['quattro'], ['cinque'], ['sei'], ['sette'], ['otto'], ['nove'], ['dieci']],
    ru: [['ноль'], ['один'], ['два'], ['три'], ['четыре'], ['пять'], ['шесть'], ['семь'], ['восемь'], ['девять'], ['десять']],
    tr: [['sıfır'], ['bir'], ['iki'], ['üç'], ['dört'], ['beş'], ['altı'], ['yedi'], ['sekiz'], ['dokuz'], ['on']],
    zh: [['零', '〇'], ['一'], ['二', '两'], ['三'], ['四'], ['五'], ['六'], ['七'], ['八'], ['九'], ['十']],
    ja: [['ゼロ', 'れい', '零'], ['いち', '一'], ['に', '二'], ['さん', '三'], ['よん', 'し', '四'], ['ご', '五'], ['ろく', '六'], ['なな', 'しち', '七'], ['はち', '八'], ['きゅう', 'く', '九'], ['じゅう', '十']]
};
function numberValue(v, locale) { const text = normalizeSpeech(v, locale).replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 1632)).replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 1776)); if (/^\d+$/.test(text) && Number(text) <= 10)
    return Number(text); return (numberWords[locale.split('-')[0]] || []).findIndex(words => words.some(w => normalizeSpeech(w, locale) === text)); }
export function speechMatches(heard, target, locale) { const h = normalizeSpeech(heard, locale), t = normalizeSpeech(target, locale); const hn = numberValue(heard, locale), tn = numberValue(target, locale); if (hn >= 0 && tn >= 0)
    return hn === tn; if (!h || !t)
    return false; if (h === t)
    return true; const hw = h.split(' '), tw = t.split(' '); if (tw.length === 1 && hw.includes(t))
    return true; const limit = Array.from(t).length >= 8 ? 2 : Array.from(t).length >= 4 ? 1 : 0; return limit > 0 && distance(h, t) <= limit; }
export function createSpeechController({ Recognition, target, locale, onState, setTimer = setTimeout, clearTimer = clearTimeout }) {
    let rec = null, serial = 0, timer = null, attempts = 0;
    const cancel = () => { serial++; if (timer)
        clearTimer(timer); timer = null; const r = rec; rec = null; if (r) {
        r.onstart = r.onresult = r.onerror = r.onend = r.onnomatch = r.onspeechstart = null;
        try {
            r.abort();
        }
        catch { }
    } };
    function start() {
        cancel();
        if (!Recognition) {
            onState({ kind: 'blocked', message: 'المتصفح لا يدعم التعرف على الكلام. جرّب Chrome أو Edge، أو تخطّي لتعذّر المايك.' });
            return;
        }
        const id = serial;
        let done = false, heard = '', started = false, startedAt = 0;
        const r = new Recognition();
        rec = r;
        r.lang = locale;
        r.continuous = false;
        r.interimResults = true;
        r.maxAlternatives = 5;
        const finish = (kind, message) => { if (id !== serial || done)
            return; done = true; cancel(); onState({ kind, message, heard }); };
        const miss = () => { if (id !== serial || done)
            return; attempts++; finish(attempts >= 2 ? 'skip' : 'retry', heard ? (attempts >= 2 ? 'سمعتك، بس مش قادر أتعرّف على الكلمة. جرّب تاني أو اضغط تخطّي.' : 'سمعتك. اسمع الكلمة وقولها مرّة كمان.') : attempts >= 2 ? 'مش قادر أسمعك. اضغط تخطّي، أو جرّب المايك تاني.' : 'مسمعتش كلام واضح. قولها مرّة كمان.'); };
        const arm = (ms) => { if (timer)
            clearTimer(timer); timer = setTimer(miss, ms); };
        r.onstart = () => { if (id !== serial)
            return; started = true; startedAt = Date.now(); if (timer)
            clearTimer(timer); onState({ kind: 'listening', message: 'بسمعك... قول الكلمة دلوقتي.' }); timer = setTimer(miss, 3800); };
        r.onspeechstart = () => { if (id !== serial || done || !started)
            return; arm(Math.max(1, Math.min(3800, 8000 - (Date.now() - startedAt)))); };
        r.onresult = (e) => { if (id !== serial || done)
            return; const remaining = 8000 - (Date.now() - startedAt); if (started && remaining > 0)
            arm(Math.min(3800, remaining)); for (let i = 0; i < (e.results?.length || 0); i++) {
            const result = e.results[i];
            for (let j = 0; j < result.length; j++) {
                const text = String(result[j]?.transcript || '').trim();
                if (text)
                    heard = text;
                if (speechMatches(text, target, locale)) {
                    finish('success', 'برافو! المتصفح اتعرّف على الكلمة.');
                    return;
                }
            }
        } if (heard)
            onState({ kind: 'listening', message: 'سمعتك... جرّب تقول الكلمة بوضوح.', heard }); };
        r.onerror = (e) => { if (e.error === 'no-speech') {
            miss();
            return;
        } finish('blocked', e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'إذن المايك غير متاح. اسمح به من المتصفح ثم جرّب، أو تخطّي لتعذّر المايك.' : e.error === 'language-not-supported' ? 'لغة التدريب غير مدعومة في خدمة التعرف على الكلام بالمتصفح ده. جرّب متصفح تاني أو تخطّي.' : e.error === 'audio-capture' ? 'الميكروفون غير متاح أو مستخدم في تطبيق تاني. راجعه ثم جرّب أو تخطّي.' : 'خدمة التعرف على الكلام توقفت أو الشبكة غير متاحة. ده مش خطأ في نطقك. جرّب أو تخطّي.'); };
        r.onend = () => { if (started)
            miss();
        else
            finish('blocked', 'التعرف على الكلام لم يبدأ. راجع إذن المايك ثم جرّب أو تخطّي.'); };
        r.onnomatch = miss;
        timer = setTimer(() => finish('blocked', 'المايك لم يبدأ. راجع نافذة إذن المتصفح ثم جرّب أو تخطّي.'), 15000);
        try {
            r.start();
        }
        catch {
            finish('blocked', 'تعذّر بدء المايك. جرّب تاني أو تخطّي.');
        }
    }
    return { start, cancel };
}

export function createSpeechPractice({Recognition,onState,setTimer=setTimeout,clearTimer=clearTimeout}){let c;return {cancel(){c?.cancel()},start(target){c?.cancel();c=createSpeechController({Recognition,target,locale:'en-GB',onState,setTimer,clearTimer});c.start();}}}
export function installSpeechPractice(root,lesson){
 root.querySelector('#speech-practice')?.remove();const panel=document.createElement('section');panel.id='speech-practice';panel.className='speech-practice';panel.innerHTML='<h2>قولها بصوتك 🎤</h2><p>المتصفح ممكن يرسل الصوت لخدمة التعرف التابعة له. بيكسا لا يحفظ الصوت أو النص. التدريب مش تقييم دقة النطق.</p><label>اختار كلمة أو جملة <select id="speech-target" lang="en" dir="ltr"></select></label><p><label><input id="speech-consent" type="checkbox"> أوافق على استخدام المايك وخدمة المتصفح في التدريب ده.</label></p><button id="speech-start" class="primary">ابدأ المايك</button> <button id="speech-cancel" class="secondary">إيقاف</button><p id="speech-status" role="status" aria-live="polite"></p><button id="speech-skip" class="secondary" hidden>تخطّي، من غير نقاط</button>';
 root.querySelector('.lesson-intro')?.append(panel);const select=panel.querySelector('select');lesson.vocab.forEach(x=>{const o=document.createElement('option');o.value=x[0];o.textContent=x[0];select.append(o)});
 const status=panel.querySelector('#speech-status'),start=panel.querySelector('#speech-start'),consent=panel.querySelector('#speech-consent'),skip=panel.querySelector('#speech-skip'),gate=root.querySelector('#start');let ready=false,controller;
 if(gate)gate.disabled=true;
 function make(){controller?.cancel();ready=false;skip.hidden=true;if(gate)gate.disabled=true;controller=createSpeechController({Recognition:window.SpeechRecognition||window.webkitSpeechRecognition,target:select.value,locale:'en-GB',onState:s=>{start.disabled=!consent.checked||s.kind==='listening'||s.kind==='success';status.textContent=s.message;status.dataset.speechState=s.kind;skip.hidden=!['skip','blocked'].includes(s.kind);if(s.kind==='success'){ready=true;if(gate)gate.disabled=false;}}});}make();
 start.disabled=true;start.onclick=()=>{if(!consent.checked||ready)return;root.querySelectorAll('audio').forEach(a=>a.pause());window.dispatchEvent(new Event('pixa-stop-practice-audio'));window.speechSynthesis?.cancel();start.disabled=true;status.textContent='بنفتح المايك...';controller.start()};
 consent.onchange=()=>{start.disabled=!consent.checked||ready;if(!consent.checked)controller.cancel()};
 skip.onclick=()=>{controller.cancel();ready=true;skip.hidden=true;status.textContent='تم تخطّي تدريب الكلام من غير نقاط.';if(gate)gate.disabled=false;};
 const stop=()=>{controller.cancel();start.disabled=!consent.checked||ready;status.textContent='المحاولة اتوقفت.'};panel.querySelector('#speech-cancel').onclick=stop;select.onchange=()=>{make();start.disabled=!consent.checked;status.textContent='اضغط المايك وقول الكلمة.'};
 const visibility=()=>{if(document.hidden)stop()};document.addEventListener('visibilitychange',visibility);const observer=new MutationObserver(()=>{if(!panel.isConnected){controller.cancel();observer.disconnect();document.removeEventListener('visibilitychange',visibility)}});observer.observe(root,{childList:true,subtree:true});return {cancel:()=>controller.cancel()};
}
