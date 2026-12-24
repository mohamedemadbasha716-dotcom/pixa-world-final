// Local-only harness: serves the member iframe exactly as the member branch of
// /api/english-adventure/[resource] builds it, with a fake in-memory server for the shared contract.
// No Supabase, no network beyond loopback.
import http from 'node:http';
import res from '../1-english-adventure-resources.json' with {type:'json'};
const {memberApp,memberStyles,mapLessons,publicLesson}=await import('../src/lib/englishAdventure/member.server.ts');
const {bundledAudio,audioPhrases}=await import('../src/lib/englishAdventure/audio.server.ts');
const {mapOneModules}=await import('../src/lib/englishAdventure/mapOne.server.ts');
const {mapTwoModules}=await import('../src/lib/englishAdventure/mapTwo.server.ts');
const {palette}=await import('../src/lib/englishAdventure/curriculum.server.js');
export type Fake={completed:Set<string>;specialized:boolean;attempts:Map<string,any>;log:any[];ids:string[]};
export function makeFake(specializedDone=true):Fake{return {completed:new Set(),specialized:specializedDone,attempts:new Map(),log:[],ids:[]}}
const order=['1','2','3','4','5'].flatMap(m=>mapLessons(m as any).map((l:any)=>l.id as string));
export function allowed(f:Fake){return order.filter((id,i)=>i===0||order.slice(0,i).every(p=>f.completed.has(p)))}
function stagesFor(f:Fake,lessonId:string){
 const l=order.indexOf(lessonId);let lesson:any;for(const m of ['1','2','3','4','5'])lesson=lesson||mapLessons(m as any).find((x:any)=>x.id===lessonId);
 const pre:string[]=[];if(lessonId==='hello'&&!f.specialized)pre.push('en-alpha:A:letter','en-alpha:A:word');
 return {lesson,ids:[...pre,...lesson.tasks.map((t:any)=>t.id)],pre:pre.length};
}
import fs from 'node:fs';
// Test-only: serve the real base64 assets from the root JSON resources, as the real (authenticated) assets route does.
const ART:Record<string,string>={};for(const f of ['1-english-adventure-resources.json','3-english-adventure-art.json','4-english-adventure-audio.json','5-2-english-adventure-resources.json','6-2-english-adventure-resources-2.json','7-2-english-adventure-resources-3.json']){try{Object.assign(ART,JSON.parse(fs.readFileSync(f,'utf8')).assets||{})}catch{}}
export async function start(f:Fake,port=0){
 const server=http.createServer(async(req,rsp)=>{
  const url=new URL(req.url!,'http://x');const p=url.pathname.replace('/api/english-adventure/','');const map=url.searchParams.get('map')||'1';
  const send=(body:any,type='application/json',status=200)=>{rsp.writeHead(status,{'Content-Type':type});rsp.end(typeof body==='string'?body:JSON.stringify(body))};
  let body='';for await(const c of req)body+=c;
  if(p==='play'){let t=res.ui.play.replace('href="styles.css"','href="style"').replace('src="app.js"','src="app"');t=t.replace('href="style"','href="style?map='+map+'"').replace('src="app"','src="app?map='+map+'"');return send(t,'text/html')}
  if(p==='style'){let t=res.ui.style.replaceAll('assets/','/api/english-adventure/assets/')+memberStyles(map as any);return send(t,'text/css')}
  if(p==='app')return send(memberApp(res.ui.app,map as any),'text/javascript');
  if(p==='curriculum'){const ls=mapLessons(map as any).map(({tasks,...l}:any)=>({...l,tasks:[]}));return send('export const lessons='+JSON.stringify(ls)+';export const allLessons=lessons;export const palette='+JSON.stringify(palette)+';','text/javascript')}
  if(p==='audio')return send('export const audioFiles={};export const audioPhrases='+JSON.stringify(audioPhrases)+';','text/javascript');
  const mods:any={'device-audio':mapTwoModules.deviceAudio,journey:mapOneModules.journey,mechanics:mapTwoModules.source,garden:mapTwoModules.garden,scenes:mapTwoModules.scenes,speech:mapTwoModules.speech};
  if(mods[p])return send(mods[p],'text/javascript');
  // identity-art: the member app's own background and mascot art. The product serves these from
  // /api/english-adventure/identity-art/<name> (src/app/api/english-adventure/identity-art/[name]/
  // route.ts, public list of names); the harness used to answer 404 for them, so every QA
  // screenshot of a lesson carried a broken-image icon in the header and beside the lesson pill.
  if(p.startsWith('identity-art/')){const name=p.slice('identity-art/'.length);try{const b=await import('../src/lib/readArt.ts').then(m=>m.readArt('identity/'+name));rsp.writeHead(200,{'Content-Type':'image/webp'});return rsp.end(Buffer.from(await b.arrayBuffer()))}catch{return send('','image/webp',404)}}
  if(p.startsWith('assets/')){const key=decodeURIComponent(p.slice(7));const b=ART[key];if(!b)return send('','image/webp',404);rsp.writeHead(200,{'Content-Type':key.endsWith('.mp3')?'audio/mpeg':'image/webp'});return rsp.end(Buffer.from(b,'base64'))}
  if(p==='bootstrap'){const a=allowed(f);return send({userId:'u',admin:false,saving:true,allowed:a,completed:[...f.completed],best:0,maps:['1','2','3','4','5'].map(m=>({id:m,open:mapLessons(m as any).some((l:any)=>a.includes(l.id))}))})}
  if(p.startsWith('lesson')){const id=url.searchParams.get('id')!;if(!allowed(f).includes(id))return send({error:'x'},'application/json',403);let lesson:any;for(const m of ['1','2','3','4','5'])lesson=lesson||mapLessons(m as any).find((x:any)=>x.id===id);return send(publicLesson(lesson))}
  if(p==='attempt'){
   const b=JSON.parse(body);f.log.push(b);
   if(b.action==='begin'){
    if(!allowed(f).includes(b.lessonId))return send({error:'lesson_locked'},'application/json',403);
    const {ids,lesson}=stagesFor(f,b.lessonId);
    let a=[...f.attempts.values()].find(x=>x.lessonId===b.lessonId&&!x.terminal);
    let resumed=true;if(!a){a={id:'att'+f.attempts.size,lessonId:b.lessonId,index:0,revision:0,review:0,terminal:false,ids,lesson};f.attempts.set(a.id,a);resumed=false}
    return send({attemptId:a.id,revision:a.revision,index:a.index,stage:a.ids[a.index]??null,resumed,saved:true,stageIds:a.ids});
   }
   const a=f.attempts.get(b.attemptId);if(!a||a.revision!==b.revision)return send({error:'x'},'application/json',409);
   if(a.ids[a.index]!==b.taskId)return send({error:'x'},'application/json',409);
   const task=a.lesson.tasks.find((t:any)=>t.id===b.taskId);const correct=String(task.answer).trim()===String(b.answer).trim();
   const adv=correct||!!task.review;if(adv){a.index++;if(task.review&&correct&&!(task.listening&&b.readingAlternative))a.review++}a.revision++;
   const reviews=a.lesson.tasks.filter((t:any)=>t.review).length;const done=a.index===a.ids.length;const passed=done&&(!reviews||a.review>=Math.ceil(reviews*.8));
   if(done&&!passed)a.terminal=true;if(passed)f.completed.add(a.lessonId);
   return send({correct,advanced:adv,index:a.index,stage:a.ids[a.index]??null,revision:a.revision,completed:passed,complete:passed,finished:done,score:a.review,saved:true});
  }
  send('nf','text/plain',404);
 });
 await new Promise<void>(r=>server.listen(port,'127.0.0.1',()=>r()));
 return {server,port:(server.address() as any).port as number};
}
export const answerOf=(map:string,lessonId:string)=>{const l=mapLessons(map as any).find((x:any)=>x.id===lessonId);return l};
