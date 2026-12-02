'use client';
import {useEffect,useRef,useState} from 'react';
import './book-orbit.css';
type Book={id:number;title:string;color:string;img:string;flag:string;desc:string;route:string;available:boolean;langCode:string};
export default function BookOrbit({books}:{books:Book[]}){
 const [selected,setSelected]=useState(0),[drag,setDrag]=useState(0),[tilt,setTilt]=useState({x:0,y:0}),[width,setWidth]=useState(800),[reduced,setReduced]=useState(false);
 const stage=useRef<HTMLDivElement>(null),pointer=useRef<{id:number;x:number;y:number;moved:boolean;dx:number}|null>(null),suppress=useRef(false);
 useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(q.matches);update();q.addEventListener('change',update);const observer=new ResizeObserver(([e])=>setWidth(e.contentRect.width));if(stage.current)observer.observe(stage.current);return()=>{observer.disconnect();q.removeEventListener('change',update)}},[]);
 const index=((selected%books.length)+books.length)%books.length,book=books[index];
 const choose=(n:number)=>{setSelected(n);setDrag(0);setTilt({x:0,y:0})};
 const finish=(cancel=false)=>{const p=pointer.current;if(!p)return;pointer.current=null;if(p.moved){suppress.current=true;setTimeout(()=>{suppress.current=false},100);if(!cancel)setSelected(n=>n+Math.round(-p.dx/Math.max(45,width*.14)))}setDrag(0);setTilt({x:0,y:0})};
 return <div className="book-orbit" dir="rtl" aria-label="مكتبة اللغات المدارية" data-selected-language={book.langCode} data-reduced-motion={reduced}>
  <p className="orbit-instructions" id="orbit-help">اسحب الكتب بالماوس أو اسحب بإصبعك. اختار اللغة، ثم افتح كتابها. تقدر تستخدم الأسهم أو قائمة اللغات.</p>
  <div className="orbit-stage" ref={stage} role="group" aria-describedby="orbit-help" tabIndex={0} aria-label="تدوير كتب اللغات" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'){e.preventDefault();choose(selected-1)}if(e.key==='ArrowLeft'){e.preventDefault();choose(selected+1)}if(e.key==='Home'){e.preventDefault();choose(0)}if(e.key==='End'){e.preventDefault();choose(books.length-1)}}}
   onPointerDown={e=>{if(e.button!==0)return;pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,dx:0};setTilt({x:0,y:0})}}
   onPointerMove={e=>{const p=pointer.current;if(p&&p.id===e.pointerId){const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.moved&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){p.moved=true;e.currentTarget.setPointerCapture(e.pointerId)}if(p.moved){p.dx=Math.max(-width,Math.min(width,dx));setDrag(p.dx)}}else if(e.pointerType==='mouse'&&!reduced){const r=e.currentTarget.getBoundingClientRect();setTilt({x:(e.clientX-r.x-r.width/2)/r.width*7,y:(e.clientY-r.y-r.height/2)/r.height*4})}}}
   onPointerUp={()=>finish()} onPointerCancel={()=>finish(true)} onLostPointerCapture={e=>{if(e.target===e.currentTarget)finish()}} onPointerLeave={()=>{if(!pointer.current)setTilt({x:0,y:0})}}>
   <div className="orbit-nebula" aria-hidden="true"/><div className="orbit-ring" aria-hidden="true"/><div className="orbit-ring orbit-ring-inner" aria-hidden="true"/>
   {books.map((b,i)=>{const a=(i-selected-drag/Math.max(65,width*.14))*2*Math.PI/books.length;const depth=(Math.cos(a)+1)/2;const x=Math.sin(a)*Math.min(width*.37,390);const y=-60*(1-depth);const scale=.43+.57*depth;return <button key={b.id} type="button" className={'orbit-book '+(i===index?'is-selected':'')} data-language={b.langCode} aria-label={'اختار '+b.title} aria-pressed={i===index} tabIndex={i===index?0:-1} onClick={()=>{if(!suppress.current)choose(selected+((i-index+books.length*1.5)%books.length-books.length/2))}} style={{left:'50%',top:'47%',zIndex:Math.round(depth*100),opacity:.38+.62*depth,transform:`translate(-50%,-50%) translate3d(${x}px,${y}px,0) scale(${scale}) rotateY(${reduced?0:-Math.sin(a)*25+tilt.x}deg) rotateX(${reduced?0:-tilt.y}deg)`,transition:reduced||pointer.current?.moved?'none':undefined,'--book-color':b.color} as React.CSSProperties}>
    <img src={b.img} alt="" draggable={false} width={210} height={280}/><span className="orbit-book-name">{b.flag} {b.title.replace('اللغة ','')}</span>
   </button>})}
  </div>
  <a href="/books" className="orbit-trial-link">كل كتب اللغات ←</a><div className="orbit-selection"><span className="orbit-eyebrow">كتاب الرحلة · {index+1} / {books.length}</span><h3 aria-live="polite" aria-atomic="true">{book.flag} {book.title}</h3><p>{book.desc}</p><span className="orbit-availability">{book.available?'ابدأ الرحلة':'قريبًا'}</span><div className="orbit-actions"><button type="button" aria-label="الكتاب السابق" onClick={()=>choose(selected-1)}>→</button><a href={book.route} className="orbit-open">{book.available?'افتح كتاب '+book.title.replace('اللغة ',''):'اعرف المزيد عن '+book.title.replace('اللغة ','')}</a><button type="button" aria-label="الكتاب التالي" onClick={()=>choose(selected+1)}>←</button></div></div>
  <label className="orbit-picker">اختيار اللغة مباشرة<select value={book.id} onChange={e=>choose(books.findIndex(b=>b.id===Number(e.target.value)))}>{books.map(b=><option key={b.id} value={b.id}>{b.flag} {b.title}{b.available?'':' · قريبًا'}</option>)}</select></label>
 </div>;
}
