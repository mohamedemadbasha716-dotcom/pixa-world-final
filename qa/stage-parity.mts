// Client/server stage parity.
//
// The Turkish alphabet lesson was unwalkable because the client rendered four
// stages per letter (symbol, word, speech, use) while the server plan held three.
// Nothing compared the two, so the lesson shipped broken.
//
// This check reads each alphabet client's own source to learn how many stages it
// generates per letter, then asserts the server plan for lesson 1 of that language
// has exactly that many, in that order, with one search stage per group.
// Run: ./node_modules/.bin/tsx qa/stage-parity.mts
import {readFileSync} from 'node:fs';
import {plans} from '../src/lib/adventure/plan';

const clients:Record<string,string>={
 fr:'src/app/language-adventure/FrenchAlphabet.tsx',
 it:'src/app/language-adventure/italian/ItalianAlphabet.tsx',
 ru:'src/app/language-adventure/russian/RussianAlphabet.tsx',
 zh:'src/app/language-adventure/chinese/ChineseAlphabet.tsx',
 ja:'src/app/language-adventure/japanese/JapaneseAlphabet.tsx',
 tr:'src/app/language-adventure/turkish/TurkishAlphabet.tsx',
};
const phaseOrder=['symbol','word','speech','use'];
const failures:string[]=[];

function clientPhases(lang:string):number{
 const src=readFileSync(clients[lang],'utf8');
 const list=src.match(/\[([0-9]+(?:,[0-9]+)+)\]\.map\(phase/);
 if(list)return list[1].split(',').length;
 const mod=src.match(/phase=local%(\d+)/);
 if(mod)return Number(mod[1]);
 failures.push(`${lang}: cannot read the client's per-letter stage count from ${clients[lang]}`);
 return 0;
}

for(const lang of Object.keys(clients)){
 const phases=clientPhases(lang);
 if(!phases)continue;
 const lesson=plans.find(p=>p.language===lang&&p.order===1);
 if(!lesson){failures.push(`${lang}: no lesson 1 plan`);continue;}
 const alpha=lesson.stages.filter(s=>s.id.startsWith('alpha:'));
 const letters=[...new Set(alpha.filter(s=>s.kind==='alphabet-symbol').map(s=>Number(s.id.split(':')[1])))];
 const searches=alpha.filter(s=>s.kind==='alphabet-search').length;
 const expected=letters.length*phases+searches;
 if(alpha.length!==expected)
  failures.push(`${lang}: client draws ${phases} stages per letter (${letters.length} letters + ${searches} searches = ${expected} alphabet stages), server plan has ${alpha.length}`);
 for(const i of letters){
  const got=alpha.filter(s=>s.id.startsWith(`alpha:${i}:`)).map(s=>s.id.split(':')[2]);
  const want=phaseOrder.slice(0,phases);
  if(got.join(',')!==want.join(','))
   failures.push(`${lang}: letter ${i} - client draws ${want.join(',')}, server plan has ${got.join(',')||'nothing'}`);
 }
}

if(failures.length){
 console.error('STAGE PARITY FAILED');
 for(const f of failures)console.error(' -',f);
 process.exit(1);
}
console.log('STAGE PARITY OK',Object.keys(clients).map(l=>`${l}:${clientPhases(l)}x`).join(' '));
