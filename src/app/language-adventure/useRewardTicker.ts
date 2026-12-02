'use client';
import {useEffect,useState} from 'react';
/** Owner preview and learner HUD: every newly shown correct-answer message adds stars and extends the streak. */
export function useRewardTicker(){
 const [r,setR]=useState({points:0,streak:0});
 useEffect(()=>{const seen=new Set<Element>();let raf=0;
  const scan=()=>{const now=Array.from(document.querySelectorAll('[role=status].correct,.symbol-reward'));let fresh=false;
   for(const e of Array.from(seen))if(!now.includes(e)||!document.contains(e))seen.delete(e);
   for(const e of now)if(!seen.has(e)){seen.add(e);fresh=true}
   if(fresh)setR(s=>({points:s.points+10,streak:s.streak+1}))};
  const mo=new MutationObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(scan)});
  mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
  return()=>{cancelAnimationFrame(raf);mo.disconnect()}},[]);
 return r;
}
