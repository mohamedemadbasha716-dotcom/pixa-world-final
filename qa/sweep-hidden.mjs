// What the cap hides: every order card dropped for length, with its sentence and chip count.
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const DEMO='g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f';
for(let g=1;g<=6;g++)for(let u=1;u<=12;u++){
  const id=`g${g}u${u}l1`;
  const r=await fetch(`${BASE}/api/${DEMO}/lesson?id=${id}&practice=1&map=${g}`);
  const j=await r.json();
  for(const d of (j.droppedCardsDetail||[])) console.log(`${id}\t${d.reason}\t${d.words}\t${d.id}\t${String(d.text).slice(0,120)}`);
}
