'use client';
import {useEffect,useRef,type RefObject,type Dispatch,type SetStateAction} from 'react';
type Position={x:number;y:number};
export default function useLegacyMapGestures(host:RefObject<HTMLDivElement|null>,active:boolean,scale:number,position:Position,setScale:Dispatch<SetStateAction<number>>,setPosition:Dispatch<SetStateAction<Position>>,dragged:RefObject<boolean>){
 const live=useRef({scale,position});live.current={scale,position};
 useEffect(()=>{
  const el=host.current;if(!el||!active)return;const points=new Map<number,Position>();let start:{scale:number;position:Position;center:Position;distance:number}|null=null;let origin:Position|null=null;
  const clamp=(n:number)=>Math.max(.5,Math.min(3,n));
  const wheel=(e:WheelEvent)=>{e.preventDefault();setScale(v=>clamp(v*Math.exp(-e.deltaY*.0015)))};
  const down=(e:PointerEvent)=>{if(e.pointerType==='mouse'&&e.button!==0)return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});dragged.current=false;if(!(e.target as HTMLElement).closest('button,[data-map-landmark]'))el.setPointerCapture(e.pointerId);origin={x:e.clientX-live.current.position.x,y:e.clientY-live.current.position.y};if(points.size===2){const[a,b]=[...points.values()];start={...live.current,center:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},distance:Math.hypot(a.x-b.x,a.y-b.y)}}};
  const move=(e:PointerEvent)=>{const prev=points.get(e.pointerId);if(!prev)return;if(Math.hypot(e.clientX-prev.x,e.clientY-prev.y)>3)dragged.current=true;points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size===2&&start){const[a,b]=[...points.values()];setScale(clamp(start.scale*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(1,start.distance)));setPosition({x:start.position.x+(a.x+b.x)/2-start.center.x,y:start.position.y+(a.y+b.y)/2-start.center.y})}else if(points.size===1&&origin){setPosition({x:e.clientX-origin.x,y:e.clientY-origin.y})}};
  const up=(e:PointerEvent)=>{points.delete(e.pointerId);start=null;origin=null;setTimeout(()=>{if(!points.size)dragged.current=false},0)};
  const click=(e:MouseEvent)=>{if(dragged.current){e.preventDefault();e.stopPropagation()}};
  el.addEventListener('wheel',wheel,{passive:false});el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('click',click,true);
  return()=>{el.removeEventListener('wheel',wheel);el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('click',click,true)};
 },[host,active,setScale,setPosition,dragged]);
}
