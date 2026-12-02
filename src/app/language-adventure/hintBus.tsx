'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
/** One hint handler is active at a time (the current lesson step registers it). The bulb runs it.
 *  Hints: 3 free, plus one for every 10 stars (a star is +10 points, so 100 points). */
let handler:(()=>string|void)|null=null;
export function setHintHandler(f:()=>string|void){handler=f;return()=>{if(handler===f)handler=null}}
export function useHints(points:number){
 const [used,setUsed]=useState(0),[text,setText]=useState(''),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const hints=Math.max(0,3+Math.floor(points/100)-used);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 const use=useCallback(()=>{if(hints<=0||!handler)return;const r=handler();setUsed(u=>u+1);if(typeof r==='string'){setText(r);if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setText(''),6000)}},[hints]);
 return {hints,use,text};
}
export function HintToast({text}:{text:string}){return text?<p role="status" data-hint-toast className="fixed z-[90] left-1/2 -translate-x-1/2 top-[150px] max-w-[90vw] rounded-2xl border border-amber-300 bg-slate-950/95 px-4 py-2 text-sm font-bold text-amber-200 shadow-xl" dir="rtl">💡 {text}</p>:null}
