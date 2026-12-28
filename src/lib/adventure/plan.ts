import catalog from './catalog.json';
import bookPlans from './plans-book.json';
import {teachingItemsFor} from '@/lib/englishAdventure/teaching-data';
import englishSpecialized from '@/lib/englishAdventure/specialized-manifest.json';
import {activitiesFor,isCorrect} from '../languageAdventure/engine.mjs';
// The version names everything the server grades against, so it has to move when the catalog does.
// The book's plans are a second, generated file (scripts/gen-book-plans.mts); the label carries both
// halves so a catalog row can never be activated for one without the other.
// The bump to catalog.version+':'+bookPlans.version is staged in migrations/book-plans.sql: it is
// only true once the active-catalog row names the same label, and until then a bump would make
// every save fail with catalog_stale. See that file's header.
// The label names everything the server grades against, so it has to match the rows the
// database actually has. Production keeps the label its own rows name. A preview build runs
// the book's label, which the generated rows carry: both versions exist side by side, and
// nothing a real child opens is affected. PIXA_CATALOG_VERSION still overrides either.
// The database's begin_attempt refuses any label that is not the active one, so a preview must
// grade against the active label too. The lesson's content does not depend on the label: the
// plan and the curriculum are code. PIXA_CATALOG_VERSION stays as an explicit override for a
// database whose active row names the book's label.
export const catalogVersion=process.env.PIXA_CATALOG_VERSION||catalog.version;
export const semanticHash=catalog.semanticHash;
export type Stage={id:string;kind:string;expected:string;caseLocale?:string;technicalSkip?:boolean;review?:boolean;listening?:boolean;english?:boolean};
export type LessonPlan={language:string;lessonId:string;order:number;map:number;lesson:number;stages:Stage[]};
const languages=['en','fr','it','ru','zh','ja','tr'] as const;
function alphaStages(lang:string,rows:any[]):Stage[]{
 const result:Stage[]=[];const sizes:Record<string,number[]>={fr:[5,5,5,5,6],it:[5,5,5,5,1,5],ru:[5,5,5,5,5,5,3],zh:Array(8).fill(5),ja:[5,5,5,5,5,5,5,5,5,1],tr:[5,5,5,5,5,4]};
 let offset=0;
 for(const size of sizes[lang]){const group=rows.slice(offset,offset+size);
  group.forEach((r:any[],j:number)=>{const i=offset+j;const word=lang==='ja'?r[3]:lang==='tr'?r[2]:r[1];const symbol=lang==='ja'||lang==='tr'?r[1]:r[0];
   result.push({id:`alpha:${i}:symbol`,kind:'alphabet-symbol',expected:symbol,...(['fr','it','ru'].includes(lang)?{caseLocale:lang}:{} )},{id:`alpha:${i}:word`,kind:'alphabet-word',expected:word,...(['fr','it','ru'].includes(lang)?{caseLocale:lang}:{} )},{id:`alpha:${i}:speech`,kind:'speech',expected:word,technicalSkip:true},...(['fr','it','tr'].includes(lang)?[{id:`alpha:${i}:use`,kind:'alphabet-use',expected:word}]:[]));
  });
  group.forEach((r:any[],j:number)=>result.push({id:`alpha:search:${offset+j}`,kind:'alphabet-search',expected:lang==='ja'?r[3]:lang==='tr'?r[2]:r[1]}));offset+=size;
 }
 return result;
}
function numbersStages(rows:any[],locale:string):Stage[]{const a:Stage[]=[];for(let g=0;g<2;g++){for(const n of rows.slice(g*5,g*5+5)){a.push({id:`number:${n.num}:listen`,kind:'number-listen',expected:String(n.num)},{id:`number:${n.num}:write`,kind:'number-write',expected:n.en,caseLocale:locale},{id:`number:${n.num}:speech`,kind:'speech',expected:n.en,technicalSkip:true},...(locale==='fr-FR'||locale==='it-IT'?[{id:`number:${n.num}:use`,kind:'number-use',expected:n.en,caseLocale:locale}]:[]))}for(const n of rows.slice(g*5,g*5+5))a.push({id:`number:${n.num}:search`,kind:'number-search',expected:String(n.num)})}return a}
const catalogPlans:LessonPlan[]=languages.flatMap(language=>{
 const data=(catalog.data as any)[language];const maps=language==='en'?data.maps:data.course.maps.map((m:any)=>m.lessons);
 return maps.flatMap((lessons:any[],mi:number)=>lessons.map((l:any,li:number)=>{
  const stages:Stage[]=[];
  if(language!=='en'){
   if(mi===0&&li===0)stages.push(...alphaStages(language,data.alphabet));
   if(mi===0&&li===1)stages.push(...numbersStages(data.numbers,data.course.locale));
   l.items.forEach((item:any,i:number)=>stages.push({id:`word:${i}:write`,kind:'word-write',expected:item.text,caseLocale:data.course.locale},{id:`word:${i}:speech`,kind:'speech',expected:item.text,technicalSkip:true},{id:`word:${i}:use`,kind:'word-use',expected:item.text,caseLocale:data.course.locale}));
   stages.push({id:'sentence:speech',kind:'speech',expected:l.sentence,technicalSkip:true});
   for(const t of activitiesFor(data.course,mi,li))stages.push({id:t.id,kind:t.type,expected:String(t.answer),review:t.review});
  }else {teachingItemsFor(l.id).forEach((item,i)=>stages.push({id:`learn:${i}:write`,kind:'word-write',expected:item.text,caseLocale:'en'},{id:`learn:${i}:speech`,kind:'speech',expected:item.text,technicalSkip:true},{id:`learn:${i}:use`,kind:'word-use',expected:item.text,caseLocale:'en'}));if(mi===0&&(li===0||li===1))for(const t of englishSpecialized.stages.filter(t=>t.component===(li===0?'letters':'numbers')))stages.push({id:t.id,kind:t.kind,expected:t.expected,...('caseInsensitive' in t&&t.caseInsensitive?{caseLocale:'en'}:{}),...('technicalSkip' in t&&t.technicalSkip?{technicalSkip:true}:{})});for(const t of l.tasks)stages.push({id:t.id,kind:t.type,expected:String(t.answer),technicalSkip:t.type==='speech',review:t.review,listening:t.listening,english:true});}
  return {language,lessonId:l.id,order:mi*5+li+1,map:mi+1,lesson:li+1,stages};
 }));
});

