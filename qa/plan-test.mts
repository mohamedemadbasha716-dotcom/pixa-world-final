import {plans,initialState,acceptStage,catalogVersion} from '../src/lib/adventure/plan';
import assert from 'node:assert/strict';
let count=0;function test(name:string,f:()=>void){f();count++;console.log('PASS',name)}
// The count pin used to be the whole check: 175 plans, twenty-five per language. That is the shape
// that did NOT change when the maps started serving the ministry books' units, so it could not see
// seventy-three lessons arriving without plans. The per-language catalog counts stay; English is
// asserted by coverage (scripts/plan-coverage.mts), not by a number.
test('the five other languages still carry their twenty-five catalog plans',()=>{for(const l of ['fr','it','ru','zh','ja','tr'])assert.equal(plans.filter(p=>p.language===l).length,25)});
test('every English lesson id has exactly one plan',()=>{const ids=plans.filter(p=>p.language==='en').map(p=>p.lessonId);assert.equal(new Set(ids).size,ids.length);assert.ok(ids.length>=25,'the catalog English plans disappeared: '+ids.length)});
for(const p of plans){test(p.language+':'+p.lessonId+' all stages server graded',()=>{let s=initialState(p);for(const t of p.stages){const a=acceptStage(p,s,{taskId:t.id,answer:t.expected});assert.equal(a.correct,true);s=a.state}assert.equal(s.index,p.stages.length)})}
const p=plans.find(p=>p.language==='fr')!;test('wrong answer retries without advancing',()=>{const a=acceptStage(p,initialState(p),{taskId:p.stages[0].id,answer:'wrong'});assert.equal(a.state.index,0);assert.equal(a.state.retries,1)});
test('task skip/out of sequence denied',()=>assert.throws(()=>acceptStage(p,initialState(p),{taskId:p.stages[1].id,answer:p.stages[1].expected}),/out_of_sequence/));
test('technical skip denied on non speech',()=>assert.throws(()=>acceptStage(p,initialState(p),{taskId:p.stages[0].id,outcome:'technical-skip'}),/forbidden/));
test('technical skip advances speech with no correct credit',()=>{const s={...initialState(p),index:2};const a=acceptStage(p,s,{taskId:p.stages[2].id,outcome:'technical-skip'});assert.equal(a.state.index,3);assert.equal(a.state.correct,0);assert.equal(a.state.technicalSkips,1)});
test('stale version denied',()=>assert.throws(()=>acceptStage(p,{...initialState(p),version:'old'},{taskId:p.stages[0].id,answer:'A'}),/catalog_stale/));
test('Turkish dotted I remains distinct',()=>{const tr=plans.find(p=>p.language==='tr'&&p.order===2)!;const i=tr.stages.findIndex(t=>t.kind==='number-write'&&t.expected==='bir');assert.equal(acceptStage(tr,{...initialState(tr),index:i},{taskId:tr.stages[i].id,answer:'BİR'}).correct,true);assert.equal(acceptStage(tr,{...initialState(tr),index:i},{taskId:tr.stages[i].id,answer:'BIR'}).correct,false)});
console.log('TOTAL',count,'PASS',plans.reduce((n,p)=>n+p.stages.length,0),'stages',catalogVersion);

for(const p of plans.filter(p=>p.language==='en'&&p.stages.some(t=>t.review))){test(p.lessonId+' failed review terminal and review-only score',()=>{let state=initialState(p);let last:any;for(const t of p.stages){last=acceptStage(p,state,{taskId:t.id,answer:t.review?'!wrong!':t.expected});state=last.state}assert.equal(last.completed,false);assert.equal(state.terminal,true)});}
for(const language of ['fr','it','ru','zh','ja','tr']){
 const lesson=plans.find(p=>p.language===language&&p.order===1)!;
 test(language+' unique ordered stage identifiers',()=>assert.equal(new Set(lesson.stages.map(s=>s.id)).size,lesson.stages.length));
 test(language+' final alphabet search leads to word practice',()=>{const i=lesson.stages.map(s=>s.kind).lastIndexOf('alphabet-search');assert.equal(lesson.stages[i+1].id,'word:0:listen')});
 const number=plans.find(p=>p.language===language&&p.order===2)!;
 test(language+' numbers two groups end before vocabulary',()=>{const search=number.stages.filter(s=>s.kind==='number-search');assert.equal(search.length,10);assert.equal(number.stages[39].id,'number:10:search');assert.equal(number.stages[40].id,'word:0:listen')});
 test(language+' browser speech match and technical skip are distinct',()=>{const i=lesson.stages.findIndex(s=>s.kind==='speech'),state={...initialState(lesson),index:i};const match=acceptStage(lesson,state,{taskId:lesson.stages[i].id,answer:lesson.stages[i].expected});const skip=acceptStage(lesson,state,{taskId:lesson.stages[i].id,outcome:'technical-skip'});assert.equal(match.state.correct,1);assert.equal(skip.state.correct,0);assert.equal(skip.state.technicalSkips,1);assert.equal(match.state.index,skip.state.index)});
}

for(const lesson of plans.filter(p=>p.language==='en'))for(const [index,stage] of lesson.stages.entries())if(stage.expected.toLowerCase()==='yo-yo')test(stage.id+' bounded yo-yo variants',()=>{for(const answer of ['yoyo','Yo-yo','yo yo'])assert.equal(acceptStage(lesson,{...initialState(lesson),index},{taskId:stage.id,answer}).correct,true);for(const answer of ['yoy','yo  yo','yo_yo'])assert.equal(acceptStage(lesson,{...initialState(lesson),index},{taskId:stage.id,answer}).correct,false)});
