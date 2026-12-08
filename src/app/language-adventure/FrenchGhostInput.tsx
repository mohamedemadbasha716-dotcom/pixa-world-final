'use client';
import {useMemo,useRef} from 'react';
import GhostInput from '@/app/components/lesson/GhostInput';
import {SCRIPT_KEYS,keyboardExtras} from './scriptKeys';
/** Desktop typing, same input as the English lesson: the target word is the faint ghost text, the learner types over it.
 *  Helper keys appear only for the accented or special characters that occur in this word. */
export default function FrenchGhostInput({word,value,onChange,onEnter,status,hideGhost=false}:{word:string;value:string;onChange:(v:string)=>void;onEnter:()=>void;status:'idle'|'correct'|'wrong';hideGhost?:boolean}){
 const ref=useRef<HTMLInputElement>(null);
 const special=Array.from(new Set(Array.from(word.normalize('NFC').toLocaleLowerCase('fr-FR')).filter(c=>/[^\u0000-\u007f]/.test(c)&&/\p{L}/u.test(c))));
 const nonLatin=/[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF]/.test(word);
 const keys=useMemo(()=>nonLatin?Array.from(new Set([...Array.from(word),...keyboardExtras(word)])).filter(c=>c!==' ').sort(()=>Math.random()-0.5):special,[word,nonLatin]);
 const insert=(c:string)=>{const el=ref.current;const s=el?.selectionStart??value.length,e=el?.selectionEnd??s;const v=value.slice(0,s)+c+value.slice(e);onChange(v);requestAnimationFrame(()=>{el?.focus();el?.setSelectionRange(s+c.length,s+c.length)})};
 return <div className="french-ghost"><GhostInput ref={ref} value={value} onChange={onChange} onEnter={onEnter} ghostText={hideGhost ? '' : word} color="#ff7ac6" status={status} fontSize="1.6rem"/>
  {keys.length>0&&<div className="french-special-keys" dir="ltr" role="group" aria-label="مفاتيح الحروف الخاصة">{keys.map(c=>{const k=SCRIPT_KEYS[c]||SCRIPT_KEYS[c.toUpperCase()];return <button key={c} type="button" aria-label={'اكتب '+c+(k?' '+k[0]:'')} onPointerDown={e=>e.preventDefault()} onClick={()=>insert(c)} style={k?{display:'flex',flexDirection:'column',alignItems:'center',minWidth:52,height:'auto',lineHeight:1.15,padding:'4px 7px'}:undefined}>{c}{k&&<small dir="ltr" style={{fontSize:9,opacity:.85}}>{k[0]} · {k[1]}</small>}</button>})}</div>}</div>;
}
