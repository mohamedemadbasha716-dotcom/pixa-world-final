'use client';
import {useEffect,useRef,useState} from 'react';
type Position='on'|'under'|'in';
type Props={task:{id:string;prompt:string;answer:string};terms:[string,string,string];object:'cat'|'ball';disabled:boolean;onAnswer:(answer:string)=>void;onListen?:()=>void};
/** A placement task uses the course's existing target words. No drag-only or timed gate. */
export default function SpatialGame({task,terms,object,disabled,onAnswer,onListen}:Props){
 const [selected,setSelected]=useState<Position|null>(null),[model,setModel]=useState<Position|null>(null),[teaching,setTeaching]=useState(true),[seen,setSeen]=useState<Position[]>([]);const title=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{setSelected(null);setModel(null);setTeaching(true);setSeen([])},[task.id]);
 const places:Position[]=['on','under','in'];const arabic={on:'فوق الطاولة',under:'تحت الطاولة',in:'داخل الصندوق'};
 const pick=(p:Position)=>{if(teaching){setModel(p);setSeen(v=>v.includes(p)?v:[...v,p])}else setSelected(p)};
 return <section className="spatial-game" aria-label="حرّك الشيء إلى المكان"><h2 ref={title} tabIndex={-1}>{teaching?'شوف المكان واتعلّمه':'اختار مكانًا، ثم أكّد'}</h2><p>{teaching?'اضغط على كل كلمة وشوف مكان الشيء.':'حرّك الشيء للمكان المطلوب في السؤال. تقدر تختار باللمس أو Tab وEnter.'}</p>{onListen&&<button type="button" onClick={onListen}>اسمع جملة السؤال 🔊</button>}
 {teaching&&<div className="spatial-model-terms" dir="ltr">{places.map((p,i)=><button type="button" key={p} onClick={()=>pick(p)} aria-pressed={model===p}><b>{terms[i]}</b><small dir="rtl">{arabic[p]} {seen.includes(p)?'✓':''}</small></button>)}</div>}
 <div className="spatial-world"><svg className="spatial-furniture" viewBox="0 0 600 280" aria-hidden="true"><ellipse cx="175" cy="249" rx="112" ry="13" fill="#07182b88"/><path d="M65 110h245v22H65z" fill="#cfa867" stroke="#80603e" strokeWidth="5"/><path d="M92 134v108m190-108v108" stroke="#ad834f" strokeWidth="17"/><rect x="425" y="146" width="120" height="99" rx="10" fill="#99754488" stroke="#dbb781" strokeWidth="7"/><path d="m428 146 25-23h65l25 23" fill="#b99258"/></svg>
 <img className={'spatial-object at-'+((teaching?model:selected)||'start')} src={'/images/learning/'+object+'.svg'} alt={object==='cat'?'قط':'كرة'} draggable={false}/>
 {!teaching&&<div className="spatial-spots">{places.map(p=><button type="button" key={p} className={'place-'+p} aria-label={terms[places.indexOf(p)]} aria-pressed={selected===p} disabled={disabled} onClick={()=>pick(p)}><span>{arabic[p]}</span></button>)}</div>}
 </div><p className="spatial-selection" aria-live="polite">{teaching?(model?terms[places.indexOf(model)]+' · '+arabic[model]:'جرّب الأماكن الثلاثة.'):selected?'المكان المحدد: '+arabic[selected]:'لسه ما اخترتش مكان.'}</p>
 {teaching?<button type="button" className="primary" disabled={seen.length<3} onClick={()=>{setTeaching(false);setSelected(null);title.current?.focus()}}>{seen.length<3?'جرّب الأماكن الثلاثة أولًا':'جرّب من غير المثال'}</button>:<><button type="button" className="primary" disabled={!selected||disabled} onClick={()=>selected&&onAnswer(terms[places.indexOf(selected)])}>تحقق من المكان</button><button type="button" disabled={disabled} onClick={()=>{setTeaching(true);setModel(null);setSelected(null)}}>ارجع للمثال</button></>}
 </section>;
}
