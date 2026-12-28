// Local-only harness: serves the member iframe exactly as the member branch of
// /api/english-adventure/[resource] builds it, with a fake in-memory server for the shared contract.
// No Supabase, no network beyond loopback.
import http from 'node:http';
import res from '../1-english-adventure-resources.json' with {type:'json'};
const {identityMemberApp}=await import('../src/lib/englishAdventure/identityPractice.server.ts');
const {memberApp,memberStyles,mapLessons,publicLesson}=await import('../src/lib/englishAdventure/member.server.ts');
const {applyWordOrder}=await import('../src/lib/englishAdventure/lessonOrder.ts');
const {bundledAudio,audioPhrases}=await import('../src/lib/englishAdventure/audio.server.ts');
const {mapOneModules}=await import('../src/lib/englishAdventure/mapOne.server.ts');
const {mapTwoModules}=await import('../src/lib/englishAdventure/mapTwo.server.ts');
const {unitMapApp,unitMapStyles}=await import('../src/lib/englishAdventure/unitMap.server.ts');
const {mapName}=await import('../src/lib/englishAdventure/member.server.ts');
const {palette}=await import('../src/lib/englishAdventure/curriculum.server.js');
export type Fake={completed:Set<string>;specialized:boolean;attempts:Map<string,any>;log:any[];ids:string[]};
export function makeFake(specializedDone=true):Fake{return {completed:new Set(),specialized:specializedDone,attempts:new Map(),log:[],ids:[]}}
const order=['1','2','3','4','5'].flatMap(m=>mapLessons(m as any).map((l:any)=>l.id as string));
export function allowed(f:Fake){return order.filter((id,i)=>i===0||order.slice(0,i).every(p=>f.completed.has(p)))}
// The server's cursor runs over GRADED stages. A teach card is not one: the player advances past it
// in the document without a call (teaching.server.ts teachNext), which is why the real plan
// (src/lib/adventure/plan.ts, English branch) builds stages from the teaching items' write/speech/use
// cards and from the lesson's own tasks, and never from a teach card. This models that rule for the
// book lessons, whose ids the shipped catalog does not carry.
export function stagesOf(lessonId:string){
 let lesson:any;for(const m of ['1','2','3','4','5'])lesson=lesson||mapLessons(m as any).find((x:any)=>x.id===lessonId);
 if(!lesson)throw new Error('unknown_lesson');
 // The player applies the word order to the lesson before it draws it; the plan that grades the
 // walk must be the same order, or every card after the first reordering is out of sequence.
 const ordered=(applyWordOrder as any)({tasks:lesson.tasks}).tasks;
 const stages=ordered.filter((t:any)=>t.type!=='word-teach').map((t:any)=>({id:String(t.id),expected:String(t.answer??''),technicalSkip:t.type==='word-speech'||t.technicalSkip===true,review:t.review===true}));
 return {lesson,stages};
}
function stagesFor(f:Fake,lessonId:string){
 const {lesson,stages}=stagesOf(lessonId);
 const pre:{id:string;expected:string;technicalSkip:boolean;review:boolean}[]=[];
 if(lessonId==='hello'&&!f.specialized)pre.push({id:'en-alpha:A:letter',expected:'A',technicalSkip:false,review:false},{id:'en-alpha:A:word',expected:'apple',technicalSkip:false,review:false});
 return {lesson,stages:[...pre,...stages],pre:pre.length};
}
// English answers are compared on their words, as acceptStage does: case, spacing and punctuation
// are ignored, the words and their order are not.
const skeleton=(x:unknown)=>String(x??'').normalize('NFC').replace(/[\u2019\u2018]/g,"'").toLowerCase().replace(/[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026-]/g,' ').replace(/\s+/g,' ').trim();
import fs from 'node:fs';
// Test-only: serve the real base64 assets from the root JSON resources, as the real (authenticated) assets route does.
const ART:Record<string,string>={};for(const f of ['1-english-adventure-resources.json','3-english-adventure-art.json','4-english-adventure-audio.json','5-2-english-adventure-resources.json','6-2-english-adventure-resources-2.json','7-2-english-adventure-resources-3.json']){try{Object.assign(ART,JSON.parse(fs.readFileSync(f,'utf8')).assets||{})}catch{}}
export async function start(f:Fake,port=0){
 const server=http.createServer(async(req,rsp)=>{
  const url=new URL(req.url!,'http://x');const p=url.pathname.replace('/api/english-adventure/','');const map=url.searchParams.get('map')||'1';
  const send=(body:any,type='application/json',status=200)=>{rsp.writeHead(status,{'Content-Type':type});rsp.end(typeof body==='string'?body:JSON.stringify(body))};
  let body='';for await(const c of req)body+=c;
  if(p==='play'){let t=res.ui.play.replace('href="styles.css"','href="style"').replace('src="app.js"','src="app"');
   /* The route hands the member variant to the page itself: on ?identity=1 it appends identity and
      the lesson to the page's own style and app URLs (route.ts:83). Without that here the page asked
      for the plain member app, so a walk that said identity=1 was still walking the other variant. */
   const identPlay=url.searchParams.get('identity')==='1';
   const extraPlay=identPlay?'&identity=1&lesson='+encodeURIComponent(url.searchParams.get('lesson')||'u1l1'):'';
   t=t.replace('href="style"','href="style?map='+map+extraPlay+'"').replace('src="app"','src="app?map='+map+extraPlay+'"');return send(t,'text/html')}
  // The same order the route builds a learner page in (src/app/api/english-adventure/[resource]/
  // route.ts): memberApp first, then unitMapApp, and the styles the same way. Without unitMapApp
  // the harness booted a map 1 learner straight onto the station screen, while a child lands on
  // the unit map and taps a unit first - a flow the suite was not testing.
  if(p==='style'){let t=res.ui.style.replaceAll('assets/','/api/english-adventure/assets/')+memberStyles(map as any)+unitMapStyles;return send(t,'text/css')}
  if(p==='app'){const code=unitMapApp(memberApp(res.ui.app,map as any),mapName(map));
   /* The owner's page builds the identity member variant, not the practice one. Serving it here on
      ?identity=1 is the only way to walk the code he actually runs. */
   const ident=url.searchParams.get('identity')==='1';
   return send(ident?identityMemberApp(code,url.searchParams.get('lesson')||'u1l1'):code,'text/javascript')}
  if(p==='curriculum'){const ls=mapLessons(map as any).map(({tasks,...l}:any)=>({...l,tasks:[]}));return send('export const lessons='+JSON.stringify(ls)+';export const allLessons=lessons;export const palette='+JSON.stringify(palette)+';','text/javascript')}
  if(p==='audio')return send('export const audioFiles={};export const audioPhrases='+JSON.stringify(audioPhrases)+';','text/javascript');
  const mods:any={'device-audio':mapTwoModules.deviceAudio,journey:mapOneModules.journey,mechanics:mapTwoModules.source,garden:mapTwoModules.garden,scenes:mapTwoModules.scenes,speech:mapTwoModules.speech};
  if(mods[p])return send(mods[p],'text/javascript');
  // identity-art: the member app's own background and mascot art. The product serves these from
  // /api/english-adventure/identity-art/<name> (src/app/api/english-adventure/identity-art/[name]/
  // route.ts, public list of names); the harness used to answer 404 for them, so every QA
  // screenshot of a lesson carried a broken-image icon in the header and beside the lesson pill.
  // public/ files the app loads by URL: the guide's audio, including Leo's lines.
  if(p.replace(/^\/+/,'').startsWith('guide/')){const name=p.replace(/^\/+/,'').slice('guide/'.length);try{const {readFileSync}=await import('node:fs');const b=readFileSync(new URL('../public/guide/'+name,import.meta.url));rsp.writeHead(200,{'Content-Type':name.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});return rsp.end(b)}catch{return send('','text/plain',404)}}
  if(p.startsWith('identity-art/')){const name=p.slice('identity-art/'.length);try{const b=await import('../src/lib/readArt.ts').then(m=>m.readArt('identity/'+name));rsp.writeHead(200,{'Content-Type':'image/webp'});return rsp.end(Buffer.from(await b.arrayBuffer()))}catch{return send('','image/webp',404)}}
  // The app's own public art, at the path the app serves it from: the card's boy lives in
 // public/characters and the real build answers /characters/... for it.
 if(p.replace(/^\/+/,'').startsWith('characters/')){const name=p.replace(/^\/+/,'');try{const {readFileSync}=await import('node:fs');const b2=readFileSync(new URL('../public/'+name,import.meta.url));rsp.writeHead(200,{'Content-Type':'image/webp'});return rsp.end(b2)}catch{return send('','image/webp',404)}}
 if(p.startsWith('assets/')){const key=decodeURIComponent(p.slice(7));const b=ART[key];if(!b)return send('','image/webp',404);rsp.writeHead(200,{'Content-Type':key.endsWith('.mp3')?'audio/mpeg':'image/webp'});return rsp.end(Buffer.from(b,'base64'))}
  if(p==='bootstrap'){const a=allowed(f);return send({userId:'u',admin:false,saving:true,allowed:a,completed:[...f.completed],best:0,maps:['1','2','3','4','5'].map(m=>({id:m,open:mapLessons(m as any).some((l:any)=>a.includes(l.id))}))})}
  if(p.startsWith('lesson')){const id=url.searchParams.get('id')!;if(!allowed(f).includes(id))return send({error:'x'},'application/json',403);let lesson:any;for(const m of ['1','2','3','4','5'])lesson=lesson||mapLessons(m as any).find((x:any)=>x.id===id);return send(publicLesson(lesson))}
  if(p==='attempt'){
   const b=JSON.parse(body);f.log.push(b);
   if(b.action==='begin'){
    if(!allowed(f).includes(b.lessonId))return send({error:'lesson_locked'},'application/json',403);
    const {stages,lesson}=stagesFor(f,b.lessonId);
    let a=[...f.attempts.values()].find(x=>x.lessonId===b.lessonId&&!x.terminal);
    let resumed=true;if(!a){a={id:'att'+f.attempts.size,lessonId:b.lessonId,index:0,revision:0,review:0,terminal:false,stages,lesson};f.attempts.set(a.id,a);resumed=false}
    return send({attemptId:a.id,revision:a.revision,index:a.index,stage:a.stages[a.index]?.id??null,resumed,saved:true,stageIds:a.stages.map((s:any)=>s.id)});
   }
   const a=f.attempts.get(b.attemptId);if(!a||a.revision!==b.revision)return send({error:'x'},'application/json',409);
   if(a.index>=a.stages.length)return send({error:'attempt_finished'},'application/json',409);
   const stage=a.stages[a.index];(f as any).submits=((f as any).submits||[]);(f as any).submits.push({sent:b.taskId,gradedAs:stage?a.stages[a.index].id:null,index:a.index,answer:b.answer,outcome:b.outcome});if(stage.id!==b.taskId)return send({error:'out_of_sequence'},'application/json',409);
   const skip=b.outcome==='technical-skip';
   if(skip&&!stage.technicalSkip)return send({error:'forbidden'},'application/json',403);
   const correct=!skip&&skeleton(b.answer)===skeleton(stage.expected);
   const adv=correct||skip;if(adv){a.index++;if(stage.review&&correct&&!b.readingAlternative)a.review++}a.revision++;
   const reviews=a.stages.filter((s:any)=>s.review).length;const done=a.index===a.stages.length;const passed=done&&(!reviews||a.review>=Math.ceil(reviews*.8));
   if(done&&!passed)a.terminal=true;if(passed)f.completed.add(a.lessonId);
   return send({correct,advanced:adv,index:a.index,stage:a.stages[a.index]?.id??null,revision:a.revision,completed:passed,complete:passed,finished:done,score:a.review,saved:true});
  }
  send('nf','text/plain',404);
 });
 await new Promise<void>(r=>server.listen(port,'127.0.0.1',()=>r()));
 return {server,port:(server.address() as any).port as number};
}
export const answerOf=(map:string,lessonId:string)=>{const l=mapLessons(map as any).find((x:any)=>x.id===lessonId);return l};
