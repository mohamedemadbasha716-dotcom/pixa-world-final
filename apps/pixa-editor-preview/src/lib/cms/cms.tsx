'use client';
// Click-to-edit layer (preview). Reads overrides from cms_kv with fallback to the code values.
// Edit mode needs the owner session AND the edit flag. Everyone else gets the plain page.
import {createContext,useContext,useEffect,useMemo,useState,type ReactNode,type CSSProperties,type ElementType} from 'react';
import {supabase as appClient} from '@/lib/supabase';
import {createClient} from '@supabase/supabase-js';
// Separate owner client: its own storage key, never touches the app's cookie session.
const TOK='pixa-cms-tok';
const mk=()=>createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{global:{headers:{Authorization:'Bearer '+(sessionStorage.getItem(TOK)||'')}},auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});

type KV={text:Record<string,string>;theme:Record<string,string>;asset:Record<string,string>};
type Ctx={kv:KV;edit:boolean;reload:()=>void};
const empty:KV={text:{},theme:{},asset:{}};
const C=createContext<Ctx>({kv:empty,edit:false,reload:()=>{}});
const FLAG='pixa-cms-edit';

export function CmsProvider({children}:{children:ReactNode}){
  const [kv,setKv]=useState<KV>(empty);const [edit,setEdit]=useState(false);const [sel,setSel]=useState<{key:string;kind:string;def:string;ck?:string;dc?:string}|null>(null);
  const reload=async()=>{try{const {data}=await appClient.from('cms_kv').select('kind,key,value');if(!data)return;const n:KV={text:{},theme:{},asset:{}};for(const r of data as any[]){if(r.kind==='text'&&typeof r.value?.text==='string')n.text[r.key]=r.value.text;else if(r.kind==='theme'&&r.value?.color)n.theme[r.key]=r.value.color;else if(r.kind==='asset'&&r.value?.url)n.asset[r.key]=r.value.url}setKv(n)}catch{}};
  useEffect(()=>{reload();
    (async()=>{try{
      const h=new URLSearchParams(location.hash.replace(/^#/,''));const a=h.get('cms_a');
      if(a){history.replaceState(null,'',location.pathname+location.search);sessionStorage.setItem(TOK,a);sessionStorage.setItem(FLAG,'1')}
      if(new URLSearchParams(location.search).get('cms')==='off'){sessionStorage.removeItem(FLAG);sessionStorage.removeItem(TOK)}
      if(sessionStorage.getItem(FLAG)!=='1'||!sessionStorage.getItem(TOK))return;
      const {data,error:re}=await mk().rpc('pixa_is_owner');if(re)sessionStorage.setItem('pixa-cms-err','rpc:'+re.message);if(data===true)setEdit(true);
    }catch(e:any){sessionStorage.setItem('pixa-cms-err','ex:'+(e?.message||e))}})();
  },[]);
  useEffect(()=>{if(!edit)return;
    const st=document.createElement('style');st.textContent='[data-cms-key]{outline:2px dashed #38bdf8aa;outline-offset:2px;cursor:pointer!important}[data-cms-key]:hover{outline:3px solid #f59e0b;background-color:#f59e0b22}[data-cms-key].cms-sel{outline:3px solid #22c55e}';document.head.appendChild(st);
    const onClick=(e:MouseEvent)=>{const t=(e.target as HTMLElement)?.closest?.('[data-cms-key]') as HTMLElement|null;if(!t||(e.target as HTMLElement).closest('#cms-panel'))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      document.querySelectorAll('.cms-sel').forEach(x=>x.classList.remove('cms-sel'));t.classList.add('cms-sel');
      setSel({key:t.dataset.cmsKey!,kind:t.dataset.cmsKind||'text',def:t.dataset.cmsDef||'',ck:t.dataset.cmsCk,dc:t.dataset.cmsDc})};
    const block=(e:Event)=>{const t=(e.target as HTMLElement)?.closest?.('[data-cms-key]');if(t&&!(e.target as HTMLElement).closest('#cms-panel')){e.preventDefault();e.stopPropagation()}};
    document.addEventListener('click',onClick,true);document.addEventListener('submit',block,true);
    return()=>{document.removeEventListener('click',onClick,true);document.removeEventListener('submit',block,true);st.remove()}},[edit]);
  const v=useMemo(()=>({kv,edit,reload}),[kv,edit]);
  return <C.Provider value={v}>{children}{edit&&<Panel sel={sel} close={()=>{document.querySelectorAll('.cms-sel').forEach(x=>x.classList.remove('cms-sel'));setSel(null)}} kv={kv} reload={reload}/>}</C.Provider>
}

function Panel({sel,close,kv,reload}:{sel:any;close:()=>void;kv:KV;reload:()=>void}){
  const [val,setVal]=useState('');const [col,setCol]=useState('#ffffff');const [msg,setMsg]=useState('');const [file,setFile]=useState<File|null>(null);
  useEffect(()=>{if(!sel)return;setMsg('');setFile(null);
    const cur=sel.kind==='asset'?(kv.asset[sel.key]||sel.def):sel.kind==='theme'?(kv.theme[sel.key]||sel.def):(kv.text[sel.key]??sel.def);setVal(cur);
    if(sel.ck)setCol(kv.theme[sel.ck]||sel.dc||'#ffffff');
    if(sel.kind==='theme')setCol(kv.theme[sel.key]||sel.def||'#ffffff')},[sel?.key]);
  const now=new Date().toISOString();const supabase=mk();
  const save=async()=>{setMsg('...');try{
    if(sel.kind==='text'){const {error}=await supabase.from('cms_kv').upsert({kind:'text',key:sel.key,value:{text:val},updated_at:now});if(error)throw error;
      if(sel.ck){const {error:e2}=await supabase.from('cms_kv').upsert({kind:'theme',key:sel.ck,value:{color:col},updated_at:now});if(e2)throw e2}}
    else if(sel.kind==='theme'){const {error}=await supabase.from('cms_kv').upsert({kind:'theme',key:sel.key,value:{color:col},updated_at:now});if(error)throw error}
    else{if(!file)throw new Error('اختار صورة');if(file.size>5e6)throw new Error('الملف أكبر من 5MB');const ext=(file.name.split('.').pop()||'png').toLowerCase().replace(/[^a-z0-9]/g,'');const path=sel.key.replace(/[^a-zA-Z0-9._-]/g,'_')+'-'+Date.now()+'.'+ext;
      const up=await supabase.storage.from('cms-assets').upload(path,file,{upsert:true,contentType:file.type});if(up.error)throw up.error;
      const url=supabase.storage.from('cms-assets').getPublicUrl(path).data.publicUrl;const {error}=await supabase.from('cms_kv').upsert({kind:'asset',key:sel.key,value:{url},updated_at:now});if(error)throw error}
    setMsg('✅ اتحفظ');reload()}catch(e:any){setMsg('❌ '+(e?.message||'تعذر الحفظ'))}};
  const reset=async()=>{setMsg('...');const del=async(kind:string,key:string)=>supabase.from('cms_kv').delete().eq('kind',kind).eq('key',key);
    const r=await del(sel.kind,sel.key);if(sel.ck)await del('theme',sel.ck);setMsg(r.error?'❌ '+r.error.message:'✅ رجع للأصل');reload()};
  const box:CSSProperties={position:'fixed',insetInline:0,bottom:0,zIndex:2147483647,background:'#0b1220',color:'#fff',borderTop:'2px solid #38bdf8',padding:'10px 14px',font:'14px Arial',direction:'rtl',maxHeight:'45vh',overflow:'auto'};
  const b=(c:string):CSSProperties=>({background:c,color:'#fff',border:0,borderRadius:8,padding:'7px 14px',fontWeight:700,cursor:'pointer'});
  return <div id="cms-panel" style={box}><div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
    <b>وضع التعديل</b><span style={{opacity:.7}}>{sel?sel.key:'اضغط على أي نص أو صورة أو لون معلّم'}</span><span style={{flex:1}}/>
    <a href="https://pixa-admin.vercel.app" target="_blank" rel="noreferrer" style={{color:'#7dd3fc'}}>السجل والتراجع</a>
    <button style={b('#475569')} onClick={()=>{sessionStorage.removeItem(FLAG);sessionStorage.removeItem(TOK);location.reload()}}>خروج من التعديل</button></div>
    {sel&&<div style={{display:'flex',gap:8,alignItems:'flex-start',flexWrap:'wrap',marginTop:8}}>
      {sel.kind==='text'&&<textarea aria-label="النص" value={val} onChange={e=>setVal(e.target.value)} rows={2} style={{flex:'1 1 300px',background:'#000a',color:'#fff',border:'1px solid #fff4',borderRadius:8,padding:8,font:'inherit'}}/>}
      {sel.kind==='asset'&&<><img src={val} alt="" style={{height:60,objectFit:'contain',background:'#333',borderRadius:8}}/><input aria-label="صورة" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/></>}
      {(sel.kind==='theme'||sel.ck)&&<label>اللون <input aria-label="اللون" type="color" value={/^#[0-9a-f]{6}$/i.test(col)?col:'#ffffff'} onChange={e=>setCol(e.target.value)}/></label>}
      <button style={b('#16a34a')} onClick={save}>حفظ</button><button style={b('#b45309')} onClick={reset}>رجوع للأصل</button><button style={b('#334155')} onClick={close}>إغلاق</button><span role="status">{msg}</span></div>}
  </div>
}

export function useCms(){return useContext(C)}
/** Text with override. Renders default when there is no override or no provider data yet. */
export function T({k,d,ck,dc,as,style,className}:{k:string;d:string;ck?:string;dc?:string;as?:ElementType;style?:CSSProperties;className?:string}){
  const {kv,edit}=useContext(C);const Tag:any=as||'span';const text=kv.text[k]??d;const color=ck?kv.theme[ck]:undefined;
  const st:CSSProperties|undefined=color?{...style,color,WebkitTextFillColor:color}:style;
  return <Tag className={className} style={st} {...(edit?{'data-cms-key':k,'data-cms-kind':'text','data-cms-def':d,'data-cms-ck':ck,'data-cms-dc':dc}:{})}>{text}</Tag>
}
/** Image with override. */
export function CmsImg({k,src,alt='',className,style,width,height}:{k:string;src:string;alt?:string;className?:string;style?:CSSProperties;width?:number;height?:number}){
  const {kv,edit}=useContext(C);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={kv.asset[k]||src} alt={alt} className={className} style={style} width={width} height={height} {...(edit?{'data-cms-key':k,'data-cms-kind':'asset','data-cms-def':src}:{})}/>
}
/** Color override helper: spread attrs on the element, use value in style. */
export function useCmsColor(k:string,d:string){const {kv,edit}=useContext(C);return {value:kv.theme[k]||d,attrs:edit?{'data-cms-key':k,'data-cms-kind':'theme','data-cms-def':d}:{}}}
