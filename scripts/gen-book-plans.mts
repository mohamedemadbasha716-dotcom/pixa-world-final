// Generates the plans for the lessons the grade maps actually serve.
//
// The persistence contract (src/lib/adventure/plan.ts) builds its English plans from
// catalog.json, whose English side is the five-maps-by-five-lessons draft: hello, numbers,
// family, colours, body and the rest of the twenty-five. The maps a child opens are the
// ministry books' units (u1l1, g1u2l1 ... g1u3l12l1), and not one of those ids is in that
// catalog. With persistence on, bootstrapFor's allowed list holds plan ids only, so every
// station on every grade map is locked, and an attempt would not begin.
//
// This script writes the missing plans using the same rule plan.ts already applies to English:
// per teaching item a write, a speech and a use stage, then the lesson's own tasks. The result
// is a static JSON next to catalog.json, because plan.ts is imported by build scripts that run
// under plain tsx and cannot import the server-only curriculum at runtime.
//
// Run: npx tsx --import ./qa/register-hooks.mjs scripts/gen-book-plans.mts
// It rewrites src/lib/adventure/plans-book.json. Review the diff; nothing reads it until
// plan.ts imports it.
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// .tsx/.ts extension imports are not allowed here, so the module is resolved by path without one.
const {mapLessons}=await import('../src/lib/englishAdventure/member.server');

type Stage={id:string;kind:string;expected:string;caseLocale?:string;technicalSkip?:boolean;review?:boolean;listening?:boolean;english?:boolean};
type Plan={language:string;lessonId:string;order:number;map:number;lesson:number;stages:Stage[]};

const maps=['1','2','3','4','5','6'];
const plans:Plan[]=[];let ord=0;
const seen=new Set<string>();

for(const mapId of maps){
 const lessons:any[]=mapLessons(mapId as any);
 lessons.forEach((l:any,index:number)=>{
  if(seen.has(l.id))return;
  seen.add(l.id);
  const stages:Stage[]=[];
  // The teaching items' own stages, in the order the player draws them. A teach card is not a
  // stage: the player walks past it in the document without calling the server.
  const teach=(l.tasks||[]).filter((t:any)=>t.type==='word-write'||t.type==='word-speech'||t.type==='word-use'||t.type==='word-order');
  for(const t of teach){
   const kind=t.type==='word-write'?'word-write':t.type==='word-speech'?'speech':t.type;
   stages.push({id:String(t.id),kind,expected:String(t.answer??t.text??''),...(kind==='word-write'||kind==='word-use'||kind==='word-order'?{caseLocale:'en'}:{}),
        ...(kind==='word-write'?{english:true,technicalSkip:true}:{}),...(t.type==='word-speech'?{technicalSkip:true}:{})});
  }
  // The lesson's own activities, which the player draws after the teaching block.
  for(const t of (l.tasks||[])){
   if(teach.includes(t))continue;
   if(t.type==='word-teach')continue;
   stages.push({id:String(t.id),kind:String(t.type),expected:String(t.answer??''),technicalSkip:t.type==='speech',review:t.review===true,listening:t.listening===true,english:true});
  }
  const ids=new Set<string>();
  for(const s of stages){
   if(ids.has(s.id))throw new Error(`${l.id}: duplicate stage id ${s.id}`);
   ids.add(s.id);
  }
  plans.push({language:'en',lessonId:String(l.id),order:++ord,map:Number(mapId),lesson:index+1,stages});
 });
}

// ord must be unique inside a catalog version, so the sequence is global across maps, not
// per map: the first version of this file restarted at 1 on every map and the insert was refused
// by adventure_catalog_catalog_version_language_ord_key.
plans.sort((a,b)=>a.lessonId.localeCompare(b.lessonId));
plans.forEach((p,i)=>{p.order=i+1});
// Stages are stored as one JSON string per lesson, not as nested objects. TypeScript infers the
// shape of an imported .json file at build time, and 5,574 stage objects became a literal type big
// enough to kill the Vercel builder's TypeScript step (CI survived it on a larger runner). A string
// costs nothing to infer and nothing to parse. The plans themselves are unchanged.
const encoded=plans.map(p=>({...p,stages:JSON.stringify(p.stages)}));
const body=JSON.stringify({plans:encoded},null,1);
const hash=createHash('sha256').update(body).digest('hex').slice(0,12);
const out={version:'adventure-book-'+hash,generatedFrom:'mapLessons(1..6)',plans:encoded};
writeFileSync('src/lib/adventure/plans-book.json',JSON.stringify(out,null,1)+'\n');
const stages=plans.reduce((n,p)=>n+p.stages.length,0);
console.log(`${plans.length} lesson plans, ${stages} stages, version adventure-book-${hash}`);
for(const p of plans.slice(0,6))console.log(' ',p.lessonId,p.stages.length,'stages');
