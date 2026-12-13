'use client';
import {useCallback,useEffect,useRef,useState} from 'react';

// A map painting is 500 to 750 KB, and the map screen draws its pins the moment the map
// number changes. Swapping the painting when the bytes arrive meant a child could read
// map 2's station names over map 1's painting, which is worse than an empty field because
// nothing on screen says it is loading. So the swap waits: the painting is fetched and
// decoded first, then the number, the painting and the pins change together in one commit.
// Neighbours are warmed on mount so an ordinary click lands in a single frame, and the
// caller shows a quiet pending mark only when the wait is long enough to notice.
export function useMapSwap(setMap:(n:number)=>void, srcFor:(n:number)=>string, current:number){
  const [pending,setPending]=useState<number|null>(null);
  const srcRef=useRef(srcFor);srcRef.current=srcFor;
  useEffect(()=>{
    // Warm the neighbours a few seconds later, so on a phone they don't compete with the map the child is looking at.
    const t=setTimeout(()=>{for(const n of [current-1,current+1]){
      if(n<1||n>5)continue;
      const warm=new Image();warm.decoding='async';warm.src=srcRef.current(n);
    }},4000);
    return()=>clearTimeout(t);
  },[current]);
  const goMap=useCallback((target:number)=>{
    if(target<1||target>5)return;
    let done=false;
    const finish=()=>{if(done)return;done=true;setPending(null);setMap(target)};
    const img=new Image();
    img.decoding='async';
    img.onload=()=>{if(typeof img.decode==='function')img.decode().then(finish).catch(finish);else finish()};
    img.onerror=finish;
    img.src=srcFor(target);
    if(img.complete&&img.naturalWidth>0)finish();else setPending(target);
  },[setMap,srcFor]);
  return {goMap,pendingMap:pending};
}
