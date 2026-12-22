import 'server-only';
// Original Pixa activities. Topic coverage informed by Cambridge Pre-A1 wordlists.
// No Cambridge illustrations, exam questions or source prose are reproduced.
// The meaning line every sentence card carries, in the owner's own words.
const SENTENCE_AR={
 'I am Omar.':'أنا عمر.',
 'Hello, I am Omar.':'أهلًا، أنا عمر.',
 'Open your book, please.':'افتح كتابك لو سمحت.',
 'Close your book, please.':'اقفل كتابك لو سمحت.',
 'Sit down, please.':'اقعد لو سمحت.',
 'Stand up, please.':'قف لو سمحت.',
 'This is my friend.':'ده صاحبي.',
 'This is my book.':'ده كتابي.',
 'I have a pen.':'عندي قلم.',
 'It is a tree.':'دي شجرة.',
 'It is an insect.':'دي حشرة.',
 'I can see three books.':'شايف تلات كتب.'
};
const choice=(id,prompt,ar,answer,options,extra={})=>({id,type:'choice',prompt,ar,answer,options,...extra});
const listen=(id,spoken,answer,options)=>choice(id,'Listen and choose.','اسمع، ثم اختار الإجابة.',answer,options,{spoken,listening:true});
const order=(id,prompt,ar,words,answer)=>({id,type:'order',prompt,ar,words,answer});
const count=(id,n)=>({id,type:'load',prompt:`Load ${['zero','one','two','three','four','five','six','seven','eight','nine','ten'][n]} stars.`,ar:'حمّل العدد المطلوب من النجوم، ثم أرسل القطار.',answer:n});
export const lessons=[
{id:'hello',name:'ميناء اللقاء',en:'Hello, friend!',icon:'☀',color:'#e9b251',x:11,y:68,goal:'تحيّي صديقًا وتعرّف نفسك.',vocab:[['Hello!','أهلًا'],['Goodbye!','مع السلامة'],["What is your name?",'ما اسمك؟'],['My name is Nora.','اسمي نورا.'],['friend','صديق'],['Hi, Nora!','أهلًا يا نورا!']],tasks:[
choice('h1','Nora arrives at the harbour. What do you say?','نورا وصلت الميناء. تحيّيها بإيه؟','Hello!',['Goodbye!','Hello!','Thank you!'],{scene:'wave'}),
listen('h2','Hello!','Hello!',['Goodbye!','Hello!','My name is Nora.']),
choice('h3','Nora is leaving. What do you say?','نورا هتمشي. تقول إيه؟','Goodbye!',['Hello!','Goodbye!','My name is Nora.'],{scene:'bye'}),
order('h4','Introduce Nora.','رتّب كلام نورا عشان تعرّف نفسها. معناها: اسمي نورا.',['Nora.','is','My','name'],'My name is Nora.'),
choice('h5','My name is Omar. Which question did Omar answer?','عمر قال اسمه. كان بيرد على سؤال إيه؟','What is your name?',['How old are you?','What is your name?','What colour is it?']),
listen('h6','Goodbye!','Goodbye!',['Hello!','Goodbye!','friend']),
order('h7','Ask your new friend their name.','رتّب سؤال تعرف بيه اسم صديقك. معناها: إيه اسمك؟',['name?','your','What','is'],'What is your name?'),
choice('h8','Nora says: Hello! Choose a friendly reply.','نورا بتحيّيك. اختار رد مناسب.','Hi, Nora!',['Goodbye, Nora!','Hi, Nora!','I am seven.'])]},
{id:'numbers',name:'قطار النجوم',en:'Count with me',icon:'✦',color:'#edbd68',x:48,y:69,goal:'تعدّ من ١ إلى ١٠ وتفهم سؤال السنّ.',vocab:[['one · two · three','١ · ٢ · ٣'],['four · five · six','٤ · ٥ · ٦'],['seven · eight · nine · ten','٧ · ٨ · ٩ · ١٠'],['How old are you?','كم عمرك؟'],['I am seven.','عمري سبع سنين.']],tasks:[count('n1',3),count('n2',5),listen('n3','eight','8',['6','8','10']),count('n4',2),choice('n5','Omar says: I am seven. How old is Omar?','عمر قال: I am seven. اختار عمره.','7',['5','7','9']),order('n6','Nora is six. Introduce her age.','نورا عندها ست سنين. رتّب جملتها. معناها: أنا عندي ست سنين.',['six.','am','I'],'I am six.'),count('n7',10),listen('n8','four','4',['4','5','9'])]},
{id:'family',name:'بيت الأصدقاء',en:'Meet the family',icon:'⌂',color:'#e7a876',x:47,y:37,goal:'تتعرف على كلمات الأسرة من قصة خيالية.',vocab:[['mother · father','أم · أب'],['sister · brother','أخت · أخ'],['grandmother · grandfather','جدّة · جدّ'],['baby · family','طفل رضيع · أسرة'],['This is my family.','هذه أسرتي.']],tasks:[
choice('f1','This is my mother. Choose the matching word.','في قصة نورا: دي ماما. اختار الكلمة.','mother',['father','mother','brother'],{scene:'mother'}),
listen('f2','brother','brother',['sister','brother','baby']),
choice('f3','Nora introduces her sister. Complete: This is my ___.','نورا بتعرّف أختها. كمّل كلامها.','sister',['grandfather','father','sister'],{scene:'sister'}),
order('f4','Introduce the family.','رتّب الجملة. معناها: دي عيلتي.',['family.','is','This','my'],'This is my family.'),
listen('f5','grandmother','grandmother',['grandfather','grandmother','mother']),
choice('f6','Omar says: This is my father. Who is he introducing?','عمر قال: This is my father. بيتكلم عن مين؟','father',['brother','father','grandfather']),
listen('f7','baby','baby',['baby','sister','father']),
choice('f8','Which word means جدّ?','ساعد نورا تحط بطاقة الجدّ في مكانها.','grandfather',['grandmother','grandfather','brother'])]},
{id:'colours',name:'حديقة الألوان',en:'Paint the journey',icon:'✿',color:'#bba2f4',x:66,y:25,goal:'تتعرف على ٨ ألوان وتوصف لون شيء.',vocab:[['red · blue','أحمر · أزرق'],['green · yellow','أخضر · أصفر'],['black · white','أسود · أبيض'],['orange · pink','برتقالي · وردي'],['It is blue.','لونه أزرق.']],tasks:[
{...choice('c1','Paint the sail red.','لوّن الشراع بالأحمر.','red',['red','blue','green','yellow']),type:'paint'},
{...choice('c2','Paint the sail blue.','لوّن الشراع بالأزرق.','blue',['green','pink','blue','white']),type:'paint'},
listen('c3','yellow','yellow',['green','yellow','orange']),
{...choice('c4','Paint the sail green.','لوّن الشراع بالأخضر.','green',['black','green','orange','pink']),type:'paint'},
choice('c5','What colour is the snow?','الثلج لونه إيه؟','white',['white','black','pink'],{scene:'snow'}),
listen('c6','orange','orange',['pink','red','orange']),
order('c7','Say that it is pink.','رتّب الجملة: لونه وردي.',['pink.','is','It'],'It is pink.'),
{...choice('c8','Paint the sail black.','لوّن الشراع بالأسود.','black',['white','pink','black','blue']),type:'paint'}]},
{id:'body',name:'مرصد الحركة',en:'Move and discover',icon:'☾',color:'#91c7e8',x:88,y:14,goal:'تتعرف على أجزاء الجسم وتفهم أوامر بسيطة.',vocab:[['head · hair','رأس · شعر'],['eye · ear · nose · mouth','عين · أذن · أنف · فم'],['hand · arm','يد · ذراع'],['leg · foot','رجل · قدم'],['Touch your head.','المس رأسك.']],tasks:[
{id:'b1',type:'body',prompt:'Touch the head.',ar:'اختار رأس الشخصية.',answer:'head'},
listen('b2','hand','hand',['foot','hand','eye']),
{id:'b3',type:'body',prompt:'Touch the foot.',ar:'اختار قدم الشخصية.',answer:'foot'},
choice('b4','Which body part do you use to hear?','بنسمع بأنهي جزء؟','ear',['eye','ear','nose']),
listen('b5','nose','nose',['mouth','hair','nose']),
order('b6','Ask your friend to touch their head.','رتّب الأمر. ممكن تقوله وتعمله من غير ميكروفون. معناها: المس راسك.',['head.','your','Touch'],'Touch your head.'),
choice('b7','Which word means ذراع?','اختار كلمة ذراع.','arm',['leg','arm','mouth']),
{id:'b8',type:'body',prompt:'Touch the hand.',ar:'اختار يد الشخصية.',answer:'hand'}]}
];
export const finale={id:'finale',name:'رحلة التاج',en:'The island challenge',icon:'♛',goal:'اربط اللي اتعلمته في رحلة واحدة.',vocab:[],tasks:[
choice('r1','A new friend arrives. Choose your greeting.','صديق جديد وصل. تحيّيه بإيه؟','Hello!',['Goodbye!','Hello!','I am six.']),
order('r2','Introduce Omar.','رتّب تعريف عمر بنفسه.',['Omar.','name','My','is'],'My name is Omar.'),
count('r3',6),listen('r4','nine','9',['8','9','10']),
choice('r5','Nora says: I am eight. How old is she?','نورا قالت: I am eight. عندها كام سنة؟','8',['6','8','10']),
choice('r6','Which word means أخت?','اختار كلمة أخت.','sister',['mother','sister','brother']),
listen('r7','grandfather','grandfather',['grandmother','father','grandfather']),
{...choice('r8','Paint the sail pink.','اقرأ المطلوب بالإنجليزي، ثم اختار لون الشراع.','pink',['blue','pink','white','red']),type:'paint'},
{id:'r9',type:'body',prompt:'Touch the head.',ar:'اقرأ المطلوب بالإنجليزي، ثم اختار المكان على الشخصية.',answer:'head'},
order('r10','Say goodbye to your friends.','رتّب كلمة الوداع.',['friends!','Goodbye,'],'Goodbye, friends!')
]};
export const reviewTasks=finale.tasks;
lessons[4].tasks=[...lessons[4].tasks,...reviewTasks.map(t=>({...t,review:true}))];
/**
 * The demo lesson for unit 1's first lesson, served only through the preview
 * demo door. It is hidden from the map on purpose: it exists so the owner can
 * walk four items on his phone, not as a station.
 */
