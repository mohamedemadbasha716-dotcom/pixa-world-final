'use client';
import {useEffect,useRef,useState} from 'react';
import {motion} from 'framer-motion';
import ConfettiBurst from '@/app/components/lesson/ConfettiBurst';
import FrenchGuide,{type LeoMood,type LeoMessage} from './FrenchGuide';

type FlyingItem={id:number;startX:number;startY:number;endX:number;endY:number;type:'star'|'energy'|'gem'};
const HAPPY:LeoMessage[]=[
 {en:"Super travail !",ar:"شغل ممتاز! كمّل!"},
 {en:"Quel explorateur !",ar:"إنت مستكشف حقيقي!"},
 {en:"Bravo, parfait !",ar:"برافو، إجابة ممتازة!"},
 {en:"Magnifique !",ar:"رائع! لوسيان فخور بيك!"},
 {en:"Tu progresses !",ar:"بتبقى أذكى وأذكى!"}];
const SAD:LeoMessage[]=[
 {en:"Oups ! Encore !",ar:"أوبس! نجرب تاني!"},
 {en:"Presque !",ar:"قريب جدًا! تقدر!"},
 {en:"Courage !",ar:"متستسلمش! جرّب تاني!"}];
function FlyingItems({ items }: { items: FlyingItem[] }) {
  return (
    <>
      {items.map(item => {
        const dx = item.endX - item.startX;
        const dy = item.endY - item.startY;
        const midX1 = dx * 0.2; const midY1 = dy * 0.3 - 150;
        const midX2 = dx * 0.7; const midY2 = dy * 0.6 - 80;
        const color = item.type === 'star' ? '#FFD700' : item.type === 'energy' ? '#4CC9F0' : '#9D4EDD';
        return (
          <div key={item.id} className="fixed pointer-events-none z-[60]" style={{ left: item.startX, top: item.startY }}>
            {[0, 1, 2, 3].map(i => (
              <motion.div key={`trail-${i}`} className="absolute rounded-full"
                style={{ width: 6, height: 6, background: color, boxShadow: `0 0 12px ${color}`, top: 0, left: 0 }}
                initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                animate={{ scale: [0, 1.5, 0], opacity: [0, 0.8, 0], x: [0, midX1 + (i * 5), midX2 + (i * 8), dx], y: [0, midY1 + (i * 8), midY2 + (i * 5), dy] }}
                transition={{ duration: 1.4, delay: i * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }} />
            ))}
            <motion.div className="absolute rounded-full pointer-events-none"
              style={{ width: 60, height: 60, background: `radial-gradient(circle, ${color}88, transparent 70%)`, top: -25, left: -25 }}
              initial={{ scale: 0, opacity: 1 }} animate={{ scale: [0, 2, 3], opacity: [1, 0.6, 0] }}
              transition={{ duration: 0.5, ease: 'easeOut' }} />
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
              animate={{ scale: [0, 1.8, 1.5, 1.2, 1.0, 1.6, 0], opacity: [0, 1, 1, 1, 1, 1, 0], x: [0, 0, midX1, midX2, dx, dx, dx], y: [0, -20, midY1, midY2, dy, dy, dy], rotate: [0, -15, 180, 360, 540, 720, 720] }}
              transition={{ duration: 1.4, times: [0, 0.1, 0.25, 0.55, 0.85, 0.95, 1], ease: [0.25, 0.46, 0.45, 0.94] }}>
              <div className="relative" style={{ width: 40, height: 40, marginTop: -20, marginLeft: -20 }}>
                <div className="absolute inset-0 rounded-full blur-xl" style={{ background: color, opacity: 0.8, transform: 'scale(2.5)' }} />
                <div className="relative flex items-center justify-center w-full h-full">
                  {item.type === 'star' && <img src="/treasuer/star.webp" alt="star" className="w-10 h-10" style={{ filter: `drop-shadow(0 0 15px ${color}) drop-shadow(0 0 25px ${color})` }} />}
                  {item.type === 'energy' && <img src="/treasuer/energy.webp" alt="energy" className="w-10 h-10" style={{ filter: `drop-shadow(0 0 15px ${color}) drop-shadow(0 0 25px ${color})` }} />}
                  {item.type === 'gem' && null}
                </div>
              </div>
            </motion.div>
          </div>
        );
      })}
    </>
  );
}


/** French guide (Lucien) and correct-answer effects, driven by the same status elements the reward ticker reads. Mirrors the English lesson's LeoLion, star flight and energy flight. */
export default function FrenchReactions(){
 const [mood,setMood]=useState<LeoMood>('idle');const [message,setMessage]=useState<LeoMessage|null>(null);
 const [items,setItems]=useState<FlyingItem[]>([]);const [ct,setCt]=useState(0);const [cp,setCp]=useState({x:0,y:0});
 const seen=useRef(new Set<Element>());const timer=useRef<any>(null);
 useEffect(()=>{const im=new Image();im.src='/api/language-adventure/art/fr/alphabet-objects.webp'},[]);
 useEffect(()=>{let raf=0;const S=seen.current;
  const fly=(type:'star'|'energy',id:string,x:number,y:number,delay:number)=>setTimeout(()=>{const t=document.getElementById(id);if(!t)return;const r=t.getBoundingClientRect();const k=Date.now()+Math.random();setItems(p=>[...p,{id:k,startX:x,startY:y,endX:r.left+r.width/2,endY:r.top+r.height/2,type}]);setTimeout(()=>setItems(p=>p.filter(q=>q.id!==k)),1400)},delay);
  const react=(m:LeoMood,el:Element)=>{setMood(m);setMessage((m==='sad'?SAD:HAPPY)[Math.floor(Math.random()*(m==='sad'?SAD.length:HAPPY.length))]);clearTimeout(timer.current);timer.current=setTimeout(()=>{setMood('idle');setMessage(null)},2500);
   if(m!=='sad'){const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;setCp({x,y});setCt(n=>n+1);fly('star','star-target',x,y,100);fly('energy','level-bar-target',x,y,400)}};
  const scan=()=>{const now=Array.from(document.querySelectorAll('[role=status].correct,.symbol-reward,[role=status].retry'));
   for(const e of Array.from(S))if(!now.includes(e)||!document.contains(e))S.delete(e);
   for(const e of now)if(!S.has(e)){S.add(e);react(e.classList.contains('retry')?'sad':'happy',e)}};
  const mo=new MutationObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(scan)});
  mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
  return()=>{cancelAnimationFrame(raf);mo.disconnect();clearTimeout(timer.current)}},[]);
 return <><FrenchGuide mood={mood} message={message} idleGlowColor="#ff7ac6" desktopPosition={{top:'38%',left:14,right:'auto'}}/><ConfettiBurst trigger={ct} x={cp.x} y={cp.y} colors={['#ff7ac6','#FFD700','#FFFFFF']}/><FlyingItems items={items}/></>;
}
