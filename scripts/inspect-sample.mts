import {teachingTasks} from '../src/lib/englishAdventure/teaching.server.ts';
const flat = teachingTasks(process.argv[2] || 'g6u12l1').flat();
const w = flat.filter((t: any) => t.type === 'word-write' && /learn:(1[7-9]|2[0-9]):/.test(String(t.id))).slice(0, 4);
console.log(JSON.stringify(w.map((t: any) => ({id: t.id, text: t.text, answer: t.answer, gloss: t.gloss, context: (t.context || '').slice(0, 50)})), null, 1));