export const demoLessons=[{
 id:'u1l1',hidden:true,name:'درس ١: المدرسة',en:'Welcome to My School',icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:'يسلّم على صاحبه، ويتعلم كتاب، قلم، شنطة، مكتب.',
 vocab:[['book','كتاب'],['pen','قلم'],['bag','شنطة'],['desk','مكتب']],
 tasks:[
  // A word-choice card, so it is drawn by the same card as the rest of the unit
  // rather than by the player's own game screen.
  {...choice('u1g1','Nora says hello. What do you say?','نورا بتسلّم عليك. تقول إيه؟','Hello!',['Goodbye!','Hello!','Thank you!']),type:'word-use',teach:true,opener:true,kind:'word',text:'Hello!',ar:'أهلًا',i:0,n:1},
  {id:'u1s1',type:'word-order',prompt:'Put the words in order.',ar:'رتّب الجملة.',words:['Omar.','am','I'],answer:'I am Omar.',gloss:SENTENCE_AR['I am Omar.'],teach:true,kind:'sentence',text:'I am Omar.',i:0,n:1},
  {...choice('u1g2','Where is the book?','فين الكتاب؟','book',['pen','book','bag']),type:'word-use',teach:true,kind:'word',text:'book',ar:'كتاب',i:0,n:1},
  {id:'u1g3',type:'word-order',prompt:'Open your book, please.',ar:'رتّب الأمر.',words:['your','Open','please.','book,'],answer:'Open your book, please.',gloss:SENTENCE_AR['Open your book, please.'],teach:true,kind:'sentence',text:'Open your book, please.',i:0,n:1}
 ]},
/**
 * Grade 2, unit 1: the ministry's own Grade 2 English book, term 1, unit 1
 * "Let's Get Started!" - greetings and the classroom objects the unit itself
 * names, its own sentences, and its own short vowels a, e, i. Hidden from the
 * map: it is a station on the Grade 2 map, not on map 1.
 */
{
 id:'g2u1l1',hidden:true,name:'الوحدة ١: يلا نبدأ!',en:"Let's Get Started!",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:'يسلّم على معلّمه وزمايله، ويتعلم أدوات الفصل اللي في كتابه.',
 vocab:[['teacher · chair · desk','معلّم · كرسي · مكتب'],['eraser · book · ruler','ممحاة · كتاب · مسطرة'],['bag · window · door','شنطة · شباك · باب'],['board · pencil case','سبورة · مقلمة'],["Hello, I'm Ali.",'أهلًا، أنا علي.'],["What's your name?",'إيه اسمك؟']],
 tasks:[
  // The situation opens before the teaching: the child walks in and greets.
  {...choice('g2o1','Ms. Amira comes into the classroom. What do you say?','مس أمل دخلت الفصل. تقول إيه؟','Good morning, Ms. Amira.',['Goodbye, Ms. Amira.','Good morning, Ms. Amira.','Thank you!']),type:'word-use',opener:true},
  // After the first five items: teacher, chair, desk, eraser, book.
  {...choice('g2b1','Who teaches the class?','مين اللي بيعلّم الفصل؟','teacher',['teacher','chair','desk']),type:'word-use'},
  listen('g2b2','chair','chair',['desk','chair','book']),
  {...choice('g2b3','You write on it at school. What is it?','بتكتب عليه في المدرسة. ده إيه؟','desk',['desk','eraser','book']),type:'word-use'},
  listen('g2b4','eraser','eraser',['book','eraser','ruler']),
  {...choice('g2b5','Which word means كتاب؟','اختار كلمة كتاب.','book',['book','bag','board']),type:'word-use'},
  // After the next five: ruler, bag, window, door, board.
  listen('g2b6','ruler','ruler',['ruler','eraser','chair']),
  {...choice('g2b7','Which word means شباك؟','اختار كلمة شباك.','window',['door','window','board']),type:'word-use'},
  listen('g2b8','door','door',['board','window','door']),
  {...choice('g2b9','The teacher writes on it. What is it?','المعلّم بيكتب عليه. ده إيه؟','board',['door','board','desk']),type:'word-use'},
  {...choice('g2b10','You carry your books in it. What is it?','بتحط كتبك فيه. ده إيه؟','bag',['bag','chair','window']),type:'word-use'},
  // After the last block: pencil case and the unit's own sentences.
  {...choice('g2b11','Which word means مقلمة؟','اختار كلمة مقلمة.','pencil case',['pencil case','eraser','board']),type:'word-use'},
  order('g2b12','Ali introduces himself. Put the words in order.','علي بيعرّف نفسه. رتّب الكلام. معناها: أهلًا، أنا علي.',["I'm","Hello,","Ali."],"Hello, I'm Ali."),
  order('g2b13','Say that this is a chair.','قول إن ده كرسي. رتّب الكلام.',['a','This','chair.','is'],'This is a chair.'),
  {...choice('g2b14','Ali wants to know your name. What does he ask?','علي عايز يعرف اسمك. بيسأل إيه؟',"What's your name?",["What's your name?",'This is a chair.',"Hello, I'm Ali."]),type:'word-use'},
  order('g2b15','Say that that is a desk.','قول إن ده مكتب. رتّب الكلام.',['is','That','desk.','a'],'That is a desk.')
 ]}];
lessons.push(...demoLessons);
export const allLessons=lessons;
export const palette={red:'#e74f58',blue:'#3887dc',green:'#35945d',yellow:'#f4ca47',white:'#f7f6ed',black:'#242f45',orange:'#ee913d',pink:'#ed98b7'};
export function isCorrect(task,value){return String(value).trim()===String(task.answer).trim()}
