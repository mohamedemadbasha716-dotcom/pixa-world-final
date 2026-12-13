'use client';
import {useEffect,useRef,useState} from 'react';
import {useSavedStage} from '@/lib/adventure/use-stage';
import {playCoinSound} from '@/lib/audio/sounds';
/** Symbol-only convenience. A new server-accepted step, never keystrokes, earns the cue. */
export function useAutoSymbol(key:string,expected:string,active:boolean,next:()=>void,locale?:string,sound:()=>void=playCoinSound){
 const persistence=useSavedStage(),[celebrating,setCelebrating]=useState(false);
 const latest=useRef({key,active,next,persistence});latest.current={key,active,next,persistence};
 const busy=useRef(false),epoch=useRef(0),awarded=useRef(new Set<string>()),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{epoch.current++;busy.current=false;setCelebrating(false);return()=>{epoch.current++;if(timer.current)clearTimeout(timer.current)}},[key,active]);
 const normalize=(s:string)=>locale?s.normalize('NFC').trim().toLocaleLowerCase(locale):s.normalize('NFC').trim();
 const submit=async(value:string)=>{
  const current=latest.current;if(!current.active||busy.current||current.persistence.pending||!current.persistence.ready||normalize(value)!==normalize(expected))return;
  busy.current=true;const run=epoch.current,replay=current.persistence.isStageAccepted(key);
  // the coin answers the tap at once; the server check below only decides saving and advancing
  if((!current.persistence.active||!replay)&&!awarded.current.has(key)){awarded.current.add(key);setCelebrating(true);sound();}
  const accepted=!current.persistence.active||await current.persistence.verify(value,undefined,key);
  if(epoch.current!==run||latest.current.key!==key||!latest.current.active)return;
  if(!accepted){busy.current=false;return;}
  // verify() can allow an already-saved replay: advance it, but never award it twice.
  const fresh=!current.persistence.active||!replay;
  void fresh;
  timer.current=setTimeout(()=>{if(epoch.current===run&&latest.current.key===key&&latest.current.active)latest.current.next()},450);
 };
 return {submit,celebrating};
}
