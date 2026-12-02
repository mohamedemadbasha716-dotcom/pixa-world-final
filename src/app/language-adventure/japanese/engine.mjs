import {activitiesFor as base,isCorrect,validateCourse} from '@/lib/languageAdventure/engine.mjs';
export {isCorrect};
export function activitiesFor(course,mi,li){return base(course,mi,li).map(t=>t.type==='order'?{...t,separator:'',words:Array.from(t.answer).map((word,id)=>({word,id})).reverse()}:t)}