/**
 * Every lesson a map serves needs a plan, and catalog.json's English side is the five-maps-by-five
 * -lessons draft: hello, numbers, family, colours, body and the other twenty. The maps a child
 * opens are the ministry books' units (u1l1, g1u2l1 ...), and not one of those ids is in that
 * catalog. With persistence on, bootstrapFor's allowed list holds plan ids only, so every station
 * on every grade map would be locked and an attempt would not begin.
 *
 * plans-book.json is generated from the curriculum by scripts/gen-book-plans.mts and committed, so
 * the shipped plans stay a static file - the same kind of artifact catalog.json is - and nothing at
 * runtime starts importing the server-only curriculum. It is not optional: a plan missing here is a
 * locked door, so scripts/plan-coverage.mts fails the build when a lesson the lock names has none.
 */
// Each book plan carries its stages as one JSON string: a nested literal that size is what killed
// the Vercel builder's TypeScript step. Parsed once here, at module load.
const bookPlanRows:LessonPlan[]=(bookPlans.plans as any[]).map(p=>({...p,stages:JSON.parse(p.stages)}));
export const plans:LessonPlan[]=[...catalogPlans,...bookPlanRows];
export function planFor(language:unknown,id:unknown){const p=plans.find(p=>p.language===language&&p.lessonId===id);if(!p)throw Error('unknown_lesson');return p}
export type AttemptState={version:string;language:string;lessonId:string;index:number;correct:number;technicalSkips:number;retries:number;reviewCorrect:number;terminal?:boolean};
export function initialState(p:LessonPlan):AttemptState{return {version:catalogVersion,language:p.language,lessonId:p.lessonId,index:0,correct:0,technicalSkips:0,retries:0,reviewCorrect:0}}
export function acceptStage(p:LessonPlan,state:AttemptState,input:{taskId:string;answer?:unknown;outcome?:unknown;readingAlternative?:unknown}){
 if(state.version!==catalogVersion||state.language!==p.language||state.lessonId!==p.lessonId)throw Error('catalog_stale');
 if(!Number.isInteger(state.index)||state.index<0||state.index>=p.stages.length)throw Error('attempt_finished');
 const stage=p.stages[state.index];if(input.taskId!==stage.id)throw Error('out_of_sequence');
 const skip=input.outcome==='technical-skip';
 if(skip&&(!stage.technicalSkip||stage.kind!=='speech'))throw Error('forbidden');
 if(!skip&&typeof input.answer!=='string'&&typeof input.answer!=='number')throw Error('invalid_answer');
 if(typeof input.answer==='string'&&input.answer.length>1024)throw Error('invalid_answer');
 const normalize=(x:string)=>{const v=x.normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();return stage.caseLocale?v.toLocaleLowerCase(stage.caseLocale):v};
 const englishYoYo=p.language==='en'&&stage.expected.toLocaleLowerCase('en')==='yo-yo';
 // English answers are compared on their words, not their punctuation. An order card
 // builds its sentence from tiles and the word bank carries no full stop, so an exact
 // comparison could never match a sentence that ends in one: 51 cards across the built
 // units were unanswerable because of it. Case, spacing and punctuation are ignored;
 // the words and their order are not.
 const englishSkeleton=(x:string)=>x.normalize('NFC').replace(/[’‘]/g,"'").toLocaleLowerCase('en').replace(/[.,!?;:،؛؟"'()\[\]…-]/g,' ').replace(/\s+/g,' ').trim();
 const englishStage=stage.english||p.language==='en';
 const correct=!skip&&(englishYoYo?/^yo(?:-| )?yo$/i.test(String(input.answer).normalize('NFC').trim()):englishStage?englishSkeleton(String(input.answer))===englishSkeleton(stage.expected):normalize(String(input.answer))===normalize(stage.expected));
 // Existing adventure practice requires correction by retry. Speech technical skip is not scored as correct.
 const advanced=correct||skip||Boolean(stage.english&&stage.review);const index=state.index+(advanced?1:0);
 const next={...state,index,reviewCorrect:state.reviewCorrect+(stage.review&&correct&&!(stage.listening&&input.readingAlternative===true)?1:0),correct:state.correct+(correct&&!(stage.listening&&input.readingAlternative===true)?1:0),technicalSkips:state.technicalSkips+(skip?1:0),retries:state.retries+(advanced?0:1)};
 const reviews=p.stages.filter(t=>t.review);const passed=p.language!=='en'||reviews.length===0||next.reviewCorrect>=Math.ceil(reviews.length*.8);if(index===p.stages.length&&!passed)next.terminal=true;return {state:next,correct,advanced,completed:index===p.stages.length&&passed,score:Math.floor(next.correct/p.stages.length*100),position:{index,stage:p.stages[index]?.id||'finished'}};
}
