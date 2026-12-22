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
// An order card builds its answer by joining tiles with spaces, so the answer key and the
// tiles have to be the same string. The sentence keeps its full stop, the tiles cannot, and
// an exact compare then failed a child who had the sentence right. Both sides drop their
// punctuation here, so every order card in every grade compares on words alone.
const bare=s=>String(s).replace(/[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026\u2018\u2019\u201C\u201D-]/g,' ').replace(/\s+/g,' ').trim();
const order=(id,prompt,ar,words,answer)=>({id,type:'order',prompt,ar,words:(words||[]).map(bare),answer:bare(answer)});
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
  {...choice('g2o1','Ms. Amira comes into the classroom. What do you say?','مس أميرة دخلت الفصل الصبح. تقول إيه؟','Good morning, Ms. Amira.',['Goodbye, Ms. Amira.','Good morning, Ms. Amira.','Thank you!']),type:'word-use',opener:true},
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
 ]},

{
 id:"g2u2l1",hidden:true,name:"الوحدة ٢: ألوان وأشكال وأرقام",en:"Colors, Shapes, and Numbers",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف الألوان والأشكال، ويسأل عن اللون.",
 vocab:[["red, blue, green", "أحمر, أزرق, أخضر"], ["yellow, circle, square", "أصفر, دايرة, مربع"], ["triangle, one, two", "مثلث, واحد, اتنين"], ["three, four, five", "تلاتة, أربعة, خمسة"], ["six, seven, eight", "ستة, سبعة, تمانية"], ["nine, ten, eleven", "تسعة, عشرة, حداشر"], ["twelve, thirteen, fourteen", "اتناشر, تلتاشر, أربعتاشر"], ["fifteen, sixteen, seventeen", "خمستاشر, ستاشر, سبعتاشر"], ["eighteen, nineteen, twenty", "تمنتاشر, تسعتاشر, عشرين"]],
 tasks:[
  {...choice("g2u2o1","A new box of pencils arrives. What do you say?","علبة ألوان جديدة وصلت. تقول إيه؟","Thank you!",["Goodbye!", "Thank you!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g2u2b1","Which word means أحمر؟","اختار كلمة أحمر.","red",["red", "blue", "green"]),type:'word-use'},
  listen("g2u2b2","blue","blue",["red", "blue", "green"]),
  {...choice("g2u2b3","Which one is green?","اختار أخضر.","green",["green", "red", "blue"]),type:'word-use'},
  {...choice("g2u2b4","Which word means أصفر؟","اختار كلمة أصفر.","yellow",["yellow", "red", "blue"]),type:'word-use'},
  listen("g2u2b5","circle","circle",["red", "circle", "blue"]),
  {...choice("g2u2b6","Which word means مربع؟","اختار كلمة مربع.","square",["square", "red", "blue"]),type:'word-use'},
  listen("g2u2b7","triangle","triangle",["red", "triangle", "blue"]),
  {...choice("g2u2b8","Which one is one?","اختار واحد.","one",["one", "red", "blue"]),type:'word-use'},
  {...choice("g2u2b9","Which word means اتنين؟","اختار كلمة اتنين.","two",["two", "red", "blue"]),type:'word-use'},
  listen("g2u2b10","three","three",["red", "three", "blue"]),
  {...choice("g2u2b11","Which word means أربعة؟","اختار كلمة أربعة.","four",["four", "red", "blue"]),type:'word-use'},
  listen("g2u2b12","five","five",["red", "five", "blue"]),
  {...choice("g2u2b13","Which one is six?","اختار ستة.","six",["six", "red", "blue"]),type:'word-use'},
  {...choice("g2u2b14","Which word means سبعة؟","اختار كلمة سبعة.","seven",["seven", "red", "blue"]),type:'word-use'},
  listen("g2u2b15","eight","eight",["red", "eight", "blue"]),
  {...choice("g2u2b16","Which word means تسعة؟","اختار كلمة تسعة.","nine",["nine", "red", "blue"]),type:'word-use'},
  listen("g2u2b17","ten","ten",["red", "ten", "blue"]),
  {...choice("g2u2b18","Which one is eleven?","اختار حداشر.","eleven",["eleven", "red", "blue"]),type:'word-use'},
  {...choice("g2u2b19","Which word means اتناشر؟","اختار كلمة اتناشر.","twelve",["twelve", "red", "blue"]),type:'word-use'},
  listen("g2u2b20","thirteen","thirteen",["red", "thirteen", "blue"]),
  {...choice("g2u2b21","Which word means أربعتاشر؟","اختار كلمة أربعتاشر.","fourteen",["fourteen", "red", "blue"]),type:'word-use'},
  listen("g2u2b22","fifteen","fifteen",["red", "fifteen", "blue"]),
  {...choice("g2u2b23","Which one is sixteen?","اختار ستاشر.","sixteen",["sixteen", "red", "blue"]),type:'word-use'},
  {...choice("g2u2b24","Which word means سبعتاشر؟","اختار كلمة سبعتاشر.","seventeen",["seventeen", "red", "blue"]),type:'word-use'},
  listen("g2u2b25","eighteen","eighteen",["red", "eighteen", "blue"]),
  {...choice("g2u2b26","Which word means تسعتاشر؟","اختار كلمة تسعتاشر.","nineteen",["nineteen", "red", "blue"]),type:'word-use'},
  listen("g2u2b27","twenty","twenty",["red", "twenty", "blue"]),
  order("g2u2b28","Put the words in order.","دي دايرة حمرا.",["is", "a", "red", "circle", "This"],"This is a red circle."),
  order("g2u2b29","Put the words in order.","ده لونه إيه؟",["is", "this", "What", "color"],"What color is this?"),
  order("g2u2b30","Put the words in order.","عندك كام قلم؟",["do", "you", "have", "How", "many", "pencils"],"How many pencils do you have?")
 ]},

{
 id:"g2u3l1",hidden:true,name:"الوحدة ٣: أوامر الفصل والروتين",en:"Classroom Actions & Routines",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يفهم أوامر الفصل ويقول هو بيعمل إيه.",
 vocab:[["read, draw, sing", "يقرأ, يرسم, يغنّي"], ["play, run, jump", "يلعب, يجري, ينطّ"], ["walk, wash", "يمشي, يغسل"]],
 tasks:[
  {...choice("g2u3o1","The teacher says: stand up, please. What do you do?","المعلّم قال: قف لو سمحت. تعمل إيه؟","Stand up.",["Sit down.", "Stand up.", "Open your book."]),type:'word-use',opener:true},
  {...choice("g2u3b1","Which word means يقرأ؟","اختار كلمة يقرأ.","read",["read", "draw", "sing"]),type:'word-use'},
  listen("g2u3b2","draw","draw",["read", "draw", "sing"]),
  {...choice("g2u3b3","Which one is \"sing\"?","اختار يغنّي.","sing",["sing", "read", "draw"]),type:'word-use'},
  {...choice("g2u3b4","Which word means يلعب؟","اختار كلمة يلعب.","play",["play", "read", "draw"]),type:'word-use'},
  listen("g2u3b5","run","run",["read", "run", "draw"]),
  {...choice("g2u3b6","Which word means ينطّ؟","اختار كلمة ينطّ.","jump",["jump", "read", "draw"]),type:'word-use'},
  listen("g2u3b7","walk","walk",["read", "walk", "draw"]),
  {...choice("g2u3b8","Which one is \"wash\"?","اختار يغسل.","wash",["wash", "read", "draw"]),type:'word-use'},
  order("g2u3b9","Put the words in order.","أنا بقرأ كتاب.",["read", "a", "book", "I"],"I read a book."),
  order("g2u3b10","Put the words in order.","بتعمل إيه؟",["you", "do", "What", "do"],"What do you do?"),
  order("g2u3b11","Put the words in order.","افتح كتابك.",["your", "book", "Open"],"Open your book.")
 ]},

{
 id:"g2u4l1",hidden:true,name:"الوحدة ٤: حياتنا اليومية",en:"Everyday Life",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرّف أفراد أسرته ويسأل عنهم.",
 vocab:[["mother, father, sister", "أم, أب, أخت"], ["brother, grandmother, grandfather", "أخ, جدّة, جدّ"], ["family, baby, nose", "أسرة, طفل رضيع, مناخير"], ["rose, glue, cube", "وردة, صمغ, مكعب"], ["thin, thick, thumb", "رقيق, تخين, إبهام"], ["teeth, thunder, math", "أسنان, رعد, حساب"]],
 tasks:[
  {...choice("g2u4o1","Someone knocks. You open the door and see your family. What do you say?","حد خبط. فتحت الباب ولقيت أسرتك. تقول إيه؟","Hello!",["Goodbye!", "Hello!", "Thank you!"]),type:'word-use',opener:true},
  {...choice("g2u4b1","Which word means أم؟","اختار كلمة أم.","mother",["mother", "father", "sister"]),type:'word-use'},
  listen("g2u4b2","father","father",["mother", "father", "sister"]),
  {...choice("g2u4b3","Which one is the sister?","اختار أخت.","sister",["sister", "mother", "father"]),type:'word-use'},
  {...choice("g2u4b4","Which word means أخ؟","اختار كلمة أخ.","brother",["brother", "mother", "father"]),type:'word-use'},
  listen("g2u4b5","grandmother","grandmother",["mother", "grandmother", "father"]),
  {...choice("g2u4b6","Which word means جدّ؟","اختار كلمة جدّ.","grandfather",["grandfather", "mother", "father"]),type:'word-use'},
  listen("g2u4b7","family","family",["mother", "family", "father"]),
  {...choice("g2u4b8","Which one is the baby?","اختار طفل رضيع.","baby",["baby", "mother", "father"]),type:'word-use'},
  {...choice("g2u4b9","Which word means مناخير؟","اختار كلمة مناخير.","nose",["nose", "mother", "father"]),type:'word-use'},
  listen("g2u4b10","rose","rose",["mother", "rose", "father"]),
  {...choice("g2u4b11","Which word means صمغ؟","اختار كلمة صمغ.","glue",["glue", "mother", "father"]),type:'word-use'},
  listen("g2u4b12","cube","cube",["mother", "cube", "father"]),
  {...choice("g2u4b13","Which one is thin?","اختار رقيق.","thin",["thin", "mother", "father"]),type:'word-use'},
  {...choice("g2u4b14","Which word means تخين؟","اختار كلمة تخين.","thick",["thick", "mother", "father"]),type:'word-use'},
  listen("g2u4b15","thumb","thumb",["mother", "thumb", "father"]),
  {...choice("g2u4b16","Which word means أسنان؟","اختار كلمة أسنان.","teeth",["teeth", "mother", "father"]),type:'word-use'},
  listen("g2u4b17","thunder","thunder",["mother", "thunder", "father"]),
  {...choice("g2u4b18","Which one is the math?","اختار حساب.","math",["math", "mother", "father"]),type:'word-use'},
  order("g2u4b19","Put the words in order.","ده مين؟",["this", "Who's"],"Who's this?"),
  order("g2u4b20","Put the words in order.","دي أختي.",["my", "sister", "This", "is"],"This is my sister."),
  order("g2u4b21","Put the words in order.","ده أخوك.",["brother", "This", "is", "your"],"This is your brother.")
 ]},

{
 id:"g2u5l1",hidden:true,name:"الوحدة ٥: بيتي",en:"My Home",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف حاجات البيت ويقول فين الحاجة.",
 vocab:[["table, chair, bed", "ترابيزة, كرسي, سرير"], ["door, window, lamp", "باب, شباك, أباجورة"]],
 tasks:[
  {...choice("g2u5o1","You arrive home after school. What do you say?","وصلت البيت بعد المدرسة. تقول إيه؟","Hello!",["Goodbye!", "Hello!", "Stand up."]),type:'word-use',opener:true},
  {...choice("g2u5b1","Which word means ترابيزة؟","اختار كلمة ترابيزة.","table",["table", "chair", "bed"]),type:'word-use'},
  listen("g2u5b2","chair","chair",["table", "chair", "bed"]),
  {...choice("g2u5b3","Which one is the bed?","اختار سرير.","bed",["bed", "table", "chair"]),type:'word-use'},
  {...choice("g2u5b4","Which word means باب؟","اختار كلمة باب.","door",["door", "table", "chair"]),type:'word-use'},
  listen("g2u5b5","window","window",["table", "window", "chair"]),
  {...choice("g2u5b6","Which word means أباجورة؟","اختار كلمة أباجورة.","lamp",["lamp", "table", "chair"]),type:'word-use'},
  order("g2u5b7","Put the words in order.","الأباجورة على الترابيزة.",["lamp", "is", "on", "the", "table", "The"],"The lamp is on the table."),
  order("g2u5b8","Put the words in order.","أنا بساعد ماما تنضّف.",["my", "mother", "clean", "I", "help"],"I help my mother clean.")
 ]},

{
 id:"g2u6l1",hidden:true,name:"الوحدة ٦: أوض البيت",en:"Rooms at Home",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي أوض البيت ويقول إيه اللي جواها.",
 vocab:[["kitchen, living room, bedroom", "مطبخ, أوضة القعدة, أوضة النوم"], ["bathroom, sofa, house", "حمّام, كنبة, بيت"], ["dining room, garden, chair", "أوضة السفرة, جنينة, كرسي"], ["chin, lunch", "دقن, غداء"]],
 tasks:[
  {...choice("g2u6o1","A friend visits your home. What do you say?","صاحبك زار بيتك. تقول إيه؟","Welcome!",["Goodbye!", "Welcome!", "Thank you!"]),type:'word-use',opener:true},
  {...choice("g2u6b1","Which word means مطبخ؟","اختار كلمة مطبخ.","kitchen",["kitchen", "living room", "bedroom"]),type:'word-use'},
  listen("g2u6b2","living room","living room",["kitchen", "living room", "bedroom"]),
  {...choice("g2u6b3","Which one is the bedroom?","اختار أوضة النوم.","bedroom",["bedroom", "kitchen", "living room"]),type:'word-use'},
  {...choice("g2u6b4","Which word means حمّام؟","اختار كلمة حمّام.","bathroom",["bathroom", "kitchen", "living room"]),type:'word-use'},
  listen("g2u6b5","sofa","sofa",["kitchen", "sofa", "living room"]),
  {...choice("g2u6b6","Which word means بيت؟","اختار كلمة بيت.","house",["house", "kitchen", "living room"]),type:'word-use'},
  listen("g2u6b7","dining room","dining room",["kitchen", "dining room", "living room"]),
  {...choice("g2u6b8","Which one is the garden?","اختار جنينة.","garden",["garden", "kitchen", "living room"]),type:'word-use'},
  {...choice("g2u6b9","Which word means كرسي؟","اختار كلمة كرسي.","chair",["chair", "kitchen", "living room"]),type:'word-use'},
  listen("g2u6b10","chin","chin",["kitchen", "chin", "living room"]),
  {...choice("g2u6b11","Which word means غداء؟","اختار كلمة غداء.","lunch",["lunch", "kitchen", "living room"]),type:'word-use'},
  order("g2u6b12","Put the words in order.","في مطبخ في بيتي.",["is", "a", "kitchen", "in", "my", "house", "There"],"There is a kitchen in my house."),
  order("g2u6b13","Put the words in order.","في سرير في أوضتي.",["a", "bed", "in", "my", "room", "There", "is"],"There is a bed in my room.")
 ]},
{
 id:"g2u7l1",hidden:true,name:"الوحدة ٧: بيئتنا",en:"Our Environment",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف حاجات الجنينة ويحافظ على نظافتها.",
 vocab:[["park, tree, grass", "جنينة, شجرة, نجيلة"], ["river, flower, bench", "نهر, زهرة, دكّة"], ["bin, rubbish", "سلة زبالة, زبالة"]],
 tasks:[
  {...choice("g2u7o1","You are in the park and see rubbish on the grass. What do you do?","إنت في الجنينة وشفت زبالة على النجيلة. تعمل إيه؟","Pick it up.",["Throw it.", "Pick it up.", "Pick a flower."]),type:'word-use',opener:true},
  {...choice("g2u7b1","Which word means جنينة؟","اختار كلمة جنينة.","park",["park", "tree", "grass"]),type:'word-use'},
  listen("g2u7b2","tree","tree",["park", "tree", "grass"]),
  {...choice("g2u7b3","Which one is the grass?","اختار نجيلة.","grass",["grass", "park", "tree"]),type:'word-use'},
  {...choice("g2u7b4","Which word means نهر؟","اختار كلمة نهر.","river",["river", "park", "tree"]),type:'word-use'},
  listen("g2u7b5","flower","flower",["park", "flower", "tree"]),
  {...choice("g2u7b6","Which word means دكّة؟","اختار كلمة دكّة.","bench",["bench", "park", "tree"]),type:'word-use'},
  listen("g2u7b7","bin","bin",["park", "bin", "tree"]),
  {...choice("g2u7b8","Which one is the rubbish?","اختار زبالة.","rubbish",["rubbish", "park", "tree"]),type:'word-use'},
  order("g2u7b9","Put the words in order.","في جنينة في مدينتي.",["is", "a", "park", "in", "my", "city", "There"],"There is a park in my city."),
  order("g2u7b10","Put the words in order.","في سلة زبالة.",["a", "bin", "There", "is"],"There is a bin."),
  order("g2u7b11","Put the words in order.","لازم نحافظ عليها نضيفة.",["it", "clean", "We", "must", "keep"],"We must keep it clean.")
 ]},

{
 id:"g2u8l1",hidden:true,name:"الوحدة ٨: في الدكان",en:"At the Store",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يشتري حاجات المدرسة ويقول عايز إيه.",
 vocab:[["ruler, bag, pen", "مسطرة, شنطة, قلم"], ["book, shoes, shop", "كتاب, جزمة, دكان"], ["shelf", "رف"]],
 tasks:[
  {...choice("g2u8o1","You enter the shop. What do you say?","دخلت الدكان. تقول إيه؟","Hello!",["Goodbye!", "Hello!", "Thank you!"]),type:'word-use',opener:true},
  {...choice("g2u8b1","Which word means مسطرة؟","اختار كلمة مسطرة.","ruler",["ruler", "bag", "pen"]),type:'word-use'},
  listen("g2u8b2","bag","bag",["ruler", "bag", "pen"]),
  {...choice("g2u8b3","Which one is the pen?","اختار قلم.","pen",["pen", "ruler", "bag"]),type:'word-use'},
  {...choice("g2u8b4","Which word means كتاب؟","اختار كلمة كتاب.","book",["book", "ruler", "bag"]),type:'word-use'},
  listen("g2u8b5","shoes","shoes",["ruler", "shoes", "bag"]),
  {...choice("g2u8b6","Which word means دكان؟","اختار كلمة دكان.","shop",["shop", "ruler", "bag"]),type:'word-use'},
  listen("g2u8b7","shelf","shelf",["ruler", "shelf", "bag"]),
  order("g2u8b8","Put the words in order.","في كتب على الرف.",["are", "books", "on", "the", "shelf", "There"],"There are books on the shelf."),
  order("g2u8b9","Put the words in order.","في مسطرة في شنطتي.",["a", "ruler", "in", "my", "bag", "There", "is"],"There is a ruler in my bag.")
 ]},

{
 id:"g2u9l1",hidden:true,name:"الوحدة ٩: الرياضة",en:"Sports",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي الألعاب الرياضية ويقول بيلعب إيه.",
 vocab:[["football, basketball, tennis", "كورة قدم, كرة سلة, تنس"], ["swimming, running, racket", "سباحة, جري, مضرب"], ["ball, goal", "كورة, جون"]],
 tasks:[
  {...choice("g2u9o1","Your friend asks you to play. What do you say?","صاحبك بيقولك نلعب. تقول إيه؟","Let's play!",["Let's play!", "Goodbye!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g2u9b1","Which word means كورة قدم؟","اختار كلمة كورة قدم.","football",["football", "basketball", "tennis"]),type:'word-use'},
  listen("g2u9b2","basketball","basketball",["football", "basketball", "tennis"]),
  {...choice("g2u9b3","Which one is the tennis?","اختار تنس.","tennis",["tennis", "football", "basketball"]),type:'word-use'},
  {...choice("g2u9b4","Which word means سباحة؟","اختار كلمة سباحة.","swimming",["swimming", "football", "basketball"]),type:'word-use'},
  listen("g2u9b5","running","running",["football", "running", "basketball"]),
  {...choice("g2u9b6","Which word means مضرب؟","اختار كلمة مضرب.","racket",["racket", "football", "basketball"]),type:'word-use'},
  listen("g2u9b7","ball","ball",["football", "ball", "basketball"]),
  {...choice("g2u9b8","Which one is the goal?","اختار جون.","goal",["goal", "football", "basketball"]),type:'word-use'},
  order("g2u9b9","Put the words in order.","أنا بلعب كورة قدم.",["play", "football", "I"],"I play football."),
  order("g2u9b10","Put the words in order.","في كام لاعب؟",["players", "are", "there", "How", "many"],"How many players are there?")
 ]},

{
 id:"g2u10l1",hidden:true,name:"الوحدة ١٠: المواصلات",en:"Transportation",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف وسايل المواصلات ويقول بيروح إزاي.",
 vocab:[["car, bus, bicycle", "عربية, أتوبيس, عجلة"], ["walk, train, boat", "يمشي, قطر, مركب"], ["library", "مكتبة"]],
 tasks:[
  {...choice("g2u10o1","The school bus is here. What do you say to your mother?","أتوبيس المدرسة وصل. تقول لماما إيه؟","Goodbye!",["Goodbye!", "Hello!", "Thank you!"]),type:'word-use',opener:true},
  {...choice("g2u10b1","Which word means عربية؟","اختار كلمة عربية.","car",["car", "bus", "bicycle"]),type:'word-use'},
  listen("g2u10b2","bus","bus",["car", "bus", "bicycle"]),
  {...choice("g2u10b3","Which one is the bicycle?","اختار عجلة.","bicycle",["bicycle", "car", "bus"]),type:'word-use'},
  {...choice("g2u10b4","Which word means يمشي؟","اختار كلمة يمشي.","walk",["walk", "car", "bus"]),type:'word-use'},
  listen("g2u10b5","train","train",["car", "train", "bus"]),
  {...choice("g2u10b6","Which word means مركب؟","اختار كلمة مركب.","boat",["boat", "car", "bus"]),type:'word-use'},
  listen("g2u10b7","library","library",["car", "library", "bus"]),
  order("g2u10b8","Put the words in order.","أنا بروح المدرسة بالأتوبيس.",["go", "to", "school", "by", "bus", "I"],"I go to school by bus."),
  order("g2u10b9","Put the words in order.","العربية سريعة.",["is", "fast", "The", "car"],"The car is fast.")
 ]},

{
 id:"g2u11l1",hidden:true,name:"الوحدة ١١: الأهرامات",en:"The Pyramids",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف الأهرامات والجمل والصحراء ويحكي عن الرحلة.",
 vocab:[["pyramids, desert, camel", "أهرامات, صحرا, جمل"], ["juice, camera, trip", "عصير, كاميرا, رحلة"], ["statue, guide", "تمثال, مرشد"]],
 tasks:[
  {...choice("g2u11o1","You see the Pyramids for the first time. What do you say?","شفت الأهرامات أول مرة. تقول إيه؟","Wow!",["Wow!", "Goodbye!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g2u11b1","Which word means أهرامات؟","اختار كلمة أهرامات.","pyramids",["pyramids", "desert", "camel"]),type:'word-use'},
  listen("g2u11b2","desert","desert",["pyramids", "desert", "camel"]),
  {...choice("g2u11b3","Which one is the camel?","اختار جمل.","camel",["camel", "pyramids", "desert"]),type:'word-use'},
  {...choice("g2u11b4","Which word means عصير؟","اختار كلمة عصير.","juice",["juice", "pyramids", "desert"]),type:'word-use'},
  listen("g2u11b5","camera","camera",["pyramids", "camera", "desert"]),
  {...choice("g2u11b6","Which word means رحلة؟","اختار كلمة رحلة.","trip",["trip", "pyramids", "desert"]),type:'word-use'},
  listen("g2u11b7","statue","statue",["pyramids", "statue", "desert"]),
  {...choice("g2u11b8","Which one is the guide?","اختار مرشد.","guide",["guide", "pyramids", "desert"]),type:'word-use'},
  order("g2u11b9","Put the words in order.","الأهرامات في مصر.",["Pyramids", "are", "in", "Egypt", "The"],"The Pyramids are in Egypt."),
  order("g2u11b10","Put the words in order.","أنا باخد صور.",["pictures", "I", "take"],"I take pictures.")
 ]},

{
 id:"g2u12l1",hidden:true,name:"الوحدة ١٢: يوم مع أسرتي",en:"A Day with My Family",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي عن يوم مع أسرته في الجنينة.",
 vocab:[["family, park, bus", "أسرة, جنينة, أتوبيس"], ["juice, tree, story", "عصير, شجرة, حكاية"]],
 tasks:[
  {...choice("g2u12o1","It is Friday morning. What do you say to your family?","صباح الجمعة. تقول لأسرتك إيه؟","Good morning!",["Good night!", "Good morning!", "Goodbye!"]),type:'word-use',opener:true},
  {...choice("g2u12b1","Which word means أسرة؟","اختار كلمة أسرة.","family",["family", "park", "bus"]),type:'word-use'},
  listen("g2u12b2","park","park",["family", "park", "bus"]),
  {...choice("g2u12b3","Which one is the bus?","اختار أتوبيس.","bus",["bus", "family", "park"]),type:'word-use'},
  {...choice("g2u12b4","Which word means عصير؟","اختار كلمة عصير.","juice",["juice", "family", "park"]),type:'word-use'},
  listen("g2u12b5","tree","tree",["family", "tree", "park"]),
  {...choice("g2u12b6","Which word means حكاية؟","اختار كلمة حكاية.","story",["story", "family", "park"]),type:'word-use'},
  order("g2u12b7","Put the words in order.","إحنا بنروح الجنينة.",["go", "to", "the", "park", "We"],"We go to the park."),
  order("g2u12b8","Put the words in order.","بلعب كورة مع بابا.",["football", "with", "my", "father", "I", "play"],"I play football with my father.")
 ]},

{
 id:"g1u2l1",hidden:true,name:"الوحدة ٢: جنينة الألوان والأشكال",en:"The Garden of Colors and Shapes",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف الألوان والأشكال اللي في الجنينة.",
 vocab:[["red, blue, green", "أحمر, أزرق, أخضر"], ["yellow, circle, square", "أصفر, دايرة, مربع"], ["triangle, bird", "مثلث, طير"]],
 tasks:[
  {...choice("g1u2o1","You are in the garden. A bird flies past. What do you say?","إنت في الجنينة. طير عدّى. تقول إيه؟","Hello, bird!",["Goodbye, bird!", "Hello, bird!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g1u2b1","Which word means أحمر؟","اختار كلمة أحمر.","red",["red", "blue", "green"]),type:'word-use'},
  listen("g1u2b2","blue","blue",["red", "blue", "green"]),
  {...choice("g1u2b3","Which one is green?","اختار أخضر.","green",["green", "red", "blue"]),type:'word-use'},
  {...choice("g1u2b4","Which word means أصفر؟","اختار كلمة أصفر.","yellow",["yellow", "red", "blue"]),type:'word-use'},
  listen("g1u2b5","circle","circle",["red", "circle", "blue"]),
  {...choice("g1u2b6","Which word means مربع؟","اختار كلمة مربع.","square",["square", "red", "blue"]),type:'word-use'},
  listen("g1u2b7","triangle","triangle",["red", "triangle", "blue"]),
  {...choice("g1u2b8","Which one is the bird?","اختار طير.","bird",["bird", "red", "blue"]),type:'word-use'},
  order("g1u2b9","Put the words in order.","النجيلة خضرا.",["grass", "is", "green", "The"],"The grass is green."),
  order("g1u2b10","Put the words in order.","السماء زرقا.",["is", "blue", "The", "sky"],"The sky is blue."),
  order("g1u2b11","Put the words in order.","دي دايرة.",["circle", "This", "is", "a"],"This is a circle.")
 ]},

{
 id:"g1u3l1",hidden:true,name:"الوحدة ٣: بحب أسرتي",en:"I Love My Family",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرّف أفراد أسرته.",
 vocab:[["mother, father, sister", "أم, أب, أخت"], ["brother, grandmother, grandfather", "أخ, جدّة, جدّ"], ["family", "أسرة"]],
 tasks:[
  {...choice("g1u3o1","You show a photo of your family. What do you say?","بتوري صورة أسرتك. تقول إيه؟","This is my family.",["This is my family.", "Goodbye!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g1u3b1","Which word means أم؟","اختار كلمة أم.","mother",["mother", "father", "sister"]),type:'word-use'},
  listen("g1u3b2","father","father",["mother", "father", "sister"]),
  {...choice("g1u3b3","Which one is the sister?","اختار أخت.","sister",["sister", "mother", "father"]),type:'word-use'},
  {...choice("g1u3b4","Which word means أخ؟","اختار كلمة أخ.","brother",["brother", "mother", "father"]),type:'word-use'},
  listen("g1u3b5","grandmother","grandmother",["mother", "grandmother", "father"]),
  {...choice("g1u3b6","Which word means جدّ؟","اختار كلمة جدّ.","grandfather",["grandfather", "mother", "father"]),type:'word-use'},
  listen("g1u3b7","family","family",["mother", "family", "father"]),
  order("g1u3b8","Put the words in order.","ده مين؟",["this", "Who's"],"Who's this?"),
  order("g1u3b9","Put the words in order.","ده بابا.",["my", "father", "This", "is"],"This is my father."),
  order("g1u3b10","Put the words in order.","عندي أخ واحد.",["brother", "I", "have", "1"],"I have 1 brother.")
 ]},

{
 id:"g1u4l1",hidden:true,name:"الوحدة ٤: جسمي وحواسّي",en:"My Body and My Senses",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي أجزاء جسمه ويقول بيشوف ويسمع بإيه.",
 vocab:[["head, eyes, ears", "راس, عيون, ودان"], ["nose, mouth, hand", "مناخير, بقّ, إيد"], ["leg, foot", "رجل, قدم"]],
 tasks:[
  {...choice("g1u4o1","You wake up in the morning. What do you say?","صحيت الصبح. تقول إيه؟","Good morning!",["Good night!", "Good morning!", "Goodbye!"]),type:'word-use',opener:true},
  {...choice("g1u4b1","Which word means راس؟","اختار كلمة راس.","head",["head", "eyes", "ears"]),type:'word-use'},
  listen("g1u4b2","eyes","eyes",["head", "eyes", "ears"]),
  {...choice("g1u4b3","Which one shows the ears?","اختار ودان.","ears",["ears", "head", "eyes"]),type:'word-use'},
  {...choice("g1u4b4","Which word means مناخير؟","اختار كلمة مناخير.","nose",["nose", "head", "eyes"]),type:'word-use'},
  listen("g1u4b5","mouth","mouth",["head", "mouth", "eyes"]),
  {...choice("g1u4b6","Which word means إيد؟","اختار كلمة إيد.","hand",["hand", "head", "eyes"]),type:'word-use'},
  listen("g1u4b7","leg","leg",["head", "leg", "eyes"]),
  {...choice("g1u4b8","Which one is the foot?","اختار قدم.","foot",["foot", "head", "eyes"]),type:'word-use'},
  order("g1u4b9","Put the words in order.","عندي عينين.",["have", "2", "eyes", "I"],"I have 2 eyes."),
  order("g1u4b10","Put the words in order.","أنا بشوف بعيني.",["see", "with", "my", "eyes", "I", "can"],"I can see with my eyes."),
  order("g1u4b11","Put the words in order.","أنا بسمع بوداني.",["with", "my", "ears", "I", "can", "hear"],"I can hear with my ears.")
 ]},

{
 id:"g1u5l1",hidden:true,name:"الوحدة ٥: في المزرعة",en:"On the Farm",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف حيوانات المزرعة وإيه اللي بتديه.",
 vocab:[["farm, cow, duck", "مزرعة, بقرة, بطة"], ["chicken, milk, cheese", "فرخة, لبن, جبنة"]],
 tasks:[
  {...choice("g1u5o1","You visit the farm. What do you say to the farmer?","زرت المزرعة. تقول للفلاح إيه؟","Hello!",["Goodbye!", "Hello!", "Thank you!"]),type:'word-use',opener:true},
  {...choice("g1u5b1","Which word means مزرعة؟","اختار كلمة مزرعة.","farm",["farm", "cow", "duck"]),type:'word-use'},
  listen("g1u5b2","cow","cow",["farm", "cow", "duck"]),
  {...choice("g1u5b3","Which one is the duck?","اختار بطة.","duck",["duck", "farm", "cow"]),type:'word-use'},
  {...choice("g1u5b4","Which word means فرخة؟","اختار كلمة فرخة.","chicken",["chicken", "farm", "cow"]),type:'word-use'},
  listen("g1u5b5","milk","milk",["farm", "milk", "cow"]),
  {...choice("g1u5b6","Which word means جبنة؟","اختار كلمة جبنة.","cheese",["cheese", "farm", "cow"]),type:'word-use'},
  order("g1u5b7","Put the words in order.","البقرة بتدينا لبن.",["cow", "gives", "us", "milk", "The"],"The cow gives us milk."),
  order("g1u5b8","Put the words in order.","البقرة كبيرة.",["is", "big", "The", "cow"],"The cow is big.")
 ]},

{
 id:"g1u6l1",hidden:true,name:"الوحدة ٦: حيوانات حواليا",en:"Animals Around Me",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف حيوانات الغابة ويقول عندها كام رجل.",
 vocab:[["bird, lion, elephant", "طير, أسد, فيل"], ["monkey, giraffe, snake", "قرد, زرافة, حية"]],
 tasks:[
  {...choice("g1u6o1","You go to the zoo. What do you say?","رحت الجنينة المفتوحة. تقول إيه؟","Wow!",["Wow!", "Goodbye!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g1u6b1","Which word means طير؟","اختار كلمة طير.","bird",["bird", "lion", "elephant"]),type:'word-use'},
  listen("g1u6b2","lion","lion",["bird", "lion", "elephant"]),
  {...choice("g1u6b3","Which one is the elephant?","اختار فيل.","elephant",["elephant", "bird", "lion"]),type:'word-use'},
  {...choice("g1u6b4","Which word means قرد؟","اختار كلمة قرد.","monkey",["monkey", "bird", "lion"]),type:'word-use'},
  listen("g1u6b5","giraffe","giraffe",["bird", "giraffe", "lion"]),
  {...choice("g1u6b6","Which word means حية؟","اختار كلمة حية.","snake",["snake", "bird", "lion"]),type:'word-use'},
  order("g1u6b7","Put the words in order.","الأسد عنده أربع رجلين.",["lion", "has", "4", "legs", "The"],"The lion has 4 legs."),
  order("g1u6b8","Put the words in order.","الطير في القفص.",["is", "in", "the", "cage", "The", "bird"],"The bird is in the cage.")
 ]},

{
 id:"g1u7l1",hidden:true,name:"الوحدة ٧: أسبوعي",en:"My Week",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف أيام الأسبوع ويقول بيأكل إيه.",
 vocab:[["Saturday, Sunday, Monday", "السبت, الحد, الاتنين"], ["Tuesday, Wednesday, Thursday", "التلات, الأربع, الخميس"], ["Friday, breakfast", "الجمعة, فطار"]],
 tasks:[
  {...choice("g1u7o1","It is morning and you are at school. What do you say?","الصبح وإنت في المدرسة. تقول إيه؟","Good morning!",["Good night!", "Good morning!", "Goodbye!"]),type:'word-use',opener:true},
  {...choice("g1u7b1","Which word means السبت؟","اختار كلمة السبت.","Saturday",["Saturday", "Sunday", "Monday"]),type:'word-use'},
  listen("g1u7b2","Sunday","Sunday",["Saturday", "Sunday", "Monday"]),
  {...choice("g1u7b3","Which one is the Monday?","اختار الاتنين.","Monday",["Monday", "Saturday", "Sunday"]),type:'word-use'},
  {...choice("g1u7b4","Which word means التلات؟","اختار كلمة التلات.","Tuesday",["Tuesday", "Saturday", "Sunday"]),type:'word-use'},
  listen("g1u7b5","Wednesday","Wednesday",["Saturday", "Wednesday", "Sunday"]),
  {...choice("g1u7b6","Which word means الخميس؟","اختار كلمة الخميس.","Thursday",["Thursday", "Saturday", "Sunday"]),type:'word-use'},
  listen("g1u7b7","Friday","Friday",["Saturday", "Friday", "Sunday"]),
  {...choice("g1u7b8","Which one is the breakfast?","اختار فطار.","breakfast",["breakfast", "Saturday", "Sunday"]),type:'word-use'},
  order("g1u7b9","Put the words in order.","النهارده يوم إيه؟",["day", "is", "it", "today", "What"],"What day is it today?"),
  order("g1u7b10","Put the words in order.","بأكل عيش وبيض.",["bread", "and", "eggs", "I", "eat"],"I eat bread and eggs.")
 ]},

{
 id:"g1u8l1",hidden:true,name:"الوحدة ٨: مشاعري",en:"Feelings",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يقول إحساسه ويسأل غيره.",
 vocab:[["happy, sad, tired", "مبسوط, زعلان, تعبان"], ["hot, cold, hungry", "سخنان, بردان, جعان"]],
 tasks:[
  {...choice("g1u8o1","Your friend gives you a present. How do you feel?","صاحبك جابلك هدية. حاسس بإيه؟","I am happy.",["I am sad.", "I am happy.", "I am tired."]),type:'word-use',opener:true},
  {...choice("g1u8b1","Which word means مبسوط؟","اختار كلمة مبسوط.","happy",["happy", "sad", "tired"]),type:'word-use'},
  listen("g1u8b2","sad","sad",["happy", "sad", "tired"]),
  {...choice("g1u8b3","Which one is tired?","اختار تعبان.","tired",["tired", "happy", "sad"]),type:'word-use'},
  {...choice("g1u8b4","Which word means سخنان؟","اختار كلمة سخنان.","hot",["hot", "happy", "sad"]),type:'word-use'},
  listen("g1u8b5","cold","cold",["happy", "cold", "sad"]),
  {...choice("g1u8b6","Which word means جعان؟","اختار كلمة جعان.","hungry",["hungry", "happy", "sad"]),type:'word-use'},
  order("g1u8b7","Put the words in order.","أنا مبسوط.",["am", "happy", "I"],"I am happy."),
  order("g1u8b8","Put the words in order.","حاسس بإيه؟",["you", "feel", "How", "do"],"How do you feel?")
 ]},

{
 id:"g1u9l1",hidden:true,name:"الوحدة ٩: الفصول",en:"Seasons",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف الفصول والجو في كل فصل.",
 vocab:[["spring, summer, fall", "الربيع, الصيف, الخريف"], ["winter, sunny, windy", "الشتا, مشمس, فيه هوا"], ["rainy, cloudy", "بتمطر, مغيّم"]],
 tasks:[
  {...choice("g1u9o1","It is your birthday. What do you say?","عيد ميلادك. تقول إيه؟","Thank you!",["Goodbye!", "Thank you!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g1u9b1","Which word means الربيع؟","اختار كلمة الربيع.","spring",["spring", "summer", "fall"]),type:'word-use'},
  listen("g1u9b2","summer","summer",["spring", "summer", "fall"]),
  {...choice("g1u9b3","Which one is the fall?","اختار الخريف.","fall",["fall", "spring", "summer"]),type:'word-use'},
  {...choice("g1u9b4","Which word means الشتا؟","اختار كلمة الشتا.","winter",["winter", "spring", "summer"]),type:'word-use'},
  listen("g1u9b5","sunny","sunny",["spring", "sunny", "summer"]),
  {...choice("g1u9b6","Which word means فيه هوا؟","اختار كلمة فيه هوا.","windy",["windy", "spring", "summer"]),type:'word-use'},
  listen("g1u9b7","rainy","rainy",["spring", "rainy", "summer"]),
  {...choice("g1u9b8","Which one is cloudy?","اختار مغيّم.","cloudy",["cloudy", "spring", "summer"]),type:'word-use'},
  order("g1u9b9","Put the words in order.","الجو في الصيف عامل إيه؟",["the", "weather", "like", "in", "summer", "What's"],"What's the weather like in summer?"),
  order("g1u9b10","Put the words in order.","عيد ميلادك إمتى؟",["your", "birthday", "When", "is"],"When is your birthday?")
 ]},

{
 id:"g1u10l1",hidden:true,name:"الوحدة ١٠: بيتي",en:"My House",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف أوض البيت ويقول بينام فين.",
 vocab:[["bedroom, bathroom, kitchen", "أوضة النوم, حمّام, مطبخ"], ["living room, bed, fridge", "أوضة القعدة, سرير, تلاجة"]],
 tasks:[
  {...choice("g1u10o1","You are home and it is late. What do you say?","إنت في البيت والوقت اتأخر. تقول إيه؟","Good night!",["Good morning!", "Good night!", "Hello!"]),type:'word-use',opener:true},
  {...choice("g1u10b1","Which word means أوضة النوم؟","اختار كلمة أوضة النوم.","bedroom",["bedroom", "bathroom", "kitchen"]),type:'word-use'},
  listen("g1u10b2","bathroom","bathroom",["bedroom", "bathroom", "kitchen"]),
  {...choice("g1u10b3","Which one is the kitchen?","اختار مطبخ.","kitchen",["kitchen", "bedroom", "bathroom"]),type:'word-use'},
  {...choice("g1u10b4","Which word means أوضة القعدة؟","اختار كلمة أوضة القعدة.","living room",["living room", "bedroom", "bathroom"]),type:'word-use'},
  listen("g1u10b5","bed","bed",["bedroom", "bed", "bathroom"]),
  {...choice("g1u10b6","Which word means تلاجة؟","اختار كلمة تلاجة.","fridge",["fridge", "bedroom", "bathroom"]),type:'word-use'},
  order("g1u10b7","Put the words in order.","دي أوضة القعدة.",["is", "the", "living", "room", "This"],"This is the living room."),
  order("g1u10b8","Put the words in order.","أنا بنام في أوضة النوم.",["in", "the", "bedroom", "I", "sleep"],"I sleep in the bedroom.")
 ]},

{
 id:"g1u11l1",hidden:true,name:"الوحدة ١١: الحتة بتاعتنا",en:"Neighborhood",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف أماكن الحتة ويقول بيروح فين.",
 vocab:[["hospital, school, shop", "مستشفى, مدرسة, دكان"], ["street, car, bus", "شارع, عربية, أتوبيس"], ["park", "جنينة"]],
 tasks:[
  {...choice("g1u11o1","You are ill and your mother takes you out. Where do you go?","إنت تعبان وماما طلعت بيك. بتروح فين؟","The hospital.",["The park.", "The hospital.", "The zoo."]),type:'word-use',opener:true},
  {...choice("g1u11b1","Which word means مستشفى؟","اختار كلمة مستشفى.","hospital",["hospital", "school", "shop"]),type:'word-use'},
  listen("g1u11b2","school","school",["hospital", "school", "shop"]),
  {...choice("g1u11b3","Which one is the shop?","اختار دكان.","shop",["shop", "hospital", "school"]),type:'word-use'},
  {...choice("g1u11b4","Which word means شارع؟","اختار كلمة شارع.","street",["street", "hospital", "school"]),type:'word-use'},
  listen("g1u11b5","car","car",["hospital", "car", "school"]),
  {...choice("g1u11b6","Which word means أتوبيس؟","اختار كلمة أتوبيس.","bus",["bus", "hospital", "school"]),type:'word-use'},
  listen("g1u11b7","park","park",["hospital", "park", "school"]),
  order("g1u11b8","Put the words in order.","بتروح فين لما تكون تعبان؟",["do", "you", "go", "when", "you're", "sick", "Where"],"Where do you go when you're sick?"),
  order("g1u11b9","Put the words in order.","شايف عربية نقل.",["a", "truck", "I", "see"],"I see a truck.")
 ]},

{
 id:"g1u12l1",hidden:true,name:"الوحدة ١٢: حكاية صاحبين وتفاحة",en:"Story: Two Friends and One Apple",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي حكاية صاحبين وتفاحة واحدة.",
 vocab:[["sunny, park, apple", "مشمس, جنينة, تفاحة"], ["happy, sad, smile", "مبسوط, زعلان, يبتسم"], ["friend", "صاحب"]],
 tasks:[
  {...choice("g1u12o1","Two friends find one apple. What do they say?","صاحبين لقوا تفاحة واحدة. يقولوا إيه؟","Let's share!",["Let's share!", "Goodbye!", "I am seven."]),type:'word-use',opener:true},
  {...choice("g1u12b1","Which word means مشمس؟","اختار كلمة مشمس.","sunny",["sunny", "park", "apple"]),type:'word-use'},
  listen("g1u12b2","park","park",["sunny", "park", "apple"]),
  {...choice("g1u12b3","Which one is the apple?","اختار تفاحة.","apple",["apple", "sunny", "park"]),type:'word-use'},
  {...choice("g1u12b4","Which word means مبسوط؟","اختار كلمة مبسوط.","happy",["happy", "sunny", "park"]),type:'word-use'},
  listen("g1u12b5","sad","sad",["sunny", "sad", "park"]),
  {...choice("g1u12b6","Which word means يبتسم؟","اختار كلمة يبتسم.","smile",["smile", "sunny", "park"]),type:'word-use'},
  listen("g1u12b7","friend","friend",["sunny", "friend", "park"]),
  order("g1u12b8","Put the words in order.","ده صاحبي.",["is", "my", "friend", "This"],"This is my friend."),
  order("g1u12b9","Put the words in order.","إحنا مبسوطين.",["happy", "We", "are"],"We are happy.")
 ]},

{
 id:"g3u1l1",hidden:true,name:"الوحدة ١: نتعلم مع بعض",en:"Let's Learn Together!",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسلّم ويعرّف نفسه ويقول إزي حاله.",
 vocab:[["hello, goodbye, good morning", "أهلًا, مع السلامة, صباح الخير"], ["see you later, nice to meet you, thank you", "أشوفك بعدين, تشرّفت بمعرفتك, شكرًا"]],
 tasks:[
  {...choice("g3u1o1","A new pupil joins your class. What do you say?","طالب جديد دخل فصلك. تقول إيه؟","Nice to meet you.",["Goodbye.", "Nice to meet you.", "See you later."]),type:'word-use',opener:true},
  {...choice("g3u1b1","Which word means أهلًا؟","اختار كلمة أهلًا.","hello",["hello", "goodbye", "good morning"]),type:'word-use'},
  listen("g3u1b2","goodbye","goodbye",["hello", "goodbye", "good morning"]),
  {...choice("g3u1b3","Which one is the good morning?","اختار صباح الخير.","good morning",["good morning", "hello", "goodbye"]),type:'word-use'},
  {...choice("g3u1b4","Which word means أشوفك بعدين؟","اختار كلمة أشوفك بعدين.","see you later",["see you later", "hello", "goodbye"]),type:'word-use'},
  listen("g3u1b5","nice to meet you","nice to meet you",["hello", "nice to meet you", "goodbye"]),
  {...choice("g3u1b6","Which word means شكرًا؟","اختار كلمة شكرًا.","thank you",["thank you", "hello", "goodbye"]),type:'word-use'},
  order("g3u1b7","Put the words in order.","إزي حالك؟",["are", "you", "How"],"How are you?"),
  order("g3u1b8","Put the words in order.","أنا بخير، شكرًا.",["thank", "you", "I'm", "fine,"],"I'm fine, thank you.")
 ]},

{
 id:"g3u2l1",hidden:true,name:"الوحدة ٢: أسرتي وأنا",en:"My Family and I",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرّف أسرته ويسمّي شغل الناس حواليه.",
 vocab:[["father, mother, brother", "أب, أم, أخ"], ["sister, grandmother, grandfather", "أخت, جدّة, جدّ"], ["teacher, doctor, aunt", "معلّم, دكتور, عمة"], ["cousin, uncle, baker", "ابن عم, عم, خبّاز"], ["farmer, pilot", "فلاح, طيّار"]],
 tasks:[
  {...choice("g3u2o1","You show a photo of your family to a friend. What do you say?","بتوري صورة أسرتك لصاحبك. تقول إيه؟","This is my family.",["This is my family.", "Goodbye.", "I'm fine."]),type:'word-use',opener:true},
  {...choice("g3u2b1","Which word means أب؟","اختار كلمة أب.","father",["father", "mother", "brother"]),type:'word-use'},
  listen("g3u2b2","mother","mother",["father", "mother", "brother"]),
  {...choice("g3u2b3","Which one is the brother?","اختار أخ.","brother",["brother", "father", "mother"]),type:'word-use'},
  {...choice("g3u2b4","Which word means أخت؟","اختار كلمة أخت.","sister",["sister", "father", "mother"]),type:'word-use'},
  listen("g3u2b5","grandmother","grandmother",["father", "grandmother", "mother"]),
  {...choice("g3u2b6","Which word means جدّ؟","اختار كلمة جدّ.","grandfather",["grandfather", "father", "mother"]),type:'word-use'},
  listen("g3u2b7","teacher","teacher",["father", "teacher", "mother"]),
  {...choice("g3u2b8","Which one is the doctor?","اختار دكتور.","doctor",["doctor", "father", "mother"]),type:'word-use'},
  {...choice("g3u2b9","Which word means عمة؟","اختار كلمة عمة.","aunt",["aunt", "father", "mother"]),type:'word-use'},
  listen("g3u2b10","cousin","cousin",["father", "cousin", "mother"]),
  {...choice("g3u2b11","Which word means عم؟","اختار كلمة عم.","uncle",["uncle", "father", "mother"]),type:'word-use'},
  listen("g3u2b12","baker","baker",["father", "baker", "mother"]),
  {...choice("g3u2b13","Which one is the farmer?","اختار فلاح.","farmer",["farmer", "father", "mother"]),type:'word-use'},
  {...choice("g3u2b14","Which word means طيّار؟","اختار كلمة طيّار.","pilot",["pilot", "father", "mother"]),type:'word-use'},
  order("g3u2b15","Put the words in order.","ده أخويا.",["is", "my", "brother", "This"],"This is my brother."),
  order("g3u2b16","Put the words in order.","ماما معلّمة.",["is", "a", "teacher", "My", "mother"],"My mother is a teacher.")
 ]},

{
 id:"g3u3l1",hidden:true,name:"الوحدة ٣: مغامرات جديدة",en:"New Adventures",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف أماكن في المدينة ويقول بيروح فين.",
 vocab:[["house, park, library", "بيت, جنينة, مكتبة"], ["supermarket, museum, train station", "سوبر ماركت, متحف, محطة القطر"]],
 tasks:[
  {...choice("g3u3o1","It is the weekend. Where do you want to go?","إجازة. عايز تروح فين؟","The park!",["The park!", "Goodbye!", "I'm fine."]),type:'word-use',opener:true},
  {...choice("g3u3b1","Which word means بيت؟","اختار كلمة بيت.","house",["house", "park", "library"]),type:'word-use'},
  listen("g3u3b2","park","park",["house", "park", "library"]),
  {...choice("g3u3b3","Which one is the library?","اختار مكتبة.","library",["library", "house", "park"]),type:'word-use'},
  {...choice("g3u3b4","Which word means سوبر ماركت؟","اختار كلمة سوبر ماركت.","supermarket",["supermarket", "house", "park"]),type:'word-use'},
  listen("g3u3b5","museum","museum",["house", "museum", "park"]),
  {...choice("g3u3b6","Which word means محطة القطر؟","اختار كلمة محطة القطر.","train station",["train station", "house", "park"]),type:'word-use'},
  order("g3u3b7","Put the words in order.","يلا نروح الجنينة.",["go", "to", "the", "park", "Let's"],"Let's go to the park."),
  order("g3u3b8","Put the words in order.","المكتبة كبيرة.",["is", "big", "The", "library"],"The library is big.")
 ]},

{
 id:"g3u4l1",hidden:true,name:"الوحدة ٤: يلا نحكي حكايات",en:"Let's Tell Stories!",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يقول إحساسه في الحكاية.",
 vocab:[["happy, sad, tired", "مبسوط, زعلان, تعبان"], ["excited, scared, angry", "متحمّس, خايف, غضبان"], ["bored", "زهقان"]],
 tasks:[
  {...choice("g3u4o1","The story is funny. How do you feel?","الحكاية مضحكة. حاسس بإيه؟","I am happy.",["I am sad.", "I am happy.", "I am bored."]),type:'word-use',opener:true},
  {...choice("g3u4b1","Which word means مبسوط؟","اختار كلمة مبسوط.","happy",["happy", "sad", "tired"]),type:'word-use'},
  listen("g3u4b2","sad","sad",["happy", "sad", "tired"]),
  {...choice("g3u4b3","Which one is tired?","اختار تعبان.","tired",["tired", "happy", "sad"]),type:'word-use'},
  {...choice("g3u4b4","Which word means متحمّس؟","اختار كلمة متحمّس.","excited",["excited", "happy", "sad"]),type:'word-use'},
  listen("g3u4b5","scared","scared",["happy", "scared", "sad"]),
  {...choice("g3u4b6","Which word means غضبان؟","اختار كلمة غضبان.","angry",["angry", "happy", "sad"]),type:'word-use'},
  listen("g3u4b7","bored","bored",["happy", "bored", "sad"]),
  order("g3u4b8","Put the words in order.","أنا مبسوط.",["am", "happy", "I"],"I am happy."),
  order("g3u4b9","Put the words in order.","الحكاية مضحكة.",["is", "funny", "The", "story"],"The story is funny.")
 ]},

{
 id:"g3u5l1",hidden:true,name:"الوحدة ٥: مع بعض أحسن",en:"Together Is Better",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن المساعدة والشغل مع بعض.",
 vocab:[["share, care, help", "يشارك, يهتم, يساعد"], ["cheer, plant, tidy up", "يشجّع, يزرع, يرتّب"]],
 tasks:[
  {...choice("g3u5o1","Your friend is carrying a heavy box. What do you say?","صاحبك شايل صندوق تقيل. تقول إيه؟","Let me help you.",["Goodbye.", "Let me help you.", "I'm fine."]),type:'word-use',opener:true},
  {...choice("g3u5b1","Which word means يشارك؟","اختار كلمة يشارك.","share",["share", "care", "help"]),type:'word-use'},
  listen("g3u5b2","care","care",["share", "care", "help"]),
  {...choice("g3u5b3","Which one is the help?","اختار يساعد.","help",["help", "share", "care"]),type:'word-use'},
  {...choice("g3u5b4","Which word means يشجّع؟","اختار كلمة يشجّع.","cheer",["cheer", "share", "care"]),type:'word-use'},
  listen("g3u5b5","plant","plant",["share", "plant", "care"]),
  {...choice("g3u5b6","Which word means يرتّب؟","اختار كلمة يرتّب.","tidy up",["tidy up", "share", "care"]),type:'word-use'},
  order("g3u5b7","Put the words in order.","يلا نرتّب مع بعض.",["tidy", "up", "together", "Let's"],"Let's tidy up together."),
  order("g3u5b8","Put the words in order.","إحنا بنشارك اللعب.",["the", "toys", "We", "share"],"We share the toys.")
 ]},

{
 id:"g3u6l1",hidden:true,name:"الوحدة ٦: جرّب تحلم",en:"Dare to Dream",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن هدفه وإنه بيحاول.",
 vocab:[["goal, try, plan", "هدف, يحاول, خطة"], ["practice, success, celebrate", "يتدرب, نجاح, يحتفل"]],
 tasks:[
  {...choice("g3u6o1","You finish a hard task. What do you say?","خلّصت حاجة صعبة. تقول إيه؟","I did it!",["I did it!", "Goodbye.", "I'm sad."]),type:'word-use',opener:true},
  {...choice("g3u6b1","Which word means هدف؟","اختار كلمة هدف.","goal",["goal", "try", "plan"]),type:'word-use'},
  listen("g3u6b2","try","try",["goal", "try", "plan"]),
  {...choice("g3u6b3","Which one is the plan?","اختار خطة.","plan",["plan", "goal", "try"]),type:'word-use'},
  {...choice("g3u6b4","Which word means يتدرب؟","اختار كلمة يتدرب.","practice",["practice", "goal", "try"]),type:'word-use'},
  listen("g3u6b5","success","success",["goal", "success", "try"]),
  {...choice("g3u6b6","Which word means يحتفل؟","اختار كلمة يحتفل.","celebrate",["celebrate", "goal", "try"]),type:'word-use'},
  order("g3u6b7","Put the words in order.","بحاول تاني.",["try", "again", "I"],"I try again."),
  order("g3u6b8","Put the words in order.","إحنا بنحتفل بالنجاح.",["success", "We", "celebrate"],"We celebrate success.")
 ]},

{
 id:"g3u7l1",hidden:true,name:"الوحدة ٧: الأمان",en:"Safety",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف قواعد الأمان في الشارع والبيت.",
 vocab:[["safety, dangerous, safe", "أمان, خطير, آمن"], ["careful, helmet, street", "خد بالك, خوذة, شارع"], ["signs, rules", "علامات, قواعد"]],
 tasks:[
  {...choice("g3u7o1","You are about to cross the street. What do you do?","هتعدّي الشارع. تعمل إيه؟","Look both ways.",["Run fast.", "Look both ways.", "Close your eyes."]),type:'word-use',opener:true},
  {...choice("g3u7b1","Which word means أمان؟","اختار كلمة أمان.","safety",["safety", "dangerous", "safe"]),type:'word-use'},
  listen("g3u7b2","dangerous","dangerous",["safety", "dangerous", "safe"]),
  {...choice("g3u7b3","Which one is safe?","اختار آمن.","safe",["safe", "safety", "dangerous"]),type:'word-use'},
  {...choice("g3u7b4","Which word means خد بالك؟","اختار كلمة خد بالك.","careful",["careful", "safety", "dangerous"]),type:'word-use'},
  listen("g3u7b5","helmet","helmet",["safety", "helmet", "dangerous"]),
  {...choice("g3u7b6","Which word means شارع؟","اختار كلمة شارع.","street",["street", "safety", "dangerous"]),type:'word-use'},
  listen("g3u7b7","signs","signs",["safety", "signs", "dangerous"]),
  {...choice("g3u7b8","Which one shows the rules?","اختار قواعد.","rules",["rules", "safety", "dangerous"]),type:'word-use'},
  order("g3u7b9","Put the words in order.","قف! متلمسش.",["Don't", "touch", "Stop"],"Stop! Don't touch."),
  order("g3u7b10","Put the words in order.","لبس الخوذة.",["helmet", "Wear", "your"],"Wear your helmet.")
 ]},

{
 id:"g3u8l1",hidden:true,name:"الوحدة ٨: الأكل والصحة",en:"Food and Health",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يفرّق بين الأكل الصحي وغير الصحي.",
 vocab:[["healthy, unhealthy, vegetables", "صحي, غير صحي, خضار"], ["fruit, bread, milk", "فاكهة, عيش, لبن"], ["water, exercise", "مياه, رياضة"]],
 tasks:[
  {...choice("g3u8o1","You want a snack. What is a healthy choice?","عايز سناك. إيه الاختيار الصحي؟","An apple.",["Sweets.", "An apple.", "Soda."]),type:'word-use',opener:true},
  {...choice("g3u8b1","Which word means صحي؟","اختار كلمة صحي.","healthy",["healthy", "unhealthy", "vegetables"]),type:'word-use'},
  listen("g3u8b2","unhealthy","unhealthy",["healthy", "unhealthy", "vegetables"]),
  {...choice("g3u8b3","Which one shows the vegetables?","اختار خضار.","vegetables",["vegetables", "healthy", "unhealthy"]),type:'word-use'},
  {...choice("g3u8b4","Which word means فاكهة؟","اختار كلمة فاكهة.","fruit",["fruit", "healthy", "unhealthy"]),type:'word-use'},
  listen("g3u8b5","bread","bread",["healthy", "bread", "unhealthy"]),
  {...choice("g3u8b6","Which word means لبن؟","اختار كلمة لبن.","milk",["milk", "healthy", "unhealthy"]),type:'word-use'},
  listen("g3u8b7","water","water",["healthy", "water", "unhealthy"]),
  {...choice("g3u8b8","Which one is the exercise?","اختار رياضة.","exercise",["exercise", "healthy", "unhealthy"]),type:'word-use'},
  order("g3u8b9","Put the words in order.","الخضار صحي.",["are", "healthy", "Vegetables"],"Vegetables are healthy."),
  order("g3u8b10","Put the words in order.","بشرب مياه كل يوم.",["water", "every", "day", "I", "drink"],"I drink water every day.")
 ]},

{
 id:"g3u9l1",hidden:true,name:"الوحدة ٩: أبطال حوالينا",en:"Heroes Around Us",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن الأبطال اللي بيساعدوا الناس.",
 vocab:[["hero, brave, kind", "بطل, شجاع, طيب"], ["strong, helpful, policeman", "قوي, بيساعد, شرطي"], ["doctor, teacher", "دكتور, معلّم"]],
 tasks:[
  {...choice("g3u9o1","A fire engine passes with its alarm on. What do you say?","عربية مطافي عدّت بالإنذار. تقول إيه؟","They help people.",["They help people.", "Goodbye.", "I'm bored."]),type:'word-use',opener:true},
  {...choice("g3u9b1","Which word means بطل؟","اختار كلمة بطل.","hero",["hero", "brave", "kind"]),type:'word-use'},
  listen("g3u9b2","brave","brave",["hero", "brave", "kind"]),
  {...choice("g3u9b3","Which one is kind?","اختار طيب.","kind",["kind", "hero", "brave"]),type:'word-use'},
  {...choice("g3u9b4","Which word means قوي؟","اختار كلمة قوي.","strong",["strong", "hero", "brave"]),type:'word-use'},
  listen("g3u9b5","helpful","helpful",["hero", "helpful", "brave"]),
  {...choice("g3u9b6","Which word means شرطي؟","اختار كلمة شرطي.","policeman",["policeman", "hero", "brave"]),type:'word-use'},
  listen("g3u9b7","doctor","doctor",["hero", "doctor", "brave"]),
  {...choice("g3u9b8","Which one is the teacher?","اختار معلّم.","teacher",["teacher", "hero", "brave"]),type:'word-use'},
  order("g3u9b9","Put the words in order.","الدكتور بيساعد الناس.",["doctor", "helps", "people", "The"],"The doctor helps people."),
  order("g3u9b10","Put the words in order.","معلّمي طيب.",["is", "kind", "My", "teacher"],"My teacher is kind.")
 ]},

{
 id:"g3u10l1",hidden:true,name:"الوحدة ١٠: بنعيش مع التكنولوجيا",en:"Living with Technology",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف الأجهزة ويستخدمها بأمان.",
 vocab:[["computer, tablet, phone", "كمبيوتر, تابلت, تليفون"], ["robot, screen, keyboard", "روبوت, شاشة, كيبورد"], ["password, camera", "باسورد, كاميرا"]],
 tasks:[
  {...choice("g3u10o1","A stranger asks for your password. What do you say?","حد غريب بيطلب الباسورد بتاعك. تقول إيه؟","No, I can't share it.",["Here it is.", "No, I can't share it.", "I'm fine."]),type:'word-use',opener:true},
  {...choice("g3u10b1","Which word means كمبيوتر؟","اختار كلمة كمبيوتر.","computer",["computer", "tablet", "phone"]),type:'word-use'},
  listen("g3u10b2","tablet","tablet",["computer", "tablet", "phone"]),
  {...choice("g3u10b3","Which one is the phone?","اختار تليفون.","phone",["phone", "computer", "tablet"]),type:'word-use'},
  {...choice("g3u10b4","Which word means روبوت؟","اختار كلمة روبوت.","robot",["robot", "computer", "tablet"]),type:'word-use'},
  listen("g3u10b5","screen","screen",["computer", "screen", "tablet"]),
  {...choice("g3u10b6","Which word means كيبورد؟","اختار كلمة كيبورد.","keyboard",["keyboard", "computer", "tablet"]),type:'word-use'},
  listen("g3u10b7","password","password",["computer", "password", "tablet"]),
  {...choice("g3u10b8","Which one is the camera?","اختار كاميرا.","camera",["camera", "computer", "tablet"]),type:'word-use'},
  order("g3u10b9","Put the words in order.","بستخدم الكمبيوتر في المدرسة.",["use", "the", "computer", "at", "school", "I"],"I use the computer at school."),
  order("g3u10b10","Put the words in order.","خلي الباسورد بتاعك آمن.",["password", "safe", "Keep", "your"],"Keep your password safe.")
 ]},

{
 id:"g3u11l1",hidden:true,name:"الوحدة ١١: الحيوانات وبيوتها",en:"Animals & Habitats",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يعرف بيوت الحيوانات وإيه اللي بيحميها.",
 vocab:[["habitat, forest, ocean", "بيت الحيوان, غابة, محيط"], ["desert, lion, elephant", "صحرا, أسد, فيل"], ["monkey, bird", "قرد, طير"]],
 tasks:[
  {...choice("g3u11o1","You see a wild animal in the forest. What do you do?","شفت حيوان بري في الغابة. تعمل إيه؟","Stay away and watch.",["Run to it.", "Stay away and watch.", "Touch it."]),type:'word-use',opener:true},
  {...choice("g3u11b1","Which word means بيت الحيوان؟","اختار كلمة بيت الحيوان.","habitat",["habitat", "forest", "ocean"]),type:'word-use'},
  listen("g3u11b2","forest","forest",["habitat", "forest", "ocean"]),
  {...choice("g3u11b3","Which one is the ocean?","اختار محيط.","ocean",["ocean", "habitat", "forest"]),type:'word-use'},
  {...choice("g3u11b4","Which word means صحرا؟","اختار كلمة صحرا.","desert",["desert", "habitat", "forest"]),type:'word-use'},
  listen("g3u11b5","lion","lion",["habitat", "lion", "forest"]),
  {...choice("g3u11b6","Which word means فيل؟","اختار كلمة فيل.","elephant",["elephant", "habitat", "forest"]),type:'word-use'},
  listen("g3u11b7","monkey","monkey",["habitat", "monkey", "forest"]),
  {...choice("g3u11b8","Which one is the bird?","اختار طير.","bird",["bird", "habitat", "forest"]),type:'word-use'},
  order("g3u11b9","Put the words in order.","الأسد بيعيش في الغابة.",["lion", "lives", "in", "the", "forest", "The"],"The lion lives in the forest."),
  order("g3u11b10","Put the words in order.","إحنا بنحمي الطبيعة.",["nature", "We", "protect"],"We protect nature.")
 ]},

{
 id:"g3u12l1",hidden:true,name:"الوحدة ١٢: حكاية الاختيار الأمين",en:"Story: The Honest Choice",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي عن الصدق والاختيار الصح.",
 vocab:[["honest, truth, cheating", "أمين, الحقيقة, غش"], ["choice, nervous, backpack", "اختيار, متوتر, شنطة"]],
 tasks:[
  {...choice("g3u12o1","A friend asks to copy your answers. What do you say?","صاحبك بيقولك انقل إجاباتك. تقول إيه؟","No, that is cheating.",["Take them.", "No, that is cheating.", "I'm fine."]),type:'word-use',opener:true},
  {...choice("g3u12b1","Which word means أمين؟","اختار كلمة أمين.","honest",["honest", "truth", "cheating"]),type:'word-use'},
  listen("g3u12b2","truth","truth",["honest", "truth", "cheating"]),
  {...choice("g3u12b3","Which one is \"cheating\"?","اختار غش.","cheating",["cheating", "honest", "truth"]),type:'word-use'},
  {...choice("g3u12b4","Which word means اختيار؟","اختار كلمة اختيار.","choice",["choice", "honest", "truth"]),type:'word-use'},
  listen("g3u12b5","nervous","nervous",["honest", "nervous", "truth"]),
  {...choice("g3u12b6","Which word means شنطة؟","اختار كلمة شنطة.","backpack",["backpack", "honest", "truth"]),type:'word-use'},
  order("g3u12b7","Put the words in order.","بقول الحقيقة.",["tell", "the", "truth", "I"],"I tell the truth."),
  order("g3u12b8","Put the words in order.","ده الاختيار الأمين.",["the", "honest", "choice", "That", "is"],"That is the honest choice.")
 ]},
{
 id:"g4u1l1",hidden:true,name:"الوحدة ١: الحواس الخمس",en:"The Five Senses",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي الحواس الخمس ويقول بيعمل إيه بكل حاسة.",
 vocab:[["taste, smell, see", "يتذوّق, يشمّ, يشوف"], ["hear, touch, senses", "يسمع, يلمس, حواس"], ["energy, habits, share", "طاقة, عادات, يشارك"], ["owner, greedy, coin", "صاحب, طمّاع, عملة"], ["jingling", "رنّة"]],
 tasks:[
  {...choice("g4u1o1","You smell something sweet from the kitchen. Which sense tells you that?","شمّيت ريحة حلوة من المطبخ. أنهي حاسة عرّفتك؟","Smell.",["Touch.", "Smell.", "Hear."]),type:'word-use',opener:true},
  {...choice("g4u1b1","Which word means يتذوّق؟","اختار كلمة يتذوّق.","taste",["taste", "smell", "see"]),type:'word-use'},
  listen("g4u1b2","smell","smell",["taste", "smell", "see"]),
  {...choice("g4u1b3","Which one is \"see\"?","اختار يشوف.","see",["see", "taste", "smell"]),type:'word-use'},
  {...choice("g4u1b4","Which word means يسمع؟","اختار كلمة يسمع.","hear",["hear", "taste", "smell"]),type:'word-use'},
  listen("g4u1b5","touch","touch",["taste", "touch", "smell"]),
  {...choice("g4u1b6","Which word means حواس؟","اختار كلمة حواس.","senses",["senses", "taste", "smell"]),type:'word-use'},
  listen("g4u1b7","energy","energy",["taste", "energy", "smell"]),
  {...choice("g4u1b8","Which one shows the habits?","اختار عادات.","habits",["habits", "taste", "smell"]),type:'word-use'},
  {...choice("g4u1b9","Which word means يشارك؟","اختار كلمة يشارك.","share",["share", "taste", "smell"]),type:'word-use'},
  listen("g4u1b10","owner","owner",["taste", "owner", "smell"]),
  {...choice("g4u1b11","Which word means طمّاع؟","اختار كلمة طمّاع.","greedy",["greedy", "taste", "smell"]),type:'word-use'},
  listen("g4u1b12","coin","coin",["taste", "coin", "smell"]),
  {...choice("g4u1b13","Which one is \"jingling\"?","اختار رنّة.","jingling",["jingling", "taste", "smell"]),type:'word-use'},
  order("g4u1b14","Put the words in order.","أنا بشوف بعيني.",["see", "with", "my", "eyes", "I"],"I see with my eyes."),
  order("g4u1b15","Put the words in order.","أنا بسمع بوداني.",["with", "my", "ears", "I", "hear"],"I hear with my ears."),
  order("g4u1b16","Put the words in order.","أنا بتذوّق بلساني.",["my", "tongue", "I", "taste", "with"],"I taste with my tongue.")
 ]},
{
 id:"g4u2l1",hidden:true,name:"الوحدة ٢: مجتمعي",en:"My Community",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يقول إيه اللي بيعمله عشان يساعد مجتمعه، ويسأل غيره بيعمل إيه.",
 vocab:[["collect, plant, clean", "يجمع, يزرع, ينضّف"], ["help, feed, volunteer", "يساعد, يطعّم, يتطوّع"], ["community, neighbor, neighborhood", "مجتمع, جار, حيّ"], ["solution, trash bin, traffic", "حل, سلة قمامة, مرور"], ["culture, festival, harvest", "ثقافة, مهرجان, حصاد"], ["turban, sugarcane, Nubia", "عمامة, قصب, النوبة"], ["train station, history", "محطة قطار, تاريخ"]],
 tasks:[
  {...choice("g4u2o1","Your street is dirty and your neighbors need help. What can you do?","شارعكم مليان زبالة وجيرانك محتاجين مساعدة. تعمل إيه؟","Collect the trash.",["Collect the trash.", "Watch TV all day.", "Go to sleep."]),type:'word-use',opener:true},
  {...choice("g4u2b1","Which word means يجمع؟","اختار كلمة يجمع.","collect",["collect", "plant", "clean"]),type:'word-use'},
  listen("g4u2b2","plant","plant",["collect", "plant", "clean"]),
  {...choice("g4u2b3","Which one is clean?","اختار ينضّف.","clean",["clean", "collect", "plant"]),type:'word-use'},
  {...choice("g4u2b4","Which word means يساعد؟","اختار كلمة يساعد.","help",["help", "collect", "plant"]),type:'word-use'},
  listen("g4u2b5","feed","feed",["collect", "feed", "plant"]),
  {...choice("g4u2b6","Which word means يتطوّع؟","اختار كلمة يتطوّع.","volunteer",["volunteer", "collect", "plant"]),type:'word-use'},
  listen("g4u2b7","community","community",["collect", "community", "plant"]),
  {...choice("g4u2b8","Which one is the neighbor?","اختار جار.","neighbor",["neighbor", "collect", "plant"]),type:'word-use'},
  {...choice("g4u2b9","Which word means حيّ؟","اختار كلمة حيّ.","neighborhood",["neighborhood", "collect", "plant"]),type:'word-use'},
  listen("g4u2b10","solution","solution",["collect", "solution", "plant"]),
  {...choice("g4u2b11","Which word means سلة قمامة؟","اختار كلمة سلة قمامة.","trash bin",["trash bin", "collect", "plant"]),type:'word-use'},
  listen("g4u2b12","traffic","traffic",["collect", "traffic", "plant"]),
  {...choice("g4u2b13","Which one is the culture?","اختار ثقافة.","culture",["culture", "collect", "plant"]),type:'word-use'},
  {...choice("g4u2b14","Which word means مهرجان؟","اختار كلمة مهرجان.","festival",["festival", "collect", "plant"]),type:'word-use'},
  listen("g4u2b15","harvest","harvest",["collect", "harvest", "plant"]),
  {...choice("g4u2b16","Which word means عمامة؟","اختار كلمة عمامة.","turban",["turban", "collect", "plant"]),type:'word-use'},
  listen("g4u2b17","sugarcane","sugarcane",["collect", "sugarcane", "plant"]),
  {...choice("g4u2b18","Which one is the Nubia?","اختار النوبة.","Nubia",["Nubia", "collect", "plant"]),type:'word-use'},
  {...choice("g4u2b19","Which word means محطة قطار؟","اختار كلمة محطة قطار.","train station",["train station", "collect", "plant"]),type:'word-use'},
  listen("g4u2b20","history","history",["collect", "history", "plant"]),
  order("g4u2b21","Put the words in order.","أنا بنضّف الزبالة من الشوارع.",["clean", "trash", "from", "the", "streets", "I"],"I clean trash from the streets."),
  order("g4u2b22","Put the words in order.","إنت بتزرع شجر؟",["plant", "trees", "Do", "you"],"Do you plant trees?"),
  order("g4u2b23","Put the words in order.","أنا بطعّم الكلاب والقطط.",["dogs", "and", "cats", "I", "feed", "the"],"I feed the dogs and cats."),
  order("g4u2b24","Put the words in order.","لما كلنا نساعد، بنخلّي مجتمعنا أحسن.",["we", "make", "our", "community", "great", "When", "we", "all", "help,"],"When we all help, we make our community great.")
 ]},
{
 id:"g4u3l1",hidden:true,name:"الوحدة ٣: الحيوانات في عالمنا",en:"Animals In Our World",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي الحيوانات ويوصفها، ويقارن بينها.",
 vocab:[["lion, monkey, elephant", "أسد, قرد, فيل"], ["giraffe, zebra, bear", "زرافة, حمار وحشي, دب"], ["forest, park, guide", "غابة, حديقة عامة, مرشد"], ["vet, challenge, owner", "طبيب بيطري, تحدي, صاحب"], ["safe, birds, hunt", "آمن, طيور, يصطاد"], ["weak, catch, trick", "ضعيف, يمسك, حيلة"], ["pretend, cave", "يتظاهر, كهف"]],
 tasks:[
  {...choice("g4u3o1","You see an animal with a very long neck eating leaves from a tall tree. What is it?","شوفت حيوان رقبته طويلة جدًا وبيأكل ورق من شجرة عالية. إيه هو؟","A giraffe.",["A giraffe.", "A zebra.", "A bear."]),type:'word-use',opener:true},
  {...choice("g4u3b1","Which word means أسد؟","اختار كلمة أسد.","lion",["lion", "monkey", "elephant"]),type:'word-use'},
  listen("g4u3b2","monkey","monkey",["lion", "monkey", "elephant"]),
  {...choice("g4u3b3","Which one is the elephant?","اختار فيل.","elephant",["elephant", "lion", "monkey"]),type:'word-use'},
  {...choice("g4u3b4","Which word means زرافة؟","اختار كلمة زرافة.","giraffe",["giraffe", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b5","zebra","zebra",["lion", "zebra", "monkey"]),
  {...choice("g4u3b6","Which word means دب؟","اختار كلمة دب.","bear",["bear", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b7","forest","forest",["lion", "forest", "monkey"]),
  {...choice("g4u3b8","Which one is the park?","اختار حديقة عامة.","park",["park", "lion", "monkey"]),type:'word-use'},
  {...choice("g4u3b9","Which word means مرشد؟","اختار كلمة مرشد.","guide",["guide", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b10","vet","vet",["lion", "vet", "monkey"]),
  {...choice("g4u3b11","Which word means تحدي؟","اختار كلمة تحدي.","challenge",["challenge", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b12","owner","owner",["lion", "owner", "monkey"]),
  {...choice("g4u3b13","Which one is safe?","اختار آمن.","safe",["safe", "lion", "monkey"]),type:'word-use'},
  {...choice("g4u3b14","Which word means طيور؟","اختار كلمة طيور.","birds",["birds", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b15","hunt","hunt",["lion", "hunt", "monkey"]),
  {...choice("g4u3b16","Which word means ضعيف؟","اختار كلمة ضعيف.","weak",["weak", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b17","catch","catch",["lion", "catch", "monkey"]),
  {...choice("g4u3b18","Which one is the trick?","اختار حيلة.","trick",["trick", "lion", "monkey"]),type:'word-use'},
  {...choice("g4u3b19","Which word means يتظاهر؟","اختار كلمة يتظاهر.","pretend",["pretend", "lion", "monkey"]),type:'word-use'},
  listen("g4u3b20","cave","cave",["lion", "cave", "monkey"]),
  order("g4u3b21","Put the words in order.","الفيل عنده خرطوم طويل.",["elephant", "has", "a", "long", "trunk", "The"],"The elephant has a long trunk."),
  order("g4u3b22","Put the words in order.","الحمار الوحشي عنده جلد مخطط.",["has", "a", "striped", "coat", "The", "zebra"],"The zebra has a striped coat."),
  order("g4u3b23","Put the words in order.","الدب عنده فرو تقيل.",["heavy", "fur", "The", "bear", "has"],"The bear has heavy fur."),
  order("g4u3b24","Put the words in order.","الأفيال محتاجة مساحات أكبر من القرود.",["than", "monkeys", "Elephants", "need", "bigger", "spaces"],"Elephants need bigger spaces than monkeys.")
 ]},
{
 id:"g4u4l1",hidden:true,name:"الوحدة ٤: مصر بلدي",en:"Egypt - My Homeland",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي أشهر الأماكن في مصر ويوصفها.",
 vocab:[["Pyramids, Nile River, Cairo Tower", "الأهرامات, نهر النيل, برج القاهرة"], ["Siwa Oasis, Egyptian Museum, Khan Al-Khalili Bazaar", "واحة سيوة, المتحف المصري, خان الخليلي"], ["treasures, tour guide, tourists", "كنوز, مرشد سياحي, سائحين"], ["gifts, borrow, post office", "هدايا, يستعير, مكتب بريد"]],
 tasks:[
  {...choice("g4u4o1","You are in Cairo and you want to see the whole city from high up. Where do you go?","إنت في القاهرة وعايز تشوف البلد كلها من فوق. تروح فين؟","The Cairo Tower.",["The Cairo Tower.", "The post office.", "The museum."]),type:'word-use',opener:true},
  {...choice("g4u4b1","Which word means الأهرامات؟","اختار كلمة الأهرامات.","Pyramids",["Pyramids", "Nile River", "Cairo Tower"]),type:'word-use'},
  listen("g4u4b2","Nile River","Nile River",["Pyramids", "Nile River", "Cairo Tower"]),
  {...choice("g4u4b3","Which one is the Cairo Tower?","اختار برج القاهرة.","Cairo Tower",["Cairo Tower", "Pyramids", "Nile River"]),type:'word-use'},
  {...choice("g4u4b4","Which word means واحة سيوة؟","اختار كلمة واحة سيوة.","Siwa Oasis",["Siwa Oasis", "Pyramids", "Nile River"]),type:'word-use'},
  listen("g4u4b5","Egyptian Museum","Egyptian Museum",["Pyramids", "Egyptian Museum", "Nile River"]),
  {...choice("g4u4b6","Which word means خان الخليلي؟","اختار كلمة خان الخليلي.","Khan Al-Khalili Bazaar",["Khan Al-Khalili Bazaar", "Pyramids", "Nile River"]),type:'word-use'},
  listen("g4u4b7","treasures","treasures",["Pyramids", "treasures", "Nile River"]),
  {...choice("g4u4b8","Which one is the tour guide?","اختار مرشد سياحي.","tour guide",["tour guide", "Pyramids", "Nile River"]),type:'word-use'},
  {...choice("g4u4b9","Which word means سائحين؟","اختار كلمة سائحين.","tourists",["tourists", "Pyramids", "Nile River"]),type:'word-use'},
  listen("g4u4b10","gifts","gifts",["Pyramids", "gifts", "Nile River"]),
  {...choice("g4u4b11","Which word means يستعير؟","اختار كلمة يستعير.","borrow",["borrow", "Pyramids", "Nile River"]),type:'word-use'},
  listen("g4u4b12","post office","post office",["Pyramids", "post office", "Nile River"]),
  order("g4u4b13","Put the words in order.","واحة سيوة فيها شجر ومية كتير.",["Siwa", "Oasis", "has", "lots", "of", "trees", "and", "water", "The"],"The Siwa Oasis has lots of trees and water."),
  order("g4u4b14","Put the words in order.","نهر النيل نهر طويل جدًا في مصر.",["River", "is", "a", "very", "long", "river", "in", "Egypt", "The", "Nile"],"The Nile River is a very long river in Egypt."),
  order("g4u4b15","Put the words in order.","برج القاهرة عالي جدًا.",["is", "very", "tall", "The", "Cairo", "Tower"],"The Cairo Tower is very tall."),
  order("g4u4b16","Put the words in order.","الناس بنت الأهرامات بحجارة ضخمة.",["to", "build", "the", "Pyramids", "People", "used", "giant", "stones"],"People used giant stones to build the Pyramids.")
 ]},
{
 id:"g4u5l1",hidden:true,name:"الوحدة ٥: يوم في الشغل",en:"A Day at Work",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمّي الوظايف ويقول كل واحد بيعمل إيه.",
 vocab:[["doctor, nurse, teacher", "دكتور, ممرضة, مدرس"], ["engineer, firefighter, police officer", "مهندس, رجل مطافي, شرطي"], ["design, stop fires, save people", "يصمّم, يطفّي الحرائق, ينقذ الناس"]],
 tasks:[
  {...choice("g4u5o1","This person wears a white coat and helps people who are sick. Who is it?","الشخص ده بيلبس بالطو أبيض وبيساعد الناس اللي تعبانة. مين هو؟","A doctor.",["A doctor.", "A firefighter.", "An engineer."]),type:'word-use',opener:true},
  {...choice("g4u5b1","Which word means دكتور؟","اختار كلمة دكتور.","doctor",["doctor", "nurse", "teacher"]),type:'word-use'},
  listen("g4u5b2","nurse","nurse",["doctor", "nurse", "teacher"]),
  {...choice("g4u5b3","Which one is the teacher?","اختار مدرس.","teacher",["teacher", "doctor", "nurse"]),type:'word-use'},
  {...choice("g4u5b4","Which word means مهندس؟","اختار كلمة مهندس.","engineer",["engineer", "doctor", "nurse"]),type:'word-use'},
  listen("g4u5b5","firefighter","firefighter",["doctor", "firefighter", "nurse"]),
  {...choice("g4u5b6","Which word means شرطي؟","اختار كلمة شرطي.","police officer",["police officer", "doctor", "nurse"]),type:'word-use'},
  listen("g4u5b7","design","design",["doctor", "design", "nurse"]),
  {...choice("g4u5b8","Which one is the stop fires?","اختار يطفّي الحرائق.","stop fires",["stop fires", "doctor", "nurse"]),type:'word-use'},
  {...choice("g4u5b9","Which word means ينقذ الناس؟","اختار كلمة ينقذ الناس.","save people",["save people", "doctor", "nurse"]),type:'word-use'},
  order("g4u5b10","Put the words in order.","الدكتور بيلبس بالطو أبيض.",["doctor", "wears", "a", "white", "coat", "A"],"A doctor wears a white coat."),
  order("g4u5b11","Put the words in order.","الممرضة بتلبس يونيفورم أبيض وطاقية.",["wears", "a", "white", "uniform", "and", "a", "cap", "A", "nurse"],"A nurse wears a white uniform and a cap."),
  order("g4u5b12","Put the words in order.","رجل المطافي بيطفّي الحرائق.",["fires", "A", "firefighter", "stops"],"A firefighter stops fires."),
  order("g4u5b13","Put the words in order.","الشرطي بينقذ الناس.",["people", "A", "police", "officer", "saves"],"A police officer saves people.")
 ]},
{
 id:"g4u6l1",hidden:true,name:"الوحدة ٦: الفساتين المية",en:"The Hundred Dresses",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي قصة قصيرة ويوصف الشخصيات والأحداث.",
 vocab:[["nail, hammer, carpenter", "مسمار, شاكوش, نجار"], ["dress, closet, playground", "فستان, دولاب, ملعب"], ["competition, drawings, medal", "مسابقة, رسومات, ميدالية"], ["sign, letter, announce", "لافتة, جواب, يعلن"]],
 tasks:[
  {...choice("g4u6o1","Wanda says she has a hundred dresses in her closet. What does she really have?","واندا بتقول عندها مية فستان في الدولاب. هي عندها إيه بجد؟","A hundred drawings.",["A hundred drawings.", "A hundred medals.", "A hundred signs."]),type:'word-use',opener:true},
  {...choice("g4u6b1","Which word means مسمار؟","اختار كلمة مسمار.","nail",["nail", "hammer", "carpenter"]),type:'word-use'},
  listen("g4u6b2","hammer","hammer",["nail", "hammer", "carpenter"]),
  {...choice("g4u6b3","Which one is the carpenter?","اختار نجار.","carpenter",["carpenter", "nail", "hammer"]),type:'word-use'},
  {...choice("g4u6b4","Which word means فستان؟","اختار كلمة فستان.","dress",["dress", "nail", "hammer"]),type:'word-use'},
  listen("g4u6b5","closet","closet",["nail", "closet", "hammer"]),
  {...choice("g4u6b6","Which word means ملعب؟","اختار كلمة ملعب.","playground",["playground", "nail", "hammer"]),type:'word-use'},
  listen("g4u6b7","competition","competition",["nail", "competition", "hammer"]),
  {...choice("g4u6b8","Which one is the drawings?","اختار رسومات.","drawings",["drawings", "nail", "hammer"]),type:'word-use'},
  {...choice("g4u6b9","Which word means ميدالية؟","اختار كلمة ميدالية.","medal",["medal", "nail", "hammer"]),type:'word-use'},
  listen("g4u6b10","sign","sign",["nail", "sign", "hammer"]),
  {...choice("g4u6b11","Which word means جواب؟","اختار كلمة جواب.","letter",["letter", "nail", "hammer"]),type:'word-use'},
  listen("g4u6b12","announce","announce",["nail", "announce", "hammer"]),
  order("g4u6b13","Put the words in order.","واندا بتقول عندها مية فستان.",["says", "she", "has", "a", "hundred", "dresses", "Wanda"],"Wanda says she has a hundred dresses."),
  order("g4u6b14","Put the words in order.","البنات بيبصّوا على رسوماتها.",["look", "at", "her", "drawings", "The", "girls"],"The girls look at her drawings."),
  order("g4u6b15","Put the words in order.","هو كسب ميدالية في المسابقة.",["medal", "in", "the", "competition", "He", "won", "a"],"He won a medal in the competition."),
  order("g4u6b16","Put the words in order.","النجار بيستخدم شاكوش ومسامير.",["hammer", "and", "nails", "The", "carpenter", "uses", "a"],"The carpenter uses a hammer and nails.")
 ]},
{
 id:"g4u7l1",hidden:true,name:"الوحدة ٧: هنا اللي أنا عايش فيه",en:"This Is Where I Live",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يوصف المكان اللي عايش فيه ويحكي عن الماضي.",
 vocab:[["environment, buildings, city", "بيئة, مباني, مدينة"], ["desert, forest, oasis", "صحراء, غابة, واحة"], ["river, village, wells", "نهر, قرية, آبار"], ["farmed, raised, realized", "زرعوا, ربّوا, أدركوا"], ["advantages, challenges, adapted", "مزايا, تحديات, اتأقلموا"], ["simply, fisherman, sail", "ببساطة, صياد, يبحر"], ["boat, riverbank, palm trees", "مركب, ضفة النهر, نخل"]],
 tasks:[
  {...choice("g4u7o1","Your village is next to the river and the men catch fish for a living. What are they?","قريتك جنب النهر والرجالة بيصطادوا سمك عشان يعيشوا. هما مين؟","Fishermen.",["Fishermen.", "Builders.", "Teachers."]),type:'word-use',opener:true},
  {...choice("g4u7b1","Which word means بيئة؟","اختار كلمة بيئة.","environment",["environment", "buildings", "city"]),type:'word-use'},
  listen("g4u7b2","buildings","buildings",["environment", "buildings", "city"]),
  {...choice("g4u7b3","Which one is the city?","اختار مدينة.","city",["city", "environment", "buildings"]),type:'word-use'},
  {...choice("g4u7b4","Which word means صحراء؟","اختار كلمة صحراء.","desert",["desert", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b5","forest","forest",["environment", "forest", "buildings"]),
  {...choice("g4u7b6","Which word means واحة؟","اختار كلمة واحة.","oasis",["oasis", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b7","river","river",["environment", "river", "buildings"]),
  {...choice("g4u7b8","Which one is the village?","اختار قرية.","village",["village", "environment", "buildings"]),type:'word-use'},
  {...choice("g4u7b9","Which word means آبار؟","اختار كلمة آبار.","wells",["wells", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b10","farmed","farmed",["environment", "farmed", "buildings"]),
  {...choice("g4u7b11","Which word means ربّوا؟","اختار كلمة ربّوا.","raised",["raised", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b12","realized","realized",["environment", "realized", "buildings"]),
  {...choice("g4u7b13","Which one is the advantages?","اختار مزايا.","advantages",["advantages", "environment", "buildings"]),type:'word-use'},
  {...choice("g4u7b14","Which word means تحديات؟","اختار كلمة تحديات.","challenges",["challenges", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b15","adapted","adapted",["environment", "adapted", "buildings"]),
  {...choice("g4u7b16","Which word means ببساطة؟","اختار كلمة ببساطة.","simply",["simply", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b17","fisherman","fisherman",["environment", "fisherman", "buildings"]),
  {...choice("g4u7b18","Which one is the sail?","اختار يبحر.","sail",["sail", "environment", "buildings"]),type:'word-use'},
  {...choice("g4u7b19","Which word means مركب؟","اختار كلمة مركب.","boat",["boat", "environment", "buildings"]),type:'word-use'},
  listen("g4u7b20","riverbank","riverbank",["environment", "riverbank", "buildings"]),
  {...choice("g4u7b21","Which word means نخل؟","اختار كلمة نخل.","palm trees",["palm trees", "environment", "buildings"]),type:'word-use'},
  order("g4u7b22","Put the words in order.","قريتي جنب النهر.",["village", "is", "next", "to", "the", "river", "My"],"My village is next to the river."),
  order("g4u7b23","Put the words in order.","إحنا زرعنا الأرض وربّينا حيوانات.",["the", "land", "and", "raised", "animals", "We", "farmed"],"We farmed the land and raised animals."),
  order("g4u7b24","Put the words in order.","الناس اتأقلموا مع الصحرا.",["the", "desert", "People", "adapted", "to"],"People adapted to the desert."),
  order("g4u7b25","Put the words in order.","الصياد بيبحر بمركبه في النهر.",["boat", "on", "the", "river", "The", "fisherman", "sails", "his"],"The fisherman sails his boat on the river.")
 ]},
{
 id:"g4u8l1",hidden:true,name:"الوحدة ٨: عالمنا ومسؤوليتنا",en:"Our World, Our Responsibility",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن حماية الكوكب ويقول يعمل إيه عشان يحافظ عليه.",
 vocab:[["reuse, reduce, recycle", "يعيد استخدام, يقلّل, يعيد تدوير"], ["planet, go green, pollution", "كوكب, يبقى صديق للبيئة, تلوث"], ["tote bag, litter, bin", "شنطة قماش, زبالة, سلة زبالة"], ["surroundings, resources, run out", "المحيط, موارد, يخلص"], ["warm, wisely", "دافي, بحكمة"]],
 tasks:[
  {...choice("g4u8o1","You have old bottles, paper and cans at home. What is the best thing to do with them?","عندك ببرونة وقزاز وعلب قديمة في البيت. أحسن حاجة تعملها بيهم إيه؟","Recycle them.",["Recycle them.", "Throw them in the street.", "Leave them on the table."]),type:'word-use',opener:true},
  {...choice("g4u8b1","Which word means يعيد استخدام؟","اختار كلمة يعيد استخدام.","reuse",["reuse", "reduce", "recycle"]),type:'word-use'},
  listen("g4u8b2","reduce","reduce",["reuse", "reduce", "recycle"]),
  {...choice("g4u8b3","Which one is the recycle?","اختار يعيد تدوير.","recycle",["recycle", "reuse", "reduce"]),type:'word-use'},
  {...choice("g4u8b4","Which word means كوكب؟","اختار كلمة كوكب.","planet",["planet", "reuse", "reduce"]),type:'word-use'},
  listen("g4u8b5","go green","go green",["reuse", "go green", "reduce"]),
  {...choice("g4u8b6","Which word means تلوث؟","اختار كلمة تلوث.","pollution",["pollution", "reuse", "reduce"]),type:'word-use'},
  listen("g4u8b7","tote bag","tote bag",["reuse", "tote bag", "reduce"]),
  {...choice("g4u8b8","Which one is the litter?","اختار زبالة.","litter",["litter", "reuse", "reduce"]),type:'word-use'},
  {...choice("g4u8b9","Which word means سلة زبالة؟","اختار كلمة سلة زبالة.","bin",["bin", "reuse", "reduce"]),type:'word-use'},
  listen("g4u8b10","surroundings","surroundings",["reuse", "surroundings", "reduce"]),
  {...choice("g4u8b11","Which word means موارد؟","اختار كلمة موارد.","resources",["resources", "reuse", "reduce"]),type:'word-use'},
  listen("g4u8b12","run out","run out",["reuse", "run out", "reduce"]),
  {...choice("g4u8b13","Which one is the warm?","اختار دافي.","warm",["warm", "reuse", "reduce"]),type:'word-use'},
  {...choice("g4u8b14","Which word means بحكمة؟","اختار كلمة بحكمة.","wisely",["wisely", "reuse", "reduce"]),type:'word-use'},
  order("g4u8b15","Put the words in order.","إحنا بنعيد استخدام الببرونة القديمة.",["reuse", "old", "bottles", "We"],"We reuse old bottles."),
  order("g4u8b16","Put the words in order.","إحنا بنقلّل المية اللي بنستخدمها.",["the", "water", "we", "use", "We", "reduce"],"We reduce the water we use."),
  order("g4u8b17","Put the words in order.","إعادة التدوير بتساعد كوكبنا.",["planet", "Recycling", "helps", "our"],"Recycling helps our planet."),
  order("g4u8b18","Put the words in order.","مترميش زبالة في الشارع.",["the", "street", "Don't", "throw", "litter", "in"],"Don't throw litter in the street.")
 ]},
{
 id:"g4u9l1",hidden:true,name:"الوحدة ٩: إيه اللي في الشنطة؟",en:"What's in the Package?",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن الكميات والتغليف والأكل.",
 vocab:[["a carton of, a bar of, a packet of", "كرتونة من, قطعة (شوكولاتة), كيس من"], ["a bottle of, a slice of, a piece of", "إزازة من, شريحة من, حِتّة من"], ["food packaging, neighborhood, vegetables", "تغليف الأكل, حيّ, خضار"], ["elderly lady, climb the steps, delivering", "ست كبيرة في السن, يطلع السلالم, بيوصّل"], ["promised, picnic, healthy", "وعد, فسحة, صحي"], ["share, dessert, leftovers", "يشارك, حلو, بواقي الأكل"], ["crunchy", "مقرمش"]],
 tasks:[
  {...choice("g4u9o1","You are carrying a heavy bag of food to your grandmother's house. What are you doing?","إنت شايل شنطة أكل تقيلة وتروح بيها لبيت ستك. إنت بتعمل إيه؟","Delivering food.",["Delivering food.", "Climbing the steps.", "Eating dessert."]),type:'word-use',opener:true},
  {...choice("g4u9b1","Which word means كرتونة من؟","اختار كلمة كرتونة من.","a carton of",["a carton of", "a bar of", "a packet of"]),type:'word-use'},
  listen("g4u9b2","a bar of","a bar of",["a carton of", "a bar of", "a packet of"]),
  {...choice("g4u9b3","Which one is the a packet of?","اختار كيس من.","a packet of",["a packet of", "a carton of", "a bar of"]),type:'word-use'},
  {...choice("g4u9b4","Which word means إزازة من؟","اختار كلمة إزازة من.","a bottle of",["a bottle of", "a carton of", "a bar of"]),type:'word-use'},
  listen("g4u9b5","a slice of","a slice of",["a carton of", "a slice of", "a bar of"]),
  {...choice("g4u9b6","Which word means حِتّة من؟","اختار كلمة حِتّة من.","a piece of",["a piece of", "a carton of", "a bar of"]),type:'word-use'},
  listen("g4u9b7","food packaging","food packaging",["a carton of", "food packaging", "a bar of"]),
  {...choice("g4u9b8","Which one is the neighborhood?","اختار حيّ.","neighborhood",["neighborhood", "a carton of", "a bar of"]),type:'word-use'},
  {...choice("g4u9b9","Which word means خضار؟","اختار كلمة خضار.","vegetables",["vegetables", "a carton of", "a bar of"]),type:'word-use'},
  listen("g4u9b10","elderly lady","elderly lady",["a carton of", "elderly lady", "a bar of"]),
  {...choice("g4u9b11","Which word means يطلع السلالم؟","اختار كلمة يطلع السلالم.","climb the steps",["climb the steps", "a carton of", "a bar of"]),type:'word-use'},
  listen("g4u9b12","delivering","delivering",["a carton of", "delivering", "a bar of"]),
  {...choice("g4u9b13","Which one is the promised?","اختار وعد.","promised",["promised", "a carton of", "a bar of"]),type:'word-use'},
  {...choice("g4u9b14","Which word means فسحة؟","اختار كلمة فسحة.","picnic",["picnic", "a carton of", "a bar of"]),type:'word-use'},
  listen("g4u9b15","healthy","healthy",["a carton of", "healthy", "a bar of"]),
  {...choice("g4u9b16","Which word means يشارك؟","اختار كلمة يشارك.","share",["share", "a carton of", "a bar of"]),type:'word-use'},
  listen("g4u9b17","dessert","dessert",["a carton of", "dessert", "a bar of"]),
  {...choice("g4u9b18","Which one is the leftovers?","اختار بواقي الأكل.","leftovers",["leftovers", "a carton of", "a bar of"]),type:'word-use'},
  {...choice("g4u9b19","Which word means مقرمش؟","اختار كلمة مقرمش.","crunchy",["crunchy", "a carton of", "a bar of"]),type:'word-use'},
  order("g4u9b20","Put the words in order.","أنا اشتريت كرتونة لبن.",["bought", "a", "carton", "of", "milk", "I"],"I bought a carton of milk."),
  order("g4u9b21","Put the words in order.","هي أكلت شريحة تورتة.",["a", "slice", "of", "cake", "She", "ate"],"She ate a slice of cake."),
  order("g4u9b22","Put the words in order.","إحنا عملنا فسحة في الحديقة.",["picnic", "in", "the", "park", "We", "had", "a"],"We had a picnic in the park."),
  order("g4u9b23","Put the words in order.","مترميش بواقي الأكل.",["waste", "the", "leftovers", "Don't"],"Don't waste the leftovers.")
 ]},
{
 id:"g4u10l1",hidden:true,name:"الوحدة ١٠: خلّينا نحتفل",en:"Let's Celebrate",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي عن الاحتفال ويوصف الناس والأشياء.",
 vocab:[["exchange gifts, perform music, play a game", "يتبادلوا هدايا, يعزفوا موسيقى, يلعبوا لعبة"], ["eat special food, socialize with friends, wear special clothes", "ياكلوا أكل مميز, يتجمعوا مع أصحابهم, يلبسوا هدوم مميزة"], ["clap, take photos, fireworks", "يسقّف, ياخدوا صور, ألعاب نارية"], ["decorated, hung shiny ribbons, cheerful", "متزيّن, علّقوا شرايط لامعة, مبسوط"], ["candies, wrapped the giveaways, guests", "حلويات, غلّفوا الهدايا, ضيوف"]],
 tasks:[
  {...choice("g4u10o1","It is a special night and the sky is full of bright colours. What are they?","الليلة مميزة والسماء مليانة ألوان لامعة. إيه دي؟","Fireworks.",["Fireworks.", "Guests.", "Candies."]),type:'word-use',opener:true},
  {...choice("g4u10b1","Which word means يتبادلوا هدايا؟","اختار كلمة يتبادلوا هدايا.","exchange gifts",["exchange gifts", "perform music", "play a game"]),type:'word-use'},
  listen("g4u10b2","perform music","perform music",["exchange gifts", "perform music", "play a game"]),
  {...choice("g4u10b3","Which one is the play a game?","اختار يلعبوا لعبة.","play a game",["play a game", "exchange gifts", "perform music"]),type:'word-use'},
  {...choice("g4u10b4","Which word means ياكلوا أكل مميز؟","اختار كلمة ياكلوا أكل مميز.","eat special food",["eat special food", "exchange gifts", "perform music"]),type:'word-use'},
  listen("g4u10b5","socialize with friends","socialize with friends",["exchange gifts", "socialize with friends", "perform music"]),
  {...choice("g4u10b6","Which word means يلبسوا هدوم مميزة؟","اختار كلمة يلبسوا هدوم مميزة.","wear special clothes",["wear special clothes", "exchange gifts", "perform music"]),type:'word-use'},
  listen("g4u10b7","clap","clap",["exchange gifts", "clap", "perform music"]),
  {...choice("g4u10b8","Which one is the take photos?","اختار ياخدوا صور.","take photos",["take photos", "exchange gifts", "perform music"]),type:'word-use'},
  {...choice("g4u10b9","Which word means ألعاب نارية؟","اختار كلمة ألعاب نارية.","fireworks",["fireworks", "exchange gifts", "perform music"]),type:'word-use'},
  listen("g4u10b10","decorated","decorated",["exchange gifts", "decorated", "perform music"]),
  {...choice("g4u10b11","Which word means علّقوا شرايط لامعة؟","اختار كلمة علّقوا شرايط لامعة.","hung shiny ribbons",["hung shiny ribbons", "exchange gifts", "perform music"]),type:'word-use'},
  listen("g4u10b12","cheerful","cheerful",["exchange gifts", "cheerful", "perform music"]),
  {...choice("g4u10b13","Which one is the candies?","اختار حلويات.","candies",["candies", "exchange gifts", "perform music"]),type:'word-use'},
  {...choice("g4u10b14","Which word means غلّفوا الهدايا؟","اختار كلمة غلّفوا الهدايا.","wrapped the giveaways",["wrapped the giveaways", "exchange gifts", "perform music"]),type:'word-use'},
  listen("g4u10b15","guests","guests",["exchange gifts", "guests", "perform music"]),
  order("g4u10b16","Put the words in order.","إحنا بنتبادل هدايا مع أصحابنا.",["exchange", "gifts", "with", "our", "friends", "We"],"We exchange gifts with our friends."),
  order("g4u10b17","Put the words in order.","البيت متزيّن.",["is", "decorated", "The", "house"],"The house is decorated."),
  order("g4u10b18","Put the words in order.","الضيوف مبسوطين.",["cheerful", "The", "guests", "are"],"The guests are cheerful."),
  order("g4u10b19","Put the words in order.","إحنا بناخد صور وبنشوف الألعاب النارية.",["watch", "the", "fireworks", "We", "take", "photos", "and"],"We take photos and watch the fireworks.")
 ]},
{
 id:"g4u11l1",hidden:true,name:"الوحدة ١١: عجائب مصر",en:"Exploring Wonders in Egypt",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي عن رحلة في مصر وينصح غيره يعمل إيه.",
 vocab:[["water springs, tents, Bedouins", "عيون مية, خيام, بدو"], ["traditional life, spiritual site, scuba diving", "حياة تقليدية, مكان روحاني, غطس"], ["snorkeling, starfish, hiking", "سنوركل, نجمة بحر, مشي طويل"], ["horseback riding, corals, ferry", "ركوب خيل, شعاب مرجانية, معدية"], ["seagulls, Corniche, Suez Canal", "نوارس, الكورنيش, قناة السويس"], ["breeze, memorable", "نسيم, مش هيتنسي"]],
 tasks:[
  {...choice("g4u11o1","You are in the Red Sea and you want to see the corals and the fish under the water. What do you do?","إنت في البحر الأحمر وعايز تشوف الشعاب المرجانية والسمك تحت المية. تعمل إيه؟","Go scuba diving.",["Go scuba diving.", "Ride a horse.", "Climb a tent."]),type:'word-use',opener:true},
  {...choice("g4u11b1","Which word means عيون مية؟","اختار كلمة عيون مية.","water springs",["water springs", "tents", "Bedouins"]),type:'word-use'},
  listen("g4u11b2","tents","tents",["water springs", "tents", "Bedouins"]),
  {...choice("g4u11b3","Which one is the Bedouins?","اختار بدو.","Bedouins",["Bedouins", "water springs", "tents"]),type:'word-use'},
  {...choice("g4u11b4","Which word means حياة تقليدية؟","اختار كلمة حياة تقليدية.","traditional life",["traditional life", "water springs", "tents"]),type:'word-use'},
  listen("g4u11b5","spiritual site","spiritual site",["water springs", "spiritual site", "tents"]),
  {...choice("g4u11b6","Which word means غطس؟","اختار كلمة غطس.","scuba diving",["scuba diving", "water springs", "tents"]),type:'word-use'},
  listen("g4u11b7","snorkeling","snorkeling",["water springs", "snorkeling", "tents"]),
  {...choice("g4u11b8","Which one is the starfish?","اختار نجمة بحر.","starfish",["starfish", "water springs", "tents"]),type:'word-use'},
  {...choice("g4u11b9","Which word means مشي طويل؟","اختار كلمة مشي طويل.","hiking",["hiking", "water springs", "tents"]),type:'word-use'},
  listen("g4u11b10","horseback riding","horseback riding",["water springs", "horseback riding", "tents"]),
  {...choice("g4u11b11","Which word means شعاب مرجانية؟","اختار كلمة شعاب مرجانية.","corals",["corals", "water springs", "tents"]),type:'word-use'},
  listen("g4u11b12","ferry","ferry",["water springs", "ferry", "tents"]),
  {...choice("g4u11b13","Which one is the seagulls?","اختار نوارس.","seagulls",["seagulls", "water springs", "tents"]),type:'word-use'},
  {...choice("g4u11b14","Which word means الكورنيش؟","اختار كلمة الكورنيش.","Corniche",["Corniche", "water springs", "tents"]),type:'word-use'},
  listen("g4u11b15","Suez Canal","Suez Canal",["water springs", "Suez Canal", "tents"]),
  {...choice("g4u11b16","Which word means نسيم؟","اختار كلمة نسيم.","breeze",["breeze", "water springs", "tents"]),type:'word-use'},
  listen("g4u11b17","memorable","memorable",["water springs", "memorable", "tents"]),
  order("g4u11b18","Put the words in order.","لازم تزور الكورنيش بالليل.",["should", "visit", "the", "Corniche", "in", "the", "evening", "You"],"You should visit the Corniche in the evening."),
  order("g4u11b19","Put the words in order.","مينفعش ترمي زبالة في البحر.",["throw", "rubbish", "in", "the", "sea", "You", "shouldn't"],"You shouldn't throw rubbish in the sea."),
  order("g4u11b20","Put the words in order.","إحنا شوفنا نجوم البحر والشعاب المرجانية.",["and", "corals", "We", "saw", "starfish"],"We saw starfish and corals."),
  order("g4u11b21","Put the words in order.","النسيم في المعدية كان مش هيتنسي.",["ferry", "was", "memorable", "The", "breeze", "on", "the"],"The breeze on the ferry was memorable.")
 ]},
{
 id:"g5u1l1",hidden:true,name:"الوحدة ١: الأكل والطبيعة والثقافة",en:"Food, Nature, and Culture",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن حيوانات النيل والأكل المصري، ويقول بيعمل إيه دايمًا.",
 vocab:[["crocodile, hunt, water weeds", "تمساح, يصطاد, حشائش المية"], ["insects, trunk, crown", "حشرات, خرطوم, تاج"], ["care for, selfish, shade", "يهتم بـ, أناني, ظل"], ["branch, recipe, flyer", "فرع, وصفة, منشور"]],
 tasks:[
  {...choice("g5u1o1","A big animal with a long body and strong teeth lives in the Nile. What is it?","حيوان كبير جسمه طويل وسنانه قوية، عايش في النيل. إيه هو؟","A crocodile.",["A crocodile.", "An insect.", "A branch."]),type:'word-use',opener:true},
  {...choice("g5u1b1","Which word means تمساح؟","اختار كلمة تمساح.","crocodile",["crocodile", "hunt", "water weeds"]),type:'word-use'},
  listen("g5u1b2","hunt","hunt",["crocodile", "hunt", "water weeds"]),
  {...choice("g5u1b3","Which one is the water weeds?","اختار حشائش المية.","water weeds",["water weeds", "crocodile", "hunt"]),type:'word-use'},
  {...choice("g5u1b4","Which word means حشرات؟","اختار كلمة حشرات.","insects",["insects", "crocodile", "hunt"]),type:'word-use'},
  listen("g5u1b5","trunk","trunk",["crocodile", "trunk", "hunt"]),
  {...choice("g5u1b6","Which word means تاج؟","اختار كلمة تاج.","crown",["crown", "crocodile", "hunt"]),type:'word-use'},
  listen("g5u1b7","care for","care for",["crocodile", "care for", "hunt"]),
  {...choice("g5u1b8","Which one is the selfish?","اختار أناني.","selfish",["selfish", "crocodile", "hunt"]),type:'word-use'},
  {...choice("g5u1b9","Which word means ظل؟","اختار كلمة ظل.","shade",["shade", "crocodile", "hunt"]),type:'word-use'},
  listen("g5u1b10","branch","branch",["crocodile", "branch", "hunt"]),
  {...choice("g5u1b11","Which word means وصفة؟","اختار كلمة وصفة.","recipe",["recipe", "crocodile", "hunt"]),type:'word-use'},
  listen("g5u1b12","flyer","flyer",["crocodile", "flyer", "hunt"]),
  order("g5u1b13","Put the words in order.","التمساح بيصطاد في النهر.",["crocodile", "hunts", "in", "the", "river", "The"],"The crocodile hunts in the river."),
  order("g5u1b14","Put the words in order.","الحشرات عايشة على حشائش المية.",["on", "the", "water", "weeds", "Insects", "live"],"Insects live on the water weeds."),
  order("g5u1b15","Put the words in order.","إحنا دايمًا بنهتم بالحيوانات.",["for", "the", "animals", "We", "always", "care"],"We always care for the animals."),
  order("g5u1b16","Put the words in order.","الشجرة بتدينا ظل.",["shade", "The", "tree", "gives", "us"],"The tree gives us shade.")
 ]},
{
 id:"g5u2l1",hidden:true,name:"الوحدة ٢: جسمي الصحي",en:"My Healthy Body",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن أجهزة جسمه وعن عادات صحية، ويستخدم a و an و some و any.",
 vocab:[["fit, mental health, stressed", "لائق, الصحة النفسية, متوتر"], ["lungs, muscles, organ", "الرئتين, العضلات, عضو"], ["blood vessels, fist, oxygen", "الأوعية الدموية, قبضة اليد, أكسجين"], ["nutrients, a healthy habit, rest", "عناصر غذائية, عادة صحية, يرتاح"]],
 tasks:[
  {...choice("g5u2o1","It is in your chest. It pumps blood all around your body. What is it?","موجود في صدرك، وبيدفع الدم لكل جسمك. إيه هو؟","The heart.",["The heart.", "The lungs.", "A fist."]),type:'word-use',opener:true},
  {...choice("g5u2b1","Which word means لائق؟","اختار كلمة لائق.","fit",["fit", "mental health", "stressed"]),type:'word-use'},
  listen("g5u2b2","mental health","mental health",["fit", "mental health", "stressed"]),
  {...choice("g5u2b3","Which one is the stressed?","اختار متوتر.","stressed",["stressed", "fit", "mental health"]),type:'word-use'},
  {...choice("g5u2b4","Which word means الرئتين؟","اختار كلمة الرئتين.","lungs",["lungs", "fit", "mental health"]),type:'word-use'},
  listen("g5u2b5","muscles","muscles",["fit", "muscles", "mental health"]),
  {...choice("g5u2b6","Which word means عضو؟","اختار كلمة عضو.","organ",["organ", "fit", "mental health"]),type:'word-use'},
  listen("g5u2b7","blood vessels","blood vessels",["fit", "blood vessels", "mental health"]),
  {...choice("g5u2b8","Which one is the fist?","اختار قبضة اليد.","fist",["fist", "fit", "mental health"]),type:'word-use'},
  {...choice("g5u2b9","Which word means أكسجين؟","اختار كلمة أكسجين.","oxygen",["oxygen", "fit", "mental health"]),type:'word-use'},
  listen("g5u2b10","nutrients","nutrients",["fit", "nutrients", "mental health"]),
  {...choice("g5u2b11","Which word means عادة صحية؟","اختار كلمة عادة صحية.","a healthy habit",["a healthy habit", "fit", "mental health"]),type:'word-use'},
  listen("g5u2b12","rest","rest",["fit", "rest", "mental health"]),
  order("g5u2b13","Put the words in order.","قلبي عضو في صدري.",["heart", "is", "an", "organ", "in", "my", "chest", "My"],"My heart is an organ in my chest."),
  order("g5u2b14","Put the words in order.","الرئتين بتاخد أكسجين.",["take", "in", "oxygen", "The", "lungs"],"The lungs take in oxygen."),
  order("g5u2b15","Put the words in order.","عندي شوية عادات صحية.",["healthy", "habits", "I", "have", "some"],"I have some healthy habits."),
  order("g5u2b16","Put the words in order.","عندك أي عناصر غذائية في غداك؟",["nutrients", "in", "your", "lunch", "Do", "you", "have", "any"],"Do you have any nutrients in your lunch?"),
  order("g5u2b17","Put the words in order.","أنا مش متوتر بعد ما أرتاح.",["I", "rest", "I", "am", "not", "stressed", "after"],"I am not stressed after I rest.")
 ]},
{
 id:"g5u3l1",hidden:true,name:"الوحدة ٣: لما الطبيعة بتتغير",en:"When Nature Changes",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يحكي عن الطقس الجامد اللي حصل، ويقول إيه اللي عمله عشان يبقى في أمان.",
 vocab:[["storm, flood, drought", "عاصفة, فيضان, جفاف"], ["wildfire, heatwave, safely", "حريق في الغابة, موجة حر, بأمان"], ["peaceful, leaped, pond", "هادي, نطّ, بركة"], ["well, flies", "بئر, بيطير"]],
 tasks:[
  {...choice("g5u3o1","The sky went dark and the wind was very strong. What came?","الدنيا غمقت والريح كانت قوية جدًا. إيه اللي جه؟","A storm.",["A storm.", "A drought.", "A pond."]),type:'word-use',opener:true},
  {...choice("g5u3b1","Which word means عاصفة؟","اختار كلمة عاصفة.","storm",["storm", "flood", "drought"]),type:'word-use'},
  listen("g5u3b2","flood","flood",["storm", "flood", "drought"]),
  {...choice("g5u3b3","Which one is the drought?","اختار جفاف.","drought",["drought", "storm", "flood"]),type:'word-use'},
  {...choice("g5u3b4","Which word means حريق في الغابة؟","اختار كلمة حريق في الغابة.","wildfire",["wildfire", "storm", "flood"]),type:'word-use'},
  listen("g5u3b5","heatwave","heatwave",["storm", "heatwave", "flood"]),
  {...choice("g5u3b6","Which word means بأمان؟","اختار كلمة بأمان.","safely",["safely", "storm", "flood"]),type:'word-use'},
  listen("g5u3b7","peaceful","peaceful",["storm", "peaceful", "flood"]),
  {...choice("g5u3b8","Which one is the leaped?","اختار نطّ.","leaped",["leaped", "storm", "flood"]),type:'word-use'},
  {...choice("g5u3b9","Which word means بركة؟","اختار كلمة بركة.","pond",["pond", "storm", "flood"]),type:'word-use'},
  listen("g5u3b10","well","well",["storm", "well", "flood"]),
  {...choice("g5u3b11","Which word means بيطير؟","اختار كلمة بيطير.","flies",["flies", "storm", "flood"]),type:'word-use'},
  order("g5u3b12","Put the words in order.","العاصفة جت بالليل.",["storm", "came", "at", "night", "The"],"The storm came at night."),
  order("g5u3b13","Put the words in order.","كان في فيضان في القرية.",["a", "flood", "in", "the", "village", "There", "was"],"There was a flood in the village."),
  order("g5u3b14","Put the words in order.","الجفاف كمل وقت طويل؟",["last", "a", "long", "time", "Did", "the", "drought"],"Did the drought last a long time?"),
  order("g5u3b15","Put the words in order.","إحنا مخرجناش في موجة الحر.",["out", "in", "the", "heatwave", "We", "did", "not", "go"],"We did not go out in the heatwave."),
  order("g5u3b16","Put the words in order.","الضفدع نط في البركة وإحنا اتفرجنا بأمان.",["pond", "and", "we", "watched", "safely", "The", "frog", "leaped", "into", "the"],"The frog leaped into the pond and we watched safely."),
  order("g5u3b17","Put the words in order.","ليه الغابة كانت هادية بعد المطر؟",["the", "rain", "Why", "was", "the", "forest", "peaceful", "after"],"Why was the forest peaceful after the rain?")
 ]},
{
 id:"g5u4l1",hidden:true,name:"الوحدة ٤: مجتمعي",en:"My Community",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يوصف الأماكن اللي في مجتمعه، ويقول إيه اللي بيحصل فيها في الشهر والسنة والساعة.",
 vocab:[["club, theme park, field", "نادي, مدينة ملاهي, ملعب"], ["cottage, community center, barn", "بيت ريفي صغير, مركز شباب الحي, مخزن الحصاد"], ["main square, neighbourhood", "الميدان الرئيسي, الحي"]],
 tasks:[
  {...choice("g5u4o1","People meet here to play sports and read books together. Where is it?","الناس بتتقابل هنا عشان تلعب رياضة وتقرا كتب مع بعض. فين؟","A community center.",["A community center.", "A barn.", "A cottage."]),type:'word-use',opener:true},
  {...choice("g5u4b1","Which word means نادي؟","اختار كلمة نادي.","club",["club", "theme park", "field"]),type:'word-use'},
  listen("g5u4b2","theme park","theme park",["club", "theme park", "field"]),
  {...choice("g5u4b3","Which one is the field?","اختار ملعب.","field",["field", "club", "theme park"]),type:'word-use'},
  {...choice("g5u4b4","Which word means بيت ريفي صغير؟","اختار كلمة بيت ريفي صغير.","cottage",["cottage", "club", "theme park"]),type:'word-use'},
  listen("g5u4b5","community center","community center",["club", "community center", "theme park"]),
  {...choice("g5u4b6","Which word means مخزن الحصاد؟","اختار كلمة مخزن الحصاد.","barn",["barn", "club", "theme park"]),type:'word-use'},
  listen("g5u4b7","main square","main square",["club", "main square", "theme park"]),
  {...choice("g5u4b8","Which one is the neighbourhood?","اختار الحي.","neighbourhood",["neighbourhood", "club", "theme park"]),type:'word-use'},
  order("g5u4b9","Put the words in order.","النادي بيفتح الساعة ستة.",["club", "opens", "at", "six", "o'clock", "The"],"The club opens at six o'clock."),
  order("g5u4b10","Put the words in order.","إحنا بنزور مدينة الملاهي في يوليو.",["the", "theme", "park", "in", "July", "We", "visit"],"We visit the theme park in July."),
  order("g5u4b11","Put the words in order.","الولاد بيلعبوا في الملعب يوم الجمعة.",["on", "the", "field", "on", "Friday", "The", "boys", "play"],"The boys play on the field on Friday."),
  order("g5u4b12","Put the words in order.","في مخزن حصاد في آخر الطريق.",["at", "the", "end", "of", "the", "path", "There", "is", "a", "barn"],"There is a barn at the end of the path."),
  order("g5u4b13","Put the words in order.","حيّنا أهدى من الميدان الرئيسي.",["the", "main", "square", "Our", "neighbourhood", "is", "quieter", "than"],"Our neighbourhood is quieter than the main square."),
  order("g5u4b14","Put the words in order.","في مركز شباب في بلدك؟",["your", "town", "Is", "there", "a", "community", "center", "in"],"Is there a community center in your town?")
 ]},
{
 id:"g5u5l1",hidden:true,name:"الوحدة ٥: عالمنا وموارده",en:"Our World, Our Resources",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يتكلم عن الموارد اللي بنستخدمها، ويقارن بين حاجتين.",
 vocab:[["cotton, electricity, fertile", "قطن, كهربا, خصيب"], ["cargo, digger, give up", "حمولة, حفار, يستسلم"], ["cheerfully, path, thick", "بمرح, طريق ترابي, سميك"], ["load", "يحمّل"]],
 tasks:[
  {...choice("g5u5o1","We use it to light our homes and to run machines. What is it?","بنستخدمه عشان نوّري بيوتنا ونشغّل الماكينات. إيه هو؟","Electricity.",["Electricity.", "Cotton.", "A path."]),type:'word-use',opener:true},
  {...choice("g5u5b1","Which word means قطن؟","اختار كلمة قطن.","cotton",["cotton", "electricity", "fertile"]),type:'word-use'},
  listen("g5u5b2","electricity","electricity",["cotton", "electricity", "fertile"]),
  {...choice("g5u5b3","Which one is the fertile?","اختار خصيب.","fertile",["fertile", "cotton", "electricity"]),type:'word-use'},
  {...choice("g5u5b4","Which word means حمولة؟","اختار كلمة حمولة.","cargo",["cargo", "cotton", "electricity"]),type:'word-use'},
  listen("g5u5b5","digger","digger",["cotton", "digger", "electricity"]),
  {...choice("g5u5b6","Which word means يستسلم؟","اختار كلمة يستسلم.","give up",["give up", "cotton", "electricity"]),type:'word-use'},
  listen("g5u5b7","cheerfully","cheerfully",["cotton", "cheerfully", "electricity"]),
  {...choice("g5u5b8","Which one is the path?","اختار طريق ترابي.","path",["path", "cotton", "electricity"]),type:'word-use'},
  {...choice("g5u5b9","Which word means سميك؟","اختار كلمة سميك.","thick",["thick", "cotton", "electricity"]),type:'word-use'},
  listen("g5u5b10","load","load",["cotton", "load", "electricity"]),
  order("g5u5b11","Put the words in order.","الأرض الخصبة أحسن من الأرض الناشفة.",["fertile", "land", "is", "better", "than", "the", "dry", "field", "The"],"The fertile land is better than the dry field."),
  order("g5u5b12","Put the words in order.","الحفار أتقل من التراكتر.",["is", "heavier", "than", "the", "tractor", "The", "digger"],"The digger is heavier than the tractor."),
  order("g5u5b13","Put the words in order.","هما بيحمّلوا الحمولة بمرح.",["cargo", "cheerfully", "They", "load", "the"],"They load the cargo cheerfully."),
  order("g5u5b14","Put the words in order.","متستسلمش لما الطريق يبقى مليان طين.",["when", "the", "path", "is", "thick", "with", "mud", "Do", "not", "give", "up"],"Do not give up when the path is thick with mud."),
  order("g5u5b15","Put the words in order.","القطن أخف من حمولة.",["load", "of", "cargo", "Cotton", "is", "lighter", "than", "a"],"Cotton is lighter than a load of cargo."),
  order("g5u5b16","Put the words in order.","الكهربا أرخص من المية هنا؟",["electricity", "cheaper", "than", "water", "here", "Is"],"Is electricity cheaper than water here?")
 ]},
{
 id:"g5u6l1",hidden:true,name:"الوحدة ٦: الأرض اللي بتتكلم",en:"The Talking Earth",icon:'⌂',color:'#e7a876',x:50,y:50,
 goal:"يسمع حكاية عن الطبيعة ويحكيها تاني بكلماته، ويوصف الأرض والهوا.",
 vocab:[["hill, valley, stream", "تل, وادي, جدول مية"], ["breeze, whisper, stone", "نسيم, يهمس, حجر"], ["root, quietly, answer back", "جذر, بهدوء, يرد"], ["listen", "يسمع"]],
 tasks:[
  {...choice("g5u6o1","It is high ground, and people climb it to see far away. What is it?","أرض عالية، والناس بتطلعها عشان تشوف بعيد. إيه هي؟","A hill.",["A hill.", "A stream.", "A stone."]),type:'word-use',opener:true},
  {...choice("g5u6b1","Which word means تل؟","اختار كلمة تل.","hill",["hill", "valley", "stream"]),type:'word-use'},
  listen("g5u6b2","valley","valley",["hill", "valley", "stream"]),
  {...choice("g5u6b3","Which one is the stream?","اختار جدول مية.","stream",["stream", "hill", "valley"]),type:'word-use'},
  {...choice("g5u6b4","Which word means نسيم؟","اختار كلمة نسيم.","breeze",["breeze", "hill", "valley"]),type:'word-use'},
  listen("g5u6b5","whisper","whisper",["hill", "whisper", "valley"]),
  {...choice("g5u6b6","Which word means حجر؟","اختار كلمة حجر.","stone",["stone", "hill", "valley"]),type:'word-use'},
  listen("g5u6b7","root","root",["hill", "root", "valley"]),
  {...choice("g5u6b8","Which one is the quietly?","اختار بهدوء.","quietly",["quietly", "hill", "valley"]),type:'word-use'},
  {...choice("g5u6b9","Which word means يرد؟","اختار كلمة يرد.","answer back",["answer back", "hill", "valley"]),type:'word-use'},
  listen("g5u6b10","listen","listen",["hill", "listen", "valley"]),
  order("g5u6b11","Put the words in order.","التل بيهمس للوادي.",["hill", "whispers", "to", "the", "valley", "The"],"The hill whispers to the valley."),
  order("g5u6b12","Put the words in order.","نسيم بارد جه من الجدول.",["breeze", "came", "from", "the", "stream", "A", "cool"],"A cool breeze came from the stream."),
  order("g5u6b13","Put the words in order.","الجذور بتمسك الحجارة بهدوء.",["the", "stones", "quietly", "The", "roots", "hold"],"The roots hold the stones quietly."),
  order("g5u6b14","Put the words in order.","الأرض ردّت؟",["back", "Did", "the", "earth", "answer"],"Did the earth answer back?"),
  order("g5u6b15","Put the words in order.","أنا بسمع النسيم كل صباح.",["every", "morning", "I", "listen", "to", "the", "breeze"],"I listen to the breeze every morning."),
  order("g5u6b16","Put the words in order.","ليه الجدول بيجري بهدوء؟",["does", "the", "stream", "run", "quietly", "Why"],"Why does the stream run quietly?")
 ]}
];
lessons.push(...demoLessons);
export const allLessons=lessons;
export const palette={red:'#e74f58',blue:'#3887dc',green:'#35945d',yellow:'#f4ca47',white:'#f7f6ed',black:'#242f45',orange:'#ee913d',pink:'#ed98b7'};
export function isCorrect(task,value){return String(value).trim()===String(task.answer).trim()}
