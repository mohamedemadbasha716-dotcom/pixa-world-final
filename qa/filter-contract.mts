import {filterCourse} from '../src/lib/languageAdventure/entitlement.server';
import catalog from '../src/lib/adventure/catalog.json';
import {activitiesFor} from '../src/lib/languageAdventure/engine.mjs';
import assert from 'node:assert/strict';
let count=0;
for(const language of ['fr','it','ru','zh','ja','tr']){const original=(catalog.data as any)[language].course;
for(const n of [1,2,5,10,25]){const list=original.maps.flatMap((m:any)=>m.lessons);const allow=new Set<string>(list.slice(0,n).map((l:any)=>l.id));const filtered:any=filterCourse(language,original,allow);assert.equal(filtered.maps.length,5);for(let mi=0;mi<5;mi++){assert.equal(filtered.maps[mi].lessons.length,5);for(let li=0;li<5;li++){const lesson=filtered.maps[mi].lessons[li];assert.equal(lesson.id,original.maps[mi].lessons[li].id);if(lesson.locked){assert.deepEqual(Object.keys(lesson).sort(),['id','locked','title']);assert(!allow.has(lesson.id))}else{assert(allow.has(lesson.id));assert(activitiesFor(filtered,mi,li).length>0)}}}count++;}}
console.log('PASS',count,'filtered client-course execution and review pools');
