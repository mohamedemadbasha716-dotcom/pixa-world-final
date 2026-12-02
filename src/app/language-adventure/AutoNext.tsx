'use client';
import {useEffect,useRef} from 'react';
/** Correct answer: instant praise, then the next step opens by itself. No continue tap. */
export default function AutoNext({next,delay=1000}:{next:()=>void;delay?:number}){
 const latest=useRef(next);latest.current=next;
 useEffect(()=>{const t=setTimeout(()=>latest.current(),delay);return()=>clearTimeout(t)},[delay]);
 return <p className="symbol-reward" role="status">⭐ أحسنت! +10</p>;
}
