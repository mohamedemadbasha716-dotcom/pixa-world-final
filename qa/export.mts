import {mapOneLessons} from '../src/lib/englishAdventure/mapOne.server';
import {mapTwoCurriculum} from '../src/lib/englishAdventure/mapTwo.server';
import {advancedMaps} from '../src/lib/englishAdventure/advanced.server';
console.log(JSON.stringify([mapOneLessons,mapTwoCurriculum.lessons,...Object.values(advancedMaps).map(m=>m.lessons)]));
