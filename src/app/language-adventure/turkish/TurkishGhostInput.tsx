'use client';
import {useRef} from 'react';
import GhostInput from '@/app/components/lesson/GhostInput';
/** Desktop typing, same input as the English lesson: the target word is the faint ghost text, the learner types over it.
 *  Helper keys appear only for the accented or special characters that occur in this word. */
export default function TurkishGhostInput({word,value,onChange,onEnter,status}:{word:string;value:string;onChange:(v:string)=>void;onEnter:()=>void;status:'idle'|'correct'|'wrong'}){
 const ref=useRef<HTMLInputElement>(null);
 const special=Array.from(new Set(Array.from(word.normalize('NFC').toLocaleLowerCase('tr-TR')).filter(c=>/[^\u0000-\u007f]/.test(c)&&/\p{L}/u.test(c))));
 const insert=(c:string)=>{const el=ref.current;const s=el?.selectionStart??value.length,e=el?.selectionEnd??s;const v=value.slice(0,s)+c+value.slice(e);onChange(v);requestAnimationFrame(()=>{el?.focus();el?.setSelectionRange(s+c.length,s+c.length)})};
 return <div className="french-ghost"><GhostInput ref={ref} value={value} onChange={onChange} onEnter={onEnter} ghostText={word} color="#ff7ac6" status={status} fontSize="1.6rem"/>
  {special.length>0&&<div className="french-special-keys" dir="ltr" role="group" aria-label="مفاتيح الحروف الخاصة">{special.map(c=><button key={c} type="button" aria-label={'اكتب '+c} onPointerDown={e=>e.preventDefault()} onClick={()=>insert(c)}>{c}</button>)}</div>}</div>;
}
