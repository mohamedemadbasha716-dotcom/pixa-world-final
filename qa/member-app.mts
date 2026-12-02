import {writeFileSync} from 'node:fs';
import res from '../1-english-adventure-resources.json' with {type:'json'};
const {memberApp}=await import('../src/lib/englishAdventure/member.server.ts');
const {mapOneApp}=await import('../src/lib/englishAdventure/mapOne.server.ts');
const out:Record<string,number>={};
for(const id of ['1','2','3','4','5'] as const){
  const app=memberApp(res.ui.app,id);
  writeFileSync(`/tmp/member-app-${id}.js`,app);
  out[id]=app.length;
  // syntax check later with node --check as module
  if(/practice=1|practiceAttempts|practice-banner/.test(app))throw new Error('preview leftovers in member map '+id);
}
const prev=mapOneApp(res.ui.app);writeFileSync('/tmp/preview-app-1.js',prev);
console.log(out);
