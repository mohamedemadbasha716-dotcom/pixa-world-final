/** Russian to Latin letters, one rule for every word.
 *  Used by the alphabet card and by the word line under each Russian word, so the same
 *  word reads the same in both places. Soft sign is dropped, except before е, where it
 *  keeps the y sound (воскресенье -> voskresenye, платье -> platye). */
const RUL={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
export const ruLatin=w=>{
 const a=Array.from(w.toLowerCase());
 let out='';
 for(let i=0;i<a.length;i++){
  const c=a[i];
  if(c==='ь'&&a[i+1]==='е'){out+='y';continue}
  out+=RUL[c]??c;
 }
 return out;
};
