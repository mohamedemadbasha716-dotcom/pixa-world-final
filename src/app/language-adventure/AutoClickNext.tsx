'use client';
import {useEffect,useRef} from 'react';
/** Mic answer accepted: the step after it opens by itself (clicks the sibling continue button once it is enabled). */
export default function AutoClickNext({ready}:{ready:boolean}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{if(!ready)return;const t=setTimeout(()=>{const b=ref.current?.nextElementSibling;if(b instanceof HTMLButtonElement&&!b.disabled)b.click()},900);return()=>clearTimeout(t)},[ready]);
 return <i hidden ref={ref}/>;
}
