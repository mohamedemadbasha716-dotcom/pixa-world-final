// Every lesson a map can open must have a plan, or the door is locked for a child.
//
// The persistence contract grades against a plan per lesson id: bootstrapFor builds the allowed
// list from plan ids, and an attempt begins by finding the plan. catalog.json's English side is the
// old five-maps-by-five-lessons draft, so when the maps started serving the ministry books' units
// (u1l1, g1u2l1 ...) not one of their ids had a plan - and nothing failed, because the only check
// counted plans (175, twenty-five per language), which is exactly the shape that had not changed.
//
// This reads the curriculum lock, which names every lesson the curriculum defines, and fails if any
// of them has no plan. A map that lands with lessons and no plans goes red here, on landing, rather
// than when a child opens the first station.
//
// Run: ./node_modules/.bin/tsx scripts/plan-coverage.mts
import {readFileSync} from 'node:fs';
import {plans} from '../src/lib/adventure/plan';

const lock=JSON.parse(readFileSync(new URL('../qa/curriculum-lock.json',import.meta.url),'utf8')) as Record<string,unknown>;
const ids=Object.keys(lock).filter(k=>!k.startsWith('_'));
const have=new Set(plans.filter(p=>p.language==='en').map(p=>p.lessonId));
const missing=ids.filter(id=>!have.has(id));
const orphanPlans=[...have].filter(id=>!ids.includes(id));

if(missing.length){
 console.error('PLAN COVERAGE FAILED');
 console.error(' these lessons exist in the curriculum and a map can serve them, but no plan grades them:');
 for(const id of missing)console.error('  -',id);
 console.error(' regenerate with: npx tsx --import ./qa/register-hooks.mjs scripts/gen-book-plans.mts');
 process.exit(1);
}
// A plan for a lesson that no longer exists is not a failure by itself (retired lessons keep their
// plans so an old attempt can still be graded), so this is reported, not asserted.
if(orphanPlans.length)console.log('note:',orphanPlans.length,'plans name lessons the curriculum lock does not:',orphanPlans.slice(0,8).join(', '));
console.log('PLAN COVERAGE OK',ids.length,'curriculum lessons,',have.size,'English plans');
