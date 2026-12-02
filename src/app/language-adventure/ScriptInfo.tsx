'use client';
/** Teaching card for non-Latin scripts and special Turkish letters, written for an Arab learner:
 * the shape, the Latin/English match, the Arabic pronunciation, and how the word is written. */
type Info={latin:string;arabic:string;note?:string};
const RU:Record<string,Info>={
А:{latin:'A',arabic:'آ',note:'شكلها مثل A'},Б:{latin:'B',arabic:'ب',note:'شكلها قريب من B'},В:{latin:'V',arabic:'ڤ (ف مجهورة)',note:'شكلها مثل B لكن صوتها V'},Г:{latin:'G',arabic:'غ / ج مصرية (g)',note:'شكلها قريب من L مقلوبة'},
Д:{latin:'D',arabic:'د'},Е:{latin:'Ye',arabic:'يِ (ye)',note:'تشبه E لكن صوتها Ye'},Ё:{latin:'Yo',arabic:'يُو (yo)',note:'حرف مستقل عن Е'},Ж:{latin:'Zh',arabic:'ج الفرنسية (ژ)'},
З:{latin:'Z',arabic:'ز',note:'شكلها يشبه الرقم 3'},И:{latin:'I',arabic:'إي (ee)',note:'شكلها يشبه N مقلوبة'},Й:{latin:'Y',arabic:'ي قصيرة (y)'},К:{latin:'K',arabic:'ك'},Л:{latin:'L',arabic:'ل'},М:{latin:'M',arabic:'م'},
Н:{latin:'N',arabic:'ن',note:'شكلها مثل H لكن صوتها N'},О:{latin:'O',arabic:'أو (o)'},П:{latin:'P',arabic:'پ (ب مع نفَس)',note:'شكلها مثل باب مفتوح، ليست P الإنجليزية الشكل'},
Р:{latin:'R',arabic:'ر',note:'شكلها مثل P لكن صوتها R'},С:{latin:'S',arabic:'س',note:'شكلها مثل C لكن صوتها S'},Т:{latin:'T',arabic:'ت'},У:{latin:'U',arabic:'أو (oo)',note:'شكلها مثل y لكن صوتها U'},
Ф:{latin:'F',arabic:'ف'},Х:{latin:'Kh',arabic:'خ',note:'شكلها مثل X لكن صوتها خ'},Ц:{latin:'Ts',arabic:'تس'},Ч:{latin:'Ch',arabic:'تش'},Ш:{latin:'Sh',arabic:'ش'},Щ:{latin:'Shch',arabic:'ش طويلة (شش)'},
Ъ:{latin:'"',arabic:'بلا صوت',note:'علامة صلبة، تفصل بين صوتين'},Ы:{latin:'Y',arabic:'صوت بين إ وأ من وسط الفم (ɨ)'},Ь:{latin:"'",arabic:'بلا صوت',note:'علامة ليّنة، ترقّق الحرف قبلها'},
Э:{latin:'E',arabic:'إ (e)',note:'مثل E الإنجليزي'},Ю:{latin:'Yu',arabic:'يُو (yu)'},Я:{latin:'Ya',arabic:'يا (ya)'}};
const RUL:Record<string,string>={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
export const ruLatin=(w:string)=>Array.from(w.toLowerCase()).map(c=>RUL[c]??c).join('');
const ZH:Record<string,string>={b:'ب (بدون نفَس)',p:'پ (ب مع نفَس)',m:'م',f:'ف',d:'د (بدون نفَس)',t:'ت (مع نفَس)',n:'ن',l:'ل',g:'ك/ج مصرية (بدون نفَس)',k:'ك (مع نفَس)',h:'خ خفيفة',j:'ج (جي)',q:'تش (تشي)',x:'ش (شي)',zh:'ج مفخمة (ج مع لسان مرفوع)',ch:'تش مفخمة',sh:'ش مفخمة',r:'ر مفخمة تشبه ژ',z:'تس',c:'تس مع نفَس',s:'س',a:'آ',o:'أو',e:'صوت بين أ وع خفيف (ɤ)',i:'إي',u:'أو',ü:'ي مضمومة الشفتين (مثل u الفرنسية)',ai:'آي',ei:'إي (ey)',ao:'آو',ou:'أو (ow)',an:'آن',en:'إن',ang:'آنغ',eng:'إنغ',ong:'ونغ'};
const KV:Record<string,string>={a:'َ',i:'ِي',u:'ُو',e:'ِ',o:'ُ'};
const KC:Record<string,string>={k:'ك',s:'س',sh:'ش',t:'ت',ch:'تش',ts:'تس',n:'ن',h:'ه',f:'ف',m:'م',y:'ي',r:'ر',w:'و'};
function kanaArabic(r:string){if(r==='n')return 'ن';if(r.length===1)return {a:'أَ',i:'إِي',u:'أُو',e:'إِ',o:'أُ'}[r]||r;const m=r.match(/^(sh|ch|ts|[kstnhfmyrw])([aiueo])$/);return m?(KC[m[1]]||m[1])+KV[m[2]]:r}
const HIRA='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ';
const ROM='a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po'.split(' ');
const SM:Record<string,string>={ゃ:'a',ゅ:'u',ょ:'o'};
export function kanaRomaji(w:string){const chars=Array.from(w).map(c=>{const k=c.charCodeAt(0);return k>=0x30a1&&k<=0x30f6?String.fromCharCode(k-0x60):c});let out='';let gem=false;
 for(let i=0;i<chars.length;i++){const c=chars[i];if(c==='っ'){gem=true;continue}if(c==='ー'){out+=out.slice(-1);continue}
  const ix=HIRA.indexOf(c);let r=ix>=0?ROM[ix]:c;if(chars[i+1]&&SM[chars[i+1]]&&ix>=0){const base=r.replace(/i$/,'');r=(/^(sh|ch|j)$/.test(base)?base:base+'y')+SM[chars[i+1]];i++}
  if(gem){out+=r[0];gem=false}out+=r}return out}
const TR:Record<string,Info>={A:{latin:'A',arabic:'آ'},B:{latin:'B',arabic:'ب'},C:{latin:'C',arabic:'ج (مثل Jam)',note:'C هنا ليست S ولا K'},Ç:{latin:'Ç',arabic:'تش',note:'C مع ذيل'},D:{latin:'D',arabic:'د'},E:{latin:'E',arabic:'إ (e)'},F:{latin:'F',arabic:'ف'},G:{latin:'G',arabic:'ج مصرية / g'},
Ğ:{latin:'Ğ',arabic:'لا صوت له: يمدّ الحرف قبله',note:'G بقوس (يُسمّى yumuşak g)'},H:{latin:'H',arabic:'ه'},I:{latin:'I (ı)',arabic:'صوت بين إ وأ من وسط الفم',note:'I بدون نقطة. ليست مثل İ'},İ:{latin:'İ',arabic:'إي',note:'I بنقطة'},J:{latin:'J',arabic:'ج الفرنسية (ژ)'},K:{latin:'K',arabic:'ك'},L:{latin:'L',arabic:'ل'},M:{latin:'M',arabic:'م'},N:{latin:'N',arabic:'ن'},O:{latin:'O',arabic:'أو (o)'},
Ö:{latin:'Ö',arabic:'مثل eu الفرنسية: أو مع تدوير الشفتين',note:'O بنقطتين'},P:{latin:'P',arabic:'پ (ب مع نفَس)'},R:{latin:'R',arabic:'ر'},S:{latin:'S',arabic:'س'},Ş:{latin:'Ş',arabic:'ش',note:'S مع ذيل'},T:{latin:'T',arabic:'ت'},U:{latin:'U',arabic:'أو (oo)'},Ü:{latin:'Ü',arabic:'ي مضمومة الشفتين (مثل u الفرنسية)',note:'U بنقطتين'},V:{latin:'V',arabic:'ڤ (ف مجهورة)'},Y:{latin:'Y',arabic:'ي (y)'},Z:{latin:'Z',arabic:'ز'}};
const Box=({rows,isWord}:{rows:[string,string][];isWord:boolean})=><div className="script-info" dir="rtl" role="note" data-word={isWord?'1':undefined}>{rows.map(([k,v],i)=><p key={i}><b>{k}</b> <span dir="rtl">{v}</span></p>)}</div>;
const spell=(w:string)=>Array.from(w).join(' · ');
export default function ScriptInfo({lang,letter,letterLower,word,pinyin,romaji,meaning,isWord}:{lang:'ru'|'ja'|'zh'|'tr';letter:string;letterLower?:string;word?:string;pinyin?:string;romaji?:string;meaning?:string;isWord:boolean}){
 const rows:[string,string][]=[];
 if(lang==='ru'){const i=RU[letter];if(i){rows.push(['الحرف بالروسي:',letter+(letterLower?' '+letterLower:'')]);rows.push(['يقابله بالإنجليزي:',i.latin]);rows.push(['النطق بالعربي:',i.arabic]);if(i.note)rows.push(['ملاحظة:',i.note])}
  if(isWord&&word){rows.push(['بالحروف اللاتينية:',ruLatin(word)]);rows.push(['تكتب حرف حرف:',spell(word)]);if(meaning)rows.push(['معناها بالعربي:',meaning])}}
 if(lang==='tr'){const i=TR[letter];if(i){rows.push(['الحرف:',letter+' '+(letterLower||'')]);rows.push(['يقابله بالإنجليزي:',i.latin]);rows.push(['النطق بالعربي:',i.arabic]);if(i.note)rows.push(['ملاحظة:',i.note])}
  if(isWord&&word){rows.push(['تكتب حرف حرف:',spell(word)]);if(meaning)rows.push(['معناها بالعربي:',meaning.split('،')[0]])}}
 if(lang==='ja'){const r=romaji||'';rows.push(['الرمز:',letter+' (هيراغانا) · '+(letterLower||'')+' (كاتاكانا)']);rows.push(['بالحروف اللاتينية:',r]);rows.push(['النطق بالعربي:',kanaArabic(r)]);
  if(isWord&&word){rows.push(['بالحروف اللاتينية:',kanaRomaji(word)]);rows.push(['تكتب رمز رمز:',spell(word)]);if(meaning)rows.push(['معناها بالعربي:',meaning])}}
 if(lang==='zh'){rows.push(['وحدة البينين:',letter+' (حروف لاتينية تُكتب بها نطق الصينية)']);rows.push(['النطق بالعربي:',ZH[letter]||'']);
  if(isWord&&word){rows.push(['بالبينين (لاتيني):',pinyin||'']);const syl=(pinyin||'').split(' ');const ch=Array.from(word);if(ch.length===syl.length&&ch.length>1)rows.push(['كل حرف صيني ونطقه:',ch.map((c,i)=>c+' = '+syl[i]).join(' ، ')]);if(meaning)rows.push(['معناها بالعربي:',meaning])}}
 return <Box rows={rows} isWord={isWord}/>;
}
