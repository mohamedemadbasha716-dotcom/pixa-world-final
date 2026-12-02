// Deterministic original activity builder, answers remain inside owner-only preview.
export function activitiesFor(course,mapIndex,lessonIndex){
 const map=course.maps[mapIndex],lesson=map?.lessons[lessonIndex];if(!lesson)return [];
 const tasks=[];const add=t=>tasks.push({id:lesson.id+'-'+tasks.length,...t});
 lesson.items.forEach((item,i)=>{const others=lesson.items.filter((_,j)=>i!==j);const pool=[item,...others.slice(0,2)];const offset=i%pool.length;const options=pool.slice(offset).concat(pool.slice(0,offset));
 add({type:item.art?'picture':'meaning',prompt:item.ar,answer:item.text,options:options.map(x=>x.text),art:item.art||null,review:false});
 });
 for(const scene of lesson.scenes||[])add({...scene,review:false});
 add({type:'order',prompt:lesson.meaning,answer:lesson.sentence,words:lesson.sentence.split(' ').map((word,i)=>({word,id:i})).reverse(),review:false});
 if(mapIndex===0&&lessonIndex===0){Array.from(course.alphabet).forEach((letter,i,letters)=>add({type:'letter',prompt:letter,answer:letter.toLowerCase(),options:[letter.toLowerCase(),letters[(i+3)%letters.length].toLowerCase(),letters[(i+7)%letters.length].toLowerCase()].sort(),review:false}));}
 if(lessonIndex===4){const pool=map.lessons.flatMap(l=>l.items);for(let i=0;i<Math.min(10,pool.length);i++){const item=pool[Math.floor(i*pool.length/10)];const distractors=pool.filter(x=>x.text!==item.text).slice(i,i+2);if(distractors.length<2)continue;const options=[...distractors.map(x=>x.text),item.text];const offset=i%3;add({type:'review',prompt:item.ar,answer:item.text,options:options.slice(offset).concat(options.slice(0,offset)),review:true});}}
 return tasks;
}
export function normalizeAnswer(value){return String(value).normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();}
export function isCorrect(task,value){return normalizeAnswer(task.answer)===normalizeAnswer(value);}
export function validateCourse(course){
 const errors=[],ids=new Set();if(course.maps.length!==5)errors.push('five maps required');
 course.maps.forEach((m,mi)=>{if(m.lessons.length!==5)errors.push(m.id+': five lessons required');m.lessons.forEach((l,li)=>{if(ids.has(l.id))errors.push('duplicate '+l.id);ids.add(l.id);if(l.items.length<5||!l.sentence||!l.meaning)errors.push(l.id+': incomplete');const tasks=activitiesFor(course,mi,li);for(const t of tasks){if(t.options&&!['gallery','pack','position','sequence'].includes(t.type)&&(!t.options.includes(t.answer)||new Set(t.options).size!==t.options.length))errors.push(t.id+': invalid options');if(t.type==='order'&&normalizeAnswer([...t.words].sort((a,b)=>a.id-b.id).map(x=>x.word).join(' '))!==normalizeAnswer(t.answer))errors.push(t.id+': invalid order');}if(li===4&&!tasks.some(t=>t.review))errors.push(l.id+': missing review');});});return errors;
}
