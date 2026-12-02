const fs=require('fs'),path=require('path'),esbuild=require('/downloads/pixa-qa/node_modules/esbuild'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');let source="import {mapOneLessons} from '../src/lib/englishAdventure/mapOne.server';import {mapTwoCurriculum} from '../src/lib/englishAdventure/mapTwo.server';import {advancedMaps} from '../src/lib/englishAdventure/advanced.server';\nconst result:any={en:{maps:[mapOneLessons,mapTwoCurriculum.lessons,...Object.values(advancedMaps).map((m:any)=>m.lessons)]}};\n";
for(const [code,name] of Object.entries({fr:'french',it:'italian',ru:'russian',zh:'chinese',ja:'japanese',tr:'turkish'})){
 const dir='../src/app/language-adventure'+(code==='fr'?'':'/'+name);
 source+=`import ${code} from '../src/lib/languageAdventure/${name}.mjs';import * as alpha_${code} from '${dir}/alphabet.ts';import {ENGLISH_NUMBERS as numbers_${code}} from '${dir}/numbers.ts';result.${code}={course:${code},alphabet:(alpha_${code} as any).${name}Alphabet,numbers:numbers_${code}};\n`;
}
source+='console.log(JSON.stringify(result));';fs.writeFileSync(root+'/qa/catalog-export.mts',source);
esbuild.buildSync({entryPoints:[root+'/qa/catalog-export.mts'],outfile:root+'/qa/catalog-export.cjs',bundle:true,platform:'node',external:['server-only']});
