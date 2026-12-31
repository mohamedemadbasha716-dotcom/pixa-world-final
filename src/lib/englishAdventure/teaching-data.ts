// Single source for English lessons 3-25 per-word teaching. Plain data, no imports.
// Both the iframe renderer and the shared plan import teachingItemsFor(lessonId).
// Stage IDs per item index i: learn:<i>:write, learn:<i>:speech, learn:<i>:use. All three expect item.text.
export type TeachingArt={img?:string;emoji?:string;swatch?:string;text?:string;label?:string;svg?:string};
export type TeachingItem={text:string;ar:string;kind:'word'|'sentence';art?:TeachingArt};
export const teachingLessonIds=["g1u1l1","g6u12l1","g6u11l1","g6u10l1","g6u9l1","g6u8l1","g6u7l1","g6u6l1","g6u5l1","g6u4l1","g6u3l1","g6u2l1","g6u1l1","g4u12l1","g5u12l1","g5u11l1","g5u10l1","g5u9l1","g5u8l1","g5u7l1","g5u6l1","g5u5l1","g5u4l1","g5u3l1","g5u2l1","g5u1l1","g4u11l1","g4u10l1","g4u9l1","g4u8l1","g4u7l1","g4u6l1","g4u5l1","g4u4l1","g4u3l1","g4u2l1","g4u1l1","g3u7l1","g3u8l1","g3u9l1","g3u10l1","g3u11l1","g3u12l1","g3u1l1","g3u2l1","g3u3l1","g3u4l1","g3u5l1","g3u6l1","g1u7l1","g1u8l1","g1u9l1","g1u10l1","g1u11l1","g1u12l1","g1u2l1","g1u3l1","g1u4l1","g1u5l1","g1u6l1","g2u7l1","g2u8l1","g2u9l1","g2u10l1","g2u11l1","g2u12l1","g2u2l1","g2u3l1","g2u4l1","g2u5l1","g2u6l1","g2u1l1","family","colours","body","home-rooms","home-furniture","school-tools","positions","classroom-mission","garden-pets","garden-wildlife","garden-actions","garden-picnic","garden-cafe","town-places","town-transport","town-clothes","town-weather","town-clock","festival-days","festival-routine","festival-feelings","festival-hobbies","festival-birthday"] as const;
const data:Record<string,TeachingItem[]>={
 "g1u1l1": [
  {
   "text": "hello",
   "ar": "أهلًا",
   "kind": "word",
   "art": {
    "img": "illustrated/hello-g1.webp"
   }
  },
  {
   "text": "goodbye",
   "ar": "مع السلامة",
   "kind": "word",
   "art": {
    "img": "illustrated/goodbye-g1.webp"
   }
  },
  {
   "text": "teacher",
   "ar": "معلّم",
   "kind": "word",
   "art": {
    "img": "illustrated/teacher-g1.webp"
   }
  },
  {
   "text": "chair",
   "ar": "كرسي",
   "kind": "word",
   "art": {
    "img": "illustrated/chair.webp"
   }
  },
  {
   "text": "desk",
   "ar": "مكتب",
   "kind": "word",
   "art": {
    "img": "illustrated/desk.webp"
   }
  },
  {
   "text": "eraser",
   "ar": "ممحاة",
   "kind": "word",
   "art": {
    "img": "illustrated/eraser.webp"
   }
  },
  {
   "text": "book",
   "ar": "كتاب",
   "kind": "word",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "ruler",
   "ar": "مسطرة",
   "kind": "word",
   "art": {
    "img": "illustrated/ruler.webp"
   }
  },
  {
   "text": "bag",
   "ar": "شنطة",
   "kind": "word",
   "art": {
    "img": "illustrated/schoolbag.webp"
   }
  },
  {
   "text": "window",
   "ar": "شباك",
   "kind": "word",
   "art": {
    "img": "illustrated/window.webp"
   }
  },
  {
   "text": "door",
   "ar": "باب",
   "kind": "word",
   "art": {
    "img": "illustrated/door.webp"
   }
  },
  {
   "text": "board",
   "ar": "سبورة",
   "kind": "word",
   "art": {
    "img": "illustrated/board.webp"
   }
  },
  {
   "text": "pencil case",
   "ar": "مقلمة",
   "kind": "word",
   "art": {
    "img": "illustrated/pencil-case.webp"
   }
  },
  {
   "text": "Hello, I'm Ali.",
   "ar": "أهلًا، أنا علي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "What's your name?",
   "ar": "إيه اسمك؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "This is a chair.",
   "ar": "ده كرسي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "That is a desk.",
   "ar": "ده مكتب.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u12l1": [
  {
   "text": "library",
   "ar": "مكتبة",
   "kind": "word",
   "art": {
    "img": "illustrated/library.webp"
   }
  },
  {
   "text": "stacks",
   "ar": "أكوام / رفوف متراكمة",
   "kind": "word",
   "art": {
    "img": "illustrated/stacks.webp"
   }
  },
  {
   "text": "dust",
   "ar": "تراب / غبار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "storage",
   "ar": "مخزن",
   "kind": "word",
   "art": {
    "img": "illustrated/storage.webp"
   }
  },
  {
   "text": "rusty",
   "ar": "مصدّي",
   "kind": "word",
   "art": {
    "img": "illustrated/rusty.webp"
   }
  },
  {
   "text": "clinked",
   "ar": "رنّ (صوت معدن بيخبط في معدن)",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "creak",
   "ar": "صرير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cracks",
   "ar": "شقوق",
   "kind": "word",
   "art": {
    "img": "illustrated/cracks.webp"
   }
  },
  {
   "text": "handwritten",
   "ar": "مكتوب بالإيد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "windmill",
   "ar": "طاحونة هوا",
   "kind": "word",
   "art": {
    "img": "illustrated/windmill.webp"
   }
  },
  {
   "text": "pipe",
   "ar": "ماسورة / أنبوب",
   "kind": "word",
   "art": {
    "img": "illustrated/pipe.webp"
   }
  },
  {
   "text": "clogged",
   "ar": "مسدود",
   "kind": "word",
   "art": {
    "img": "illustrated/clogged.webp"
   }
  },
  {
   "text": "plumber",
   "ar": "سبّاك",
   "kind": "word",
   "art": {
    "img": "illustrated/plumber.webp"
   }
  },
  {
   "text": "fountain",
   "ar": "نافورة",
   "kind": "word",
   "art": {
    "img": "illustrated/fountain.webp"
   }
  },
  {
   "text": "treasure",
   "ar": "كنز",
   "kind": "word",
   "art": {
    "img": "illustrated/treasure.webp"
   }
  },
  {
   "text": "volunteers",
   "ar": "متطوعين",
   "kind": "word",
   "art": {
    "img": "illustrated/volunteers.webp"
   }
  },
  {
   "text": "town",
   "ar": "بلدة",
   "kind": "word",
   "art": {
    "img": "illustrated/town.webp"
   }
  },
  {
   "text": "In the heart of a small town known for its colorful markets and friendly people, there stood an old library with locked doors and shuttered windows.",
   "ar": "في قلب بلدة صغيرة مشهورة بأسواقها الملونة وناسها الطيبين، كانت واقفة مكتبة قديمة بأبواب مقفولة وشبابيك مقفولة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Dust gathered on its steps, and most people had forgotten it was even there.",
   "ar": "التراب اتجمع على سلالمها، ومعظم الناس نسوا إنها أصلاً موجودة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "One warm afternoon, Adam, Lara, Ziad, Hana, and Fady were helping their teacher clean the school's storage room.",
   "ar": "في يوم بعد الضهر دافي، آدم ولارا وزياد وهنا وفادي كانوا بيساعدوا مدرسهم ينضفوا مخزن المدرسة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "As Ziad moved an old desk, a rusty object clinked onto the floor.",
   "ar": "ولما زياد حرّك مكتب قديم، حاجة مصدّية رنّت على الأرض.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Look, there's something shiny in the back of the desk.",
   "ar": "بصّوا، فيه حاجة لامعة في ضهر المكتب.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It's a key!\" Lara exclaimed, holding it up.",
   "ar": "دي مفتاح!\" لارا قالت وهي شايلاه لفوق.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It was large and bronze, with a tag that read: Library.",
   "ar": "كان كبير ومعدني بلون البرونز، وعليه لوحة مكتوب عليها: مكتبة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Do you think it could open the old library in the square?\" Hana whispered.",
   "ar": "تفتكروا يفتح المكتبة القديمة اللي في الميدان؟\" هنا همست.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The friends exchanged excited looks.",
   "ar": "الأصحاب بادّلوا نظرات متحمسة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "After school, they hurried to the library's heavy wooden doors.",
   "ar": "بعد المدرسة، جروا على أبواب المكتبة الخشب الثقيلة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Fady slid the key into the lock.",
   "ar": "فادي دخّل المفتاح في القفل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "With a deep creak, the door was open.",
   "ar": "بصرير عميق، الباب اتفتح.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They stepped into a big room full of tall shelves.",
   "ar": "دخلوا أوضة كبيرة مليانة رفوف عالية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Dusty books filled every space, and the air smelled of paper and history.",
   "ar": "كتب مليانة تراب كانت ماليا كل حتة، والهوا فيه ريحة ورق وتاريخ.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Sunlight streamed through cracks in the shutters, lighting up stacks of forgotten knowledge.",
   "ar": "نور الشمس دخل من شقوق الشبابيك، ونوّر أكوام معرفة منسية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Look at these maps!\" Ziad called, unrolling a sheet of paper showing rivers, mountains, and villages from long ago.",
   "ar": "بصّوا على الخرايط دي!\" زياد نادى وهو بيفرد ورقة فيها أنهار وجبال وقرى من زمان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Lara found a collection of handwritten letters tied with a ribbon.",
   "ar": "لارا لقيت مجموعة جوابات مكتوبة بالإيد، مربوطة بشريطة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These are from travelers,\" she said, eyes wide.",
   "ar": "دول من مسافرين،\" قالت وعينيها اتفتحت من الدهشة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They describe places I've never heard of.",
   "ar": "بيوصفوا أماكن عمري ما سمعت عنها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Adam pulled a thick book from the shelf.",
   "ar": "آدم سحب كتاب تخين من الرف.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Inside were diagrams for simple machines and science experiments.",
   "ar": "جواه كانت فيه رسومات لماكينات بسيطة وتجارب علمية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We could actually make some of these,\" he said.",
   "ar": "إحنا فعلاً نقدر نعمل بعض الحاجات دي،\" قال.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Over the next week, the friends met in the library every afternoon.",
   "ar": "على مدى الأسبوع اللي بعده، الأصحاب اتقابلوا في المكتبة كل بعد ضهر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They read about plants that could clean water, built a small windmill from one of the diagrams, and learned about historical events that shaped their town.",
   "ar": "قرأوا عن نباتات بتنضف المية، وعملوا طاحونة هوا صغيرة من واحدة من الرسومات، واتعلموا عن أحداث تاريخية شكّلت بلدهم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "One day, Hana noticed the fountain in the town square wasn't working.",
   "ar": "في يوم، هنا لاحظت إن النافورة اللي في ميدان البلدة مش شغالة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Using a guide from the library, they figured out the problem was a clogged pipe.",
   "ar": "باستخدام دليل من المكتبة، عرفوا إن المشكلة ماسورة مسدودة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "With the help of a local plumber, they fixed it.",
   "ar": "بمساعدة سبّاك من البلد، صلّحوها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Soon, the fountain's water sparkled in the sunlight, and the townspeople cheered.",
   "ar": "بعد شوية، مية النافورة لمعت في نور الشمس، وأهل البلدة هلّلوا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Word spread quickly about the children's discoveries.",
   "ar": "الكلام انتشر بسرعة عن اكتشافات الأطفال.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The school principal visited the library, surprised to see it alive again.",
   "ar": "ناظر المدرسة زار المكتبة، ومتفاجئ إنها رجعت للحياة تاني.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "This place is a treasure,\" he said.",
   "ar": "المكان ده كنز،\" قال.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It should be open to everyone.",
   "ar": "لازم يكون مفتوح للكل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Let's ask the townspeople to help; we can all work together to fix it,\" Adam said.",
   "ar": "خلينا نطلب من أهل البلدة يساعدوا؛ كلنا نقدر نشتغل مع بعض نصلّحها،\" آدم قال.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "With the town's help, the library was cleaned, repaired, and reopened.",
   "ar": "بمساعدة البلدة، المكتبة اتنضفت واتصلحت واتفتحت تاني.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The friends became its first official volunteers, helping others find books, maps, and ideas.",
   "ar": "الأصحاب بقوا أول متطوعين رسميين فيها، بيساعدوا غيرهم يلاقوا كتب وخرايط وأفكار.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "As they stood together at the reopening ceremony, Fady smiled.",
   "ar": "وهم واقفين مع بعض في حفل إعادة الافتتاح، فادي ابتسم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We thought the key only opened a door,\" he said, \"but it actually opened our minds.",
   "ar": "إحنا كنا فاكرين إن المفتاح فتح باب بس،\" قال، \"بس هو فعلاً فتح عقولنا.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u11l1": [
  {
   "text": "monorail",
   "ar": "مونوريل / قطار على قضيب واحد",
   "kind": "word",
   "art": {
    "img": "illustrated/monorail.webp"
   }
  },
  {
   "text": "electric bus",
   "ar": "أتوبيس كهربائي",
   "kind": "word",
   "art": {
    "img": "illustrated/electric-bus.webp"
   }
  },
  {
   "text": "ticket machine",
   "ar": "ماكينة تذاكر",
   "kind": "word",
   "art": {
    "img": "illustrated/ticket-machine.webp"
   }
  },
  {
   "text": "elevator",
   "ar": "أسانسير / مصعد",
   "kind": "word",
   "art": {
    "img": "illustrated/elevator.webp"
   }
  },
  {
   "text": "escalator",
   "ar": "سلم كهربائي",
   "kind": "word",
   "art": {
    "img": "illustrated/escalator.webp"
   }
  },
  {
   "text": "digital screen",
   "ar": "شاشة رقمية",
   "kind": "word",
   "art": {
    "img": "illustrated/digital-screen.webp"
   }
  },
  {
   "text": "pay by card",
   "ar": "يدفع بالكارت",
   "kind": "word",
   "art": {
    "img": "illustrated/pay-by-card.webp"
   }
  },
  {
   "text": "smart doors",
   "ar": "أبواب ذكية",
   "kind": "word",
   "art": {
    "img": "illustrated/smart-doors.webp"
   }
  },
  {
   "text": "announcement",
   "ar": "إعلان / بلاغ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "passengers",
   "ar": "ركاب",
   "kind": "word",
   "art": {
    "img": "illustrated/passengers.webp"
   }
  },
  {
   "text": "eco-friendly",
   "ar": "صديق للبيئة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pollution",
   "ar": "تلوث",
   "kind": "word",
   "art": {
    "img": "illustrated/pollute.webp"
   }
  },
  {
   "text": "self-driving",
   "ar": "بيسوق نفسه / ذاتي القيادة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "renewable energy",
   "ar": "طاقة متجددة",
   "kind": "word",
   "art": {
    "img": "illustrated/renewable-energy.webp"
   }
  },
  {
   "text": "Egypt is changing the way people travel.",
   "ar": "مصر بتغيّر طريقة سفر الناس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "If these new transportation systems continue to grow in Cairo and Giza, the cities will become faster, cleaner, and smarter.",
   "ar": "لو أنظمة المواصلات الجديدة دي فضلت تكبر في القاهرة والجيزة، المدينتين هيبقوا أسرع وأنضف وأذكى.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "One exciting project is the monorail, a train that runs on a single track above the ground.",
   "ar": "مشروع مثير هو المونوريل، قطار بيمشي على قضيب واحد فوق الأرض.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It will connect important places quickly.",
   "ar": "هيربط الأماكن المهمة بسرعة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "At each station, passengers will find ticket machines, digital screens, and announcements.",
   "ar": "في كل محطة، الركاب هيلاقوا ماكينات تذاكر وشاشات رقمية وإعلانات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Some stations also have elevators and escalators, so people will travel more easily.",
   "ar": "بعض المحطات كمان فيها أسانسيرات وسلالم كهربائية، فالناس هتسافر بسهولة أكتر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Passengers must buy a ticket and listen to announcements.",
   "ar": "الركاب لازم يشتروا تذكرة ويسمعوا الإعلانات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They mustn't block the smart doors.",
   "ar": "ماينفعش يسدّوا الأبواب الذكية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The electric bus will help the environment because it runs on electricity and makes no smoke.",
   "ar": "الأتوبيس الكهربائي هيساعد البيئة لأنه بيمشي بالكهربا ومايطلعش دُخان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Passengers will be able to pay by card or phone.",
   "ar": "الركاب هيقدروا يدفعوا بالكارت أو الموبايل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The bus has smart doors and bright LED lights.",
   "ar": "الأتوبيس فيه أبواب ذكية وإضاءة LED قوية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People will stay safe if they stand or sit properly, but they won't follow the rules if they eat or drink on the bus.",
   "ar": "الناس هتفضل في أمان لو وقفوا أو قعدوا صح، بس مش هيتبعوا القواعد لو أكلوا أو شربوا في الأتوبيس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "With the monorail and electric buses, Egypt will move smartly into the future.",
   "ar": "بالمونوريل والأتوبيسات الكهربائية، مصر هتتحرك بذكاء ناحية المستقبل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In the future, people will travel in smarter and cleaner ways.",
   "ar": "في المستقبل، الناس هتسافر بطرق أذكى وأنضف.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Many new vehicles are becoming eco-friendly, which means they do not harm the environment.",
   "ar": "عربيات جديدة كتير بقت صديقة للبيئة، ومعنى ده إنها مش بتضر البيئة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "For example, electric buses and trains use less fuel and make less noise.",
   "ar": "مثلًا، الأتوبيسات والقطارات الكهربائية بتستخدم وقود أقل وبتعمل دوشة أقل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "This helps reduce pollution in cities and keeps the air fresh for everyone.",
   "ar": "ده بيساعد إن التلوث يقل في المدن، وبيخلي الهوا نضيف للكل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Some cars today are even self-driving.",
   "ar": "بعض العربيات النهاردة كمان بقت بتسوق نفسها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These cars use cameras and computers to move safely on the road without a driver.",
   "ar": "العربيات دي بتستخدم كاميرات وكمبيوتر عشان تتحرك بأمان على الطريق من غير سواق.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They can stop at red lights, slow down for people on foot, and avoid accidents.",
   "ar": "بتقدر تقف عند الإشارة الحمرا، وتهدي للناس اللي ماشية على رجليها، وتتجنب الحوادث.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In the future, self-driving cars may help people travel more safely and easily.",
   "ar": "في المستقبل، العربيات اللي بتسوق نفسها ممكن تساعد الناس يسافروا بأمان وسهولة أكتر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Many countries are also using renewable energy to power their transportation.",
   "ar": "بلاد كتير كمان بتستخدم طاقة متجددة عشان تشغّل مواصلاتها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Renewable energy comes from natural sources like the sun, wind, and water.",
   "ar": "الطاقة المتجددة بتيجي من مصادر طبيعية زي الشمس والرياح والمية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It never runs out and is better for our planet than petrol or diesel.",
   "ar": "عمرها ما بتخلص، وهي أحسن لكوكبنا من البنزين ولا الديزل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "If everyone chooses eco-friendly transportation and uses renewable energy, the world will become a cleaner and safer place.",
   "ar": "لو كل واحد اختار مواصلات صديقة للبيئة واستخدم طاقة متجددة، العالم هيبقى مكان أنضف وأكثر أمانًا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Together, we can help reduce pollution and protect Earth for future generations.",
   "ar": "مع بعض، نقدر نساعد إن التلوث يقل ونحمي الأرض للأجيال الجاية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I want to tell you about my idea for Egypt's future transportation.",
   "ar": "عايز أحكيلك عن فكرتي لمواصلات مصر في المستقبل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In the future, I imagine Egypt will have faster, cleaner, and smarter ways to travel.",
   "ar": "في المستقبل، بتخيل إن مصر هيبقى عندها طرق سفر أسرع وأنضف وأذكى.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "There will be underground electric trains that connect cities in just minutes and self-driving buses that carry passengers safely and comfortably.",
   "ar": "هيبقى فيه قطارات كهربائية تحت الأرض بتربط المدن في دقايق، وأتوبيسات بتسوق نفسها بتنقل الركاب بأمان وراحة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These vehicles will use renewable energy, so the air will be cleaner and the streets quieter, with much less pollution.",
   "ar": "العربيات دي هتستخدم طاقة متجددة، فالهوا هيبقى أنضف والشوارع أهدى، والتلوث أقل بكتير.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Technology will also make travel easier.",
   "ar": "التكنولوجيا كمان هتخلي السفر أسهل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Passengers will pay for tickets using smart cards or mobile apps.",
   "ar": "الركاب هيدفعوا التذاكر بكروت ذكية أو تطبيقات الموبايل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The stations will have digital signs in both English and Arabic to help travelers.",
   "ar": "المحطات هيبقى فيها لوحات رقمية بالإنجليزي والعربي عشان تساعد المسافرين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People must wait in line, mustn't block the doors, and must wear seat belts in cars.",
   "ar": "الناس لازم يستنوا في الطابور، وماينفعش يسدّوا الأبواب، ولازم يربطوا حزام الأمان في العربيات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "If Egypt builds more eco-friendly transportation, the streets will be less crowded and the environment will be better for everyone.",
   "ar": "لو مصر بنت مواصلات صديقة للبيئة أكتر، الشوارع هتبقى أقل زحمة والبيئة هتبقى أحسن للكل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I'm really excited about this smart and green future!",
   "ar": "أنا متحمس جدًا للمستقبل الذكي والأخضر ده!",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u10l1": [
  {
   "text": "innovation",
   "ar": "ابتكار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "extend",
   "ar": "يمدّ / يوسّع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "textile",
   "ar": "منسوجات / قماش",
   "kind": "word",
   "art": {
    "img": "illustrated/textile.webp"
   }
  },
  {
   "text": "manufacture",
   "ar": "يصنّع",
   "kind": "word",
   "art": {
    "img": "illustrated/manufacture.webp"
   }
  },
  {
   "text": "steel industry",
   "ar": "صناعة الحديد والصلب",
   "kind": "word",
   "art": {
    "img": "illustrated/steel-industry.webp"
   }
  },
  {
   "text": "power source",
   "ar": "مصدر طاقة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "industry",
   "ar": "صناعة",
   "kind": "word",
   "art": {
    "img": "illustrated/industry.webp"
   }
  },
  {
   "text": "self-reliant",
   "ar": "معتمد على نفسه",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "highway",
   "ar": "طريق سريع",
   "kind": "word",
   "art": {
    "img": "illustrated/highway.webp"
   }
  },
  {
   "text": "infrastructure",
   "ar": "بنية تحتية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "determination",
   "ar": "عزيمة / إصرار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "goods",
   "ar": "بضايع / سلع",
   "kind": "word",
   "art": {
    "img": "illustrated/goods.webp"
   }
  },
  {
   "text": "industrial",
   "ar": "صناعي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Egypt has started new infrastructure projects in recent years.",
   "ar": "مصر بدأت مشروعات بنية تحتية جديدة في السنين الأخيرة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These are projects and services, such as transportation and power supplies, that the country uses in order to work effectively.",
   "ar": "دي مشروعات وخدمات، زي المواصلات وإمدادات الكهربا، البلد بيستخدمها عشان يشتغل بكفاءة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In the past, roads were narrow, often crowded, and traveling between cities took a long time.",
   "ar": "في الماضي، الطرق كانت ضيقة ومزدحمة كتير، والسفر بين المدن كان بياخد وقت طويل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People had to be patient, and transporting goods was slow and difficult.",
   "ar": "الناس كان لازم تصبر، ونقل البضايع كان بطيء وصعب.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Today, skilled engineers are building modern highways, bridges, and tunnels that connect all parts of the country.",
   "ar": "النهاردة، مهندسين شاطرين بيبنوا طرق سريعة وكباري وأنفاق حديثة بتربط كل أجزاء البلد.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These projects show Egypt's determination to extend its road network and improve daily life.",
   "ar": "المشروعات دي بتوضح عزيمة مصر إنها توسّع شبكة الطرق وتحسّن الحياة اليومية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The New Administrative Capital, along with the new bridges in Cairo, shows how the nation continues to grow and develop.",
   "ar": "العاصمة الإدارية الجديدة، مع الكباري الجديدة في القاهرة، بتبيّن إزاي البلد لسه بيكبر ويتطور.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Modern transportation systems allow people to travel faster, transport goods, and reach work and school more easily.",
   "ar": "أنظمة المواصلات الحديثة بتخلي الناس يسافروا أسرع، وينقلوا البضايع، ويوصلوا الشغل والمدرسة بسهولة أكتر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Every new project not only improves Egypt's economy but also brings the country closer together, making it more connected and prepared for the future.",
   "ar": "كل مشروع جديد مش بس بيحسّن اقتصاد مصر، كمان بيقرّب أجزاء البلد من بعض، ويخليها أكتر ترابط واستعداد للمستقبل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Egypt's investment in infrastructure shows its efforts towards projects to progress and the well-being of its people.",
   "ar": "استثمار مصر في البنية التحتية بيوضح مجهوداتها في مشروعات التقدم ورفاهية شعبها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Egypt is becoming one of the strongest industrial countries in Africa and the Middle East.",
   "ar": "مصر بقت واحدة من أقوى الدول الصناعية في أفريقيا والشرق الأوسط.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In the past, life was very different.",
   "ar": "في الماضي، الحياة كانت مختلفة خالص.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People used to depend mainly on farming and small local jobs, and most villages didn't use to have factories or machines.",
   "ar": "الناس زمان كانوا بيعتمدوا أساسًا على الزراعة والشغل المحلي الصغير، ومعظم القرى ماكانتش فيها مصانع ولا ماكينات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We used to get many products from other countries.",
   "ar": "كنا بنجيب منتجات كتير من بلاد تانية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Transportation used to be slow, and there were fewer jobs in cities.",
   "ar": "المواصلات كانت بطيئة، ووظايف المدن كانت أقل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Today, Egypt has changed greatly.",
   "ar": "النهاردة، مصر اتغيرت كتير.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The textile industry in cities like Mahalla produces high-quality clothes and fabrics.",
   "ar": "صناعة المنسوجات في مدن زي المحلة بتنتج هدوم وأقمشة عالية الجودة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These products are sold in Egypt and other countries.",
   "ar": "المنتجات دي بتتباع في مصر وبلاد تانية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The food industry now manufactures many Egyptian products such as pasta, juice, and snacks.",
   "ar": "صناعة الأكل بقت بتصنّع منتجات مصرية كتير زي المكرونة والعصير والسناكس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Egypt has also developed a strong steel industry, which helps build new roads, bridges, and houses.",
   "ar": "مصر كمان طوّرت صناعة حديد وصلب قوية، ودي بتساعد في بناء طرق وكباري وبيوت جديدة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "New power sources such as natural gas, solar energy, and wind energy are being used to create clean power for homes and factories.",
   "ar": "مصادر طاقة جديدة زي الغاز الطبيعي والطاقة الشمسية وطاقة الرياح بتستخدم عشان تولّد كهربا نضيفة للبيوت والمصانع.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These changes have made Egypt more modern and more self-reliant.",
   "ar": "التغييرات دي خلت مصر أكتر حداثة وأكتر اعتمادًا على نفسها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "As the country builds new factories, more Egyptians find work and contribute to a growing economy.",
   "ar": "وبناء البلد لمصانع جديدة، مصريين أكتر بيلاقوا شغل وبيساهموا في اقتصاد بيكبر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People today are proud of their country and how it is developing every day.",
   "ar": "الناس النهاردة فخورة ببلدها وبإزاي بتتطور كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Egypt's industries show how a nation can grow stronger when it believes in innovation, hard work, and teamwork.",
   "ar": "صناعات مصر بتوضح إزاي البلد بيبقى أقوى لما يؤمن بالابتكار والشغل الجاد والعمل الجماعي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The factories that once didn't exist now light up the future for millions.",
   "ar": "المصانع اللي ماكانتش موجودة زمان بقت النهاردة بتنوّر مستقبل ملايين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "New Alamein City is one of Egypt's most modern coastal cities.",
   "ar": "مدينة العلمين الجديدة واحدة من أحدث مدن مصر الساحلية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It lies on the beautiful northern coast, where the blue waters of the Mediterranean Sea meet golden sandy beaches.",
   "ar": "موجودة على الساحل الشمالي الجميل، حيث مية البحر المتوسط الزرقة بتقابل رمال الشط الذهبية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The city is designed to be a smart place that combines history, beauty, and modern life.",
   "ar": "المدينة مصممة تبقى مكان ذكي بيجمع بين التاريخ والجمال والحياة الحديثة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Wide roads, green parks, and tall glass buildings make it look like a city of the future.",
   "ar": "طرق واسعة وجناين خضرا ومباني زجاج عالية بتخليها تبان زي مدينة من المستقبل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Visitors can enjoy peaceful beaches, luxury hotels, and beautiful walkways filled with palm trees.",
   "ar": "الزوار يقدروا يستمتعوا بشطوط هادية وفنادق فخمة وممشى جميل مليان نخيل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The city also includes universities, shopping centers, and cultural areas that make it more than just a tourist spot; it's a new home for many Egyptians.",
   "ar": "المدينة كمان فيها جامعات ومراكز تسوق ومناطق ثقافية بتخليها أكتر من مجرد مكان سياحي؛ دي بيت جديد لمصريين كتير.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "New Alamein reflects Egypt's vision for progress, showing how innovation and planning can turn the desert into a modern, lively city full of life.",
   "ar": "العلمين الجديدة بتعكس رؤية مصر للتقدم، وبتوضح إزاي الابتكار والتخطيط يقدروا يحوّلوا الصحرا لمدينة حديثة مليانة حياة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Luxor Temple is a magnificent ancient complex in the city of Luxor.",
   "ar": "معبد الأقصر مجمع قديم رائع في مدينة الأقصر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It was built to honor the god Amun and the great pharaohs of Egypt.",
   "ar": "اتبنى لتكريم الإله آمون والفراعنة العظام بتوع مصر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The temple is known for its giant statues, tall stone columns, and beautiful hieroglyphics.",
   "ar": "المعبد مشهور بتماثيله العملاقة وأعمدته الحجرية الطويلة والنقوش الهيروغليفية الجميلة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Visitors can walk through its grand gates and imagine life in ancient Egypt.",
   "ar": "الزوار يقدروا يمشوا من بواباته الكبيرة ويتخيلوا الحياة في مصر القديمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It remains one of the country's most remarkable symbols of history and culture.",
   "ar": "لسه واحد من أبرز رموز التاريخ والثقافة في البلد.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u9l1": [
  {
   "text": "burial",
   "ar": "دفن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "archaeologist",
   "ar": "عالم آثار",
   "kind": "word",
   "art": {
    "img": "illustrated/archaeologist.webp"
   }
  },
  {
   "text": "mummy",
   "ar": "مومياء",
   "kind": "word",
   "art": {
    "img": "illustrated/mummy.webp"
   }
  },
  {
   "text": "discovery",
   "ar": "اكتشاف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "chamber",
   "ar": "حجرة",
   "kind": "word",
   "art": {
    "img": "illustrated/chamber.webp"
   }
  },
  {
   "text": "mystery",
   "ar": "لغز / سر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "temple",
   "ar": "معبد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ruler",
   "ar": "حاكم",
   "kind": "word",
   "art": {
    "img": "illustrated/leader.webp"
   }
  },
  {
   "text": "monument",
   "ar": "أثر / نصب تذكاري",
   "kind": "word",
   "art": {
    "img": "illustrated/monument.webp"
   }
  },
  {
   "text": "border",
   "ar": "حدود",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "restore",
   "ar": "يرمّم",
   "kind": "word",
   "art": {
    "img": "illustrated/restore.webp"
   }
  },
  {
   "text": "tour guide",
   "ar": "مرشد سياحي",
   "kind": "word",
   "art": {
    "img": "illustrated/guide.webp"
   }
  },
  {
   "text": "craftsman",
   "ar": "حرفي / صانع ماهر",
   "kind": "word",
   "art": {
    "img": "illustrated/craftsman.webp"
   }
  },
  {
   "text": "design",
   "ar": "تصميم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "discover",
   "ar": "يكتشف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pattern",
   "ar": "نقشة / نمط",
   "kind": "word",
   "art": {
    "img": "illustrated/pattern.webp"
   }
  },
  {
   "text": "fossil",
   "ar": "حفرية",
   "kind": "word",
   "art": {
    "img": "illustrated/fossil.webp"
   }
  },
  {
   "text": "skeleton",
   "ar": "هيكل عظمي",
   "kind": "word",
   "art": {
    "img": "illustrated/skeleton.webp"
   }
  },
  {
   "text": "symbol",
   "ar": "رمز",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "appreciate",
   "ar": "يقدّر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "heritage",
   "ar": "تراث",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "trails",
   "ar": "دروب / مسارات",
   "kind": "word",
   "art": {
    "img": "illustrated/trails.webp"
   }
  },
  {
   "text": "In the desert near Minya lies Tuna el-Gebel, a mysterious burial site that has amazed archaeologists for years.",
   "ar": "في الصحرا قرب المنيا موجود تونة الجبل، مكان دفن غامض بيسحر علماء الآثار من سنين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The area is famous for its underground chambers and long corridors filled with ancient art.",
   "ar": "المنطقة مشهورة بحجراتها اللي تحت الأرض والممرات الطويلة المليانة فن قديم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Researchers made many exciting discoveries, including hundreds of mummies of animals, especially preserved birds.",
   "ar": "الباحثين عملوا اكتشافات كتير مثيرة، منها مئات المومياوات لحيوانات، وخصوصًا طيور محنّطة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The mystery of how ancient Egyptians created such wonderful tombs and preserved animals continues to fascinate visitors.",
   "ar": "لغز إزاي المصريين القدماء عملوا مقابر رائعة كده وحافظوا على الحيوانات لسه بيسحر الزوار.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Seeing these ancient burial chambers and mummies helps every Egyptian feel proud of their country's rich heritage.",
   "ar": "شوف الحجرات والمومياوات القديمة دي بيساعد كل مصري يحس بالفخر بتراث بلده الغني.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Far from Egypt's busy cities, the Temple of Dakka has stood quietly for thousands of years in Nubia, near Egypt's southern border.",
   "ar": "بعيد عن مدن مصر المزدحمة، معبد الدكة واقف بهدوء من آلاف السنين في النوبة، قرب حدود مصر الجنوبية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "This ancient monument has become a symbol of Egypt's long and proud history.",
   "ar": "الأثر القديم ده بقى رمز لتاريخ مصر الطويل والمشرف.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Over time, Greek and Roman emperors have added new walls and carvings, showing how different cultures have respected Egypt's traditions.",
   "ar": "مع الوقت، الأباطرة اليونانيين والرومان ضافوا حوائط ونقوش جديدة، وده بيوضّح إزاي ثقافات مختلفة احترمت تقاليد مصر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The temple once stood close to the River Nile, but when the High Dam raised the water level, Egyptian experts have worked carefully to restore it and move every stone to higher ground.",
   "ar": "المعبد كان زمان قريب من النيل، بس لما السد العالي رفع منسوب المية، الخبراء المصريين اشتغلوا بحرص عشان يرمّموه وينقلوا كل حجر لمكان أعلى.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Welcome to Deir el-Medina, the ancient village where the craftsmen who built the royal tombs once lived.",
   "ar": "أهلًا بيكم في دير المدينة، القرية القديمة اللي الحرفيين اللي بنوا المقابر الملكية عاشوا فيها زمان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Skilled workers and artists have lived here with their families.",
   "ar": "عمال وفنانين شاطرين عاشوا هنا مع عيالهم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They have painted and carved the tombs of the kings in the Valley of the Kings.",
   "ar": "هم رسموا ونقشوا مقابر الملوك في وادي الملوك.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They've discovered drawings and notes on pieces of pottery.",
   "ar": "اكتشفوا رسومات وملاحظات على قطع فخار.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Deep in the Western Desert, there is a magical place called Wadi El-Hitan, or the Valley of the Whales.",
   "ar": "جوه الصحرا الغربية، فيه مكان ساحر اسمه وادي الحيتان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Archaeologists have discovered hundreds of fossils of ancient whales that once swam here.",
   "ar": "علماء الآثار اكتشفوا مئات الحفريات لحيتان قديمة كانت بتعوم هنا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "These fossils tell a remarkable story about how whales changed from land animals into the magnificent ocean creatures we know today.",
   "ar": "الحفريات دي بتحكي قصة رائعة عن إزاي الحيتان اتغيّرت من حيوانات برية لكائنات المحيط الرائعة اللي نعرفها النهارده.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Visitors can walk along the desert trails and see the fossils lying exactly where they were found.",
   "ar": "الزوار يقدروا يمشوا على دروب الصحرا ويشوفوا الحفريات في مكانها بالظبط.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Egypt has protected this area carefully to ensure the fossils remain safe for future generations.",
   "ar": "مصر حمت المنطقة دي بحرص عشان الحفريات تفضل آمنة للأجيال الجاية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Wadi El-Hitan is not just a place of science, it is a symbol of Egypt's rich natural history, reminding young people to appreciate and feel proud of their country's treasures.",
   "ar": "وادي الحيتان مش مكان علم بس، هو رمز لتاريخ مصر الطبيعي الغني، وبيفكّر الشباب يقدّروا كنوز بلدهم ويحسوا بالفخر بيها.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u8l1": [
  {
   "text": "invention",
   "ar": "اختراع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "gadgets",
   "ar": "أجهزة صغيرة",
   "kind": "word",
   "art": {
    "img": "illustrated/gadgets.webp"
   }
  },
  {
   "text": "blueprint",
   "ar": "مخطط",
   "kind": "word",
   "art": {
    "img": "illustrated/blueprint.webp"
   }
  },
  {
   "text": "tools",
   "ar": "أدوات",
   "kind": "word",
   "art": {
    "img": "illustrated/tools.webp"
   }
  },
  {
   "text": "assemble",
   "ar": "يجمّع",
   "kind": "word",
   "art": {
    "img": "illustrated/assemble.webp"
   }
  },
  {
   "text": "create",
   "ar": "يعمل حاجة جديدة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "fabric",
   "ar": "قماش",
   "kind": "word",
   "art": {
    "img": "illustrated/fabric.webp"
   }
  },
  {
   "text": "linen",
   "ar": "كتان",
   "kind": "word",
   "art": {
    "img": "illustrated/linen.webp"
   }
  },
  {
   "text": "wooden",
   "ar": "خشبي",
   "kind": "word",
   "art": {
    "img": "illustrated/wooden.webp"
   }
  },
  {
   "text": "threads",
   "ar": "خيوط",
   "kind": "word",
   "art": {
    "img": "illustrated/threads.webp"
   }
  },
  {
   "text": "measure",
   "ar": "يقيس",
   "kind": "word",
   "art": {
    "img": "illustrated/measure.webp"
   }
  },
  {
   "text": "time",
   "ar": "وقت",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "gear",
   "ar": "ترس",
   "kind": "word",
   "art": {
    "img": "illustrated/gear.webp"
   }
  },
  {
   "text": "pendulum",
   "ar": "بندول",
   "kind": "word",
   "art": {
    "img": "illustrated/pendulum.webp"
   }
  },
  {
   "text": "design",
   "ar": "تصميم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "accurate",
   "ar": "دقيق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "machine",
   "ar": "ماكينة",
   "kind": "word",
   "art": {
    "img": "illustrated/machine.webp"
   }
  },
  {
   "text": "build",
   "ar": "يبني",
   "kind": "word",
   "art": {
    "img": "illustrated/build.webp"
   }
  },
  {
   "text": "fix",
   "ar": "يصلّح",
   "kind": "word",
   "art": {
    "img": "illustrated/fix.webp"
   }
  },
  {
   "text": "model",
   "ar": "موديل / نموذج",
   "kind": "word",
   "art": {
    "img": "illustrated/model.webp"
   }
  },
  {
   "text": "idea",
   "ar": "فكرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "innovate",
   "ar": "يبتكر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Have an idea for what you want to create.",
   "ar": "خلي عندك فكرة للحاجة اللي عايز تعملها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Assemble the small parts to build the model.",
   "ar": "جمّع الأجزاء الصغيرة عشان تبني الموديل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Put the robot in the sun.",
   "ar": "حط الروبوت في الشمس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Improve the robot if you need to fix it.",
   "ar": "حسّن الروبوت لو محتاج تصلّحه.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Thousands of years ago, the ancient Egyptians created an amazing invention called the loom, which helped them make clothes, blankets, and beautiful fabrics from linen.",
   "ar": "من آلاف السنين، المصريين القدماء عملوا اختراع رائع اسمه النول، ساعدهم يعملوا هدوم وبطاطين وأقمشة جميلة من الكتان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Before building a loom, an engineer or skilled worker, who was trained in crafting tools, would draw a blueprint to show the size, shape, and parts needed.",
   "ar": "قبل ما يتبني النول، مهندس أو صانع شاطر، اللي اتدرب على صناعة الأدوات، كان بيرسم مخطط يوضّح الحجم والشكل والأجزاء المطلوبة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Then, the workers would assemble the wooden pieces carefully so the loom, which needed to stand strong, could work well.",
   "ar": "بعد كده، العمال كانوا بيجمّعوا القطع الخشبية بحرص عشان النول، اللي لازم يبقى قوي، يشتغل كويس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Once it was ready, people used the loom to build fabric by moving threads up and down, a process that needed a lot of skills.",
   "ar": "لما بقى جاهز، الناس استخدموا النول عشان يعملوا قماش بتحريك الخيوط فوق وتحت، وده كان عملية محتاجة مهارات كتير.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Egyptian loom made it possible to produce fine, colorful cloth which showed the creativity of ancient Egypt.",
   "ar": "النول المصري خلّى من الممكن إنتاج قماش ناعم وملوّن بيوضّح إبداع مصر القديمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Today, this ancient invention still inspires modern machines that make our clothes.",
   "ar": "النهارده، الاختراع القديم ده لسه بيلهم الماكينات الحديثة اللي بتعمل هدومنا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The solar robot which has wheels is a cool gadget.",
   "ar": "الروبوت الشمسي اللي عنده عجلات جهاز صغير جميل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The student whose invention won was happy.",
   "ar": "الطالب اللي اختراعه كسب كان مبسوط.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Long ago, people used the sun and sand to tell the time.",
   "ar": "من زمان، الناس كانوا بيستخدموا الشمس والرمل عشان يعرفوا الوقت.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Later, clever inventors built the first clock that used gears and a pendulum.",
   "ar": "بعد كده، مخترعين أذكياء عملوا أول ساعة استخدمت تروس وبندول.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The pendulum, which moved slowly from side to side, helped the clock keep time more accurately.",
   "ar": "البندول، اللي كان بيتحرك ببطء من جنب لجنب، ساعد الساعة تحافظ على الوقت بدقة أكتر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "One engineer, who studied how things move, designed a clock that could measure every second.",
   "ar": "مهندس واحد، درس إزاي الحاجات بتتحرك، صمّم ساعة تقدر تقيس كل ثانية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The workshop where he worked was full of tools and small gears.",
   "ar": "الورشة اللي كان بيشتغل فيها كانت مليانة أدوات وتروس صغيرة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The clock, whose design was new and exciting, became famous all over Europe.",
   "ar": "الساعة، اللي تصميمها كان جديد ومثير، بقت مشهورة في كل أوروبا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It was one of the fascinating inventions that changed how people lived and worked every day.",
   "ar": "كانت واحدة من الاختراعات الرائعة اللي غيّرت طريقة عيش الناس وشغلهم كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Aswan Dam is a huge structure in southern Egypt that helps people every day.",
   "ar": "السد العالي بناء ضخم في جنوب مصر بيساعد الناس كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It was built by engineers who wanted to stop the Nile from flooding and to generate powerful energy for homes and factories.",
   "ar": "مهندسين بنوه عشان يوقفوا فيضان النيل ويولّدوا طاقة قوية للبيوت والمصانع.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The dam, which is made of stone and concrete, also keeps water that farmers use to grow crops all year.",
   "ar": "السد، اللي معمول من الحجر والخرسانة، كمان بيحفظ المية اللي الفلاحين بيستخدموها لزراعة المحاصيل طول السنة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It helps protect villages that are near the river and gives Egypt a clean supply of electricity.",
   "ar": "بيساعد يحمي القرى اللي جنب النهر ويدّي مصر مصدر نضيف للكهربا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The people who live around the dam benefit from its energy and water.",
   "ar": "الناس اللي عايشين حوالين السد بيستفيدوا من طاقته وميته.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Aswan Dam is one of the great modern buildings that changed Egypt's future.",
   "ar": "السد العالي واحد من المباني الحديثة العظيمة اللي غيّرت مستقبل مصر.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u7l1": [
  {
   "text": "palette",
   "ar": "لوحة ألوان",
   "kind": "word",
   "art": {
    "img": "illustrated/palette.webp"
   }
  },
  {
   "text": "carve",
   "ar": "ينحت",
   "kind": "word",
   "art": {
    "img": "illustrated/carve.webp"
   }
  },
  {
   "text": "sculpture",
   "ar": "تمثال / نحت",
   "kind": "word",
   "art": {
    "img": "illustrated/sculpture.webp"
   }
  },
  {
   "text": "masterpiece",
   "ar": "تحفة فنية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "incredible",
   "ar": "مذهل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "art gallery",
   "ar": "معرض فني",
   "kind": "word",
   "art": {
    "img": "illustrated/art-gallery.webp"
   }
  },
  {
   "text": "mural",
   "ar": "جدارية",
   "kind": "word",
   "art": {
    "img": "illustrated/mural.webp"
   }
  },
  {
   "text": "sculptor",
   "ar": "نحّات",
   "kind": "word",
   "art": {
    "img": "illustrated/sculptor.webp"
   }
  },
  {
   "text": "talented",
   "ar": "موهوب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "renaissance",
   "ar": "عصر النهضة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sketch",
   "ar": "رسم سريع",
   "kind": "word",
   "art": {
    "img": "illustrated/sketch.webp"
   }
  },
  {
   "text": "The artist used a palette to mix red, blue, and yellow colors.",
   "ar": "الفنان استخدم لوحة ألوان عشان يخلط الأحمر والأزرق والأصفر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The teacher asked the students to paint on a large canvas.",
   "ar": "المدرّس طلب من الطلبة يرسموا على كانفس كبير.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The little girl whispered a secret to her best friend during art class.",
   "ar": "البنت الصغيرة وشوشت سر لصاحبتها في حصة الرسم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The museum displayed a beautiful stone sculpture of an ancient king.",
   "ar": "المتحف عرض تمثال حجري جميل لملك قديم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The artist's final painting was a true masterpiece that everyone admired.",
   "ar": "لوحة الفنان الأخيرة كانت تحفة فنية حقيقية الكل اتعجب بيها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Every frame tells a story.",
   "ar": "كل برواز بيحكي حكاية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Artists use their paintbrush and palette to mix colors and create beautiful images on a canvas.",
   "ar": "الفنانين بيستخدموا الفرشاة ولوحة الألوان عشان يخلطوا ألوان ويعملوا صور جميلة على الكانفس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Some artists prefer sculpture, while others enjoy painting, but both types of art show talent and creativity.",
   "ar": "فنانين بيفضلوا النحت وغيرهم بيحبوا الرسم، بس النوعين بيورّوا موهبة وإبداع.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Great artists can carve wood or stone to make strong shapes that seem alive!",
   "ar": "الفنانين الكبار بيقدروا ينحتوا خشب أو حجر ويعملوا أشكال قوية كأنها حية!",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Art is everywhere; it's neither boring nor difficult.",
   "ar": "الفن في كل مكان؛ لا هو ممل ولا صعب.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u6l1": [
  {
   "text": "drip",
   "ar": "ينقّط",
   "kind": "word",
   "art": {
    "img": "illustrated/drip.webp"
   }
  },
  {
   "text": "overflow",
   "ar": "يفيض",
   "kind": "word",
   "art": {
    "img": "illustrated/overflow.webp"
   }
  },
  {
   "text": "puddles",
   "ar": "بِرَك مياه",
   "kind": "word",
   "art": {
    "img": "illustrated/puddles.webp"
   }
  },
  {
   "text": "leak",
   "ar": "تسريب",
   "kind": "word",
   "art": {
    "img": "illustrated/leak.webp"
   }
  },
  {
   "text": "hallway",
   "ar": "طرقة",
   "kind": "word",
   "art": {
    "img": "illustrated/hallway.webp"
   }
  },
  {
   "text": "hose",
   "ar": "خرطوم",
   "kind": "word",
   "art": {
    "img": "illustrated/hose.webp"
   }
  },
  {
   "text": "tap",
   "ar": "صنبور",
   "kind": "word",
   "art": {
    "img": "illustrated/tap.webp"
   }
  },
  {
   "text": "pipe",
   "ar": "ماسورة",
   "kind": "word",
   "art": {
    "img": "illustrated/pipe.webp"
   }
  },
  {
   "text": "A tap in the school bathroom kept dripping, even when no one used it.",
   "ar": "صنبور في حمام المدرسة فضل ينقّط حتى لما محدش استخدمه.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In the garden, water overflowed from a broken pipe and formed little puddles near the walkway.",
   "ar": "في الجنينة، الميه فاضت من ماسورة مكسورة وعملت بِرَك صغيرة جنب الممشى.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We waste too much water.",
   "ar": "إحنا بندهدر ميه كتير جدًا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We need to take better care of our resources.",
   "ar": "لازم نهتم أكتر بمواردنا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We can show everyone that small actions matter.",
   "ar": "نقدر نورّي كل الناس إن الأفعال الصغيرة ليها قيمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We want to do a project to help our school use water wisely.",
   "ar": "إحنا عايزين نعمل مشروع يساعد مدرستنا تستخدم الميه بحكمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Turn off the tap while brushing!",
   "ar": "اقفل الصنبور وإنت بتغسل سنانك!",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Noor wrote down everything she noticed: leaky taps, students leaving water running while washing their hands, and hoses left on too long in the garden.",
   "ar": "نور كتبت كل حاجة لاحظتها: صنابير بتسرّب، طلبة بيسيبوا الميه شغالة وهما بيغسلوا إيديهم، وخراطيم سايبينها مفتوحة كتير في الجنينة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Every drop counts. Fix leaks fast!",
   "ar": "كل نقطة بتفرق. صلّح التسريب بسرعة!",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "He explained how a small drip could waste liters of water each day.",
   "ar": "شرح إزاي نقّطة صغيرة تقدر تهدر لترات ميه كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Because water is life. We all need it, and we all need to protect it.",
   "ar": "لأن الميه حياة. كلنا محتاجينها، وكلنا لازم نحميها.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u5l1": [
  {
   "text": "passport",
   "ar": "جواز سفر",
   "kind": "word",
   "art": {
    "img": "illustrated/passport.webp"
   }
  },
  {
   "text": "luggage",
   "ar": "أمتعة / شنط",
   "kind": "word",
   "art": {
    "img": "illustrated/luggage.webp"
   }
  },
  {
   "text": "souvenir",
   "ar": "تذكار",
   "kind": "word",
   "art": {
    "img": "illustrated/souvenir.webp"
   }
  },
  {
   "text": "brochure",
   "ar": "كتيّب / بروشور",
   "kind": "word",
   "art": {
    "img": "illustrated/brochure.webp"
   }
  },
  {
   "text": "travel plan",
   "ar": "خطة رحلة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "exhibition",
   "ar": "معرض",
   "kind": "word",
   "art": {
    "img": "illustrated/exhibition.webp"
   }
  },
  {
   "text": "guided tour",
   "ar": "جولة بمرشد",
   "kind": "word",
   "art": {
    "img": "illustrated/guided-tour.webp"
   }
  },
  {
   "text": "information desk",
   "ar": "مكتب استعلامات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pack",
   "ar": "يحزم",
   "kind": "word",
   "art": {
    "img": "illustrated/pack.webp"
   }
  },
  {
   "text": "board",
   "ar": "يركب (الطيارة)",
   "kind": "word",
   "art": {
    "img": "illustrated/board-a-plane.webp"
   }
  },
  {
   "text": "mummy",
   "ar": "مومياء",
   "kind": "word",
   "art": {
    "img": "illustrated/mummy.webp"
   }
  },
  {
   "text": "entrance",
   "ar": "مدخل",
   "kind": "word",
   "art": {
    "img": "illustrated/entrance.webp"
   }
  },
  {
   "text": "active displays",
   "ar": "شاشات تفاعلية",
   "kind": "word",
   "art": {
    "img": "illustrated/active-displays.webp"
   }
  },
  {
   "text": "cable car",
   "ar": "تلفريك",
   "kind": "word",
   "art": {
    "img": "illustrated/cable-car.webp"
   }
  },
  {
   "text": "wisdom",
   "ar": "حكمة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "unite",
   "ar": "يتّحد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "strength",
   "ar": "قوة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "bundle",
   "ar": "حُزمة",
   "kind": "word",
   "art": {
    "img": "illustrated/bundle.webp"
   }
  },
  {
   "text": "argued",
   "ar": "اتخانق / اختلف في الكلام",
   "kind": "word",
   "art": {
    "img": "illustrated/argued.webp"
   }
  },
  {
   "text": "sustainable",
   "ar": "مستدام",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Hello! I'd like to book a hotel room, please.",
   "ar": "أهلاً! عايز أحجز أوضة في فندق، لو سمحت.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They will fly to Aswan next year.",
   "ar": "هما هيسافروا أسوان بالطيارة السنة الجاية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Do you have the ticket to board the plane?",
   "ar": "معاك التذكرة عشان تركب الطيارة؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Let's pack our clothes in these suitcases.",
   "ar": "تعالى نحزم هدومنا في الشنط دي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "You must have a passport to enter a different country.",
   "ar": "لازم يكون معاك جواز سفر عشان تدخل بلد تانية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "A brochure tells you about the museum.",
   "ar": "الكتيّب بيقولك معلومات عن المتحف.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "An exhibition shows old and special items.",
   "ar": "المعرض بيعرض حاجات قديمة ومميزة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I bought a small pyramid as a souvenir from the gift shop.",
   "ar": "اشتريت هرم صغير تذكار من محل الهدايا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We saw a mummy in the new exhibition at the museum.",
   "ar": "شفنا مومياء في المعرض الجديد في المتحف.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Our teacher gave us a travel plan with times and places for the trip.",
   "ar": "مدرّسنا إدالنا خطة رحلة فيها المواعيد والأماكن.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I went to the information desk when I didn't know where to go.",
   "ar": "رحت مكتب الاستعلامات لما ماكنتش عارف أروح فين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I really want to visit the Grand Egyptian Museum to see the Solar Boat.",
   "ar": "أنا عايز جدًا أزور المتحف المصري الكبير عشان أشوف مركب الشمس.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u4l1": [
  {
   "text": "material",
   "ar": "مادة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "survive",
   "ar": "يعيش / يستمر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ancient",
   "ar": "قديم جدًا",
   "kind": "word",
   "art": {
    "img": "illustrated/ancient.webp"
   }
  },
  {
   "text": "decorate",
   "ar": "يزيّن",
   "kind": "word",
   "art": {
    "img": "illustrated/decorate.webp"
   }
  },
  {
   "text": "wrapped",
   "ar": "ملفوف",
   "kind": "word",
   "art": {
    "img": "illustrated/wrapped.webp"
   }
  },
  {
   "text": "modern",
   "ar": "حديث",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "solar panels",
   "ar": "ألواح طاقة شمسية",
   "kind": "word",
   "art": {
    "img": "illustrated/solar-panels.webp"
   }
  },
  {
   "text": "pollute",
   "ar": "يلوّث",
   "kind": "word",
   "art": {
    "img": "illustrated/pollute.webp"
   }
  },
  {
   "text": "careful",
   "ar": "حذر / منتبه",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "harm",
   "ar": "يضر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "waste",
   "ar": "يهدر / يضيع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "climate",
   "ar": "مناخ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "protect",
   "ar": "يحمي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "papyrus",
   "ar": "بردية",
   "kind": "word",
   "art": {
    "img": "illustrated/papyrus.webp"
   }
  },
  {
   "text": "bricks",
   "ar": "طوب",
   "kind": "word",
   "art": {
    "img": "illustrated/bricks.webp"
   }
  },
  {
   "text": "gold",
   "ar": "ذهب",
   "kind": "word",
   "art": {
    "img": "illustrated/gold.webp"
   }
  },
  {
   "text": "granite",
   "ar": "جرانيت",
   "kind": "word",
   "art": {
    "img": "illustrated/granite.webp"
   }
  },
  {
   "text": "clay",
   "ar": "طين / صلصال",
   "kind": "word",
   "art": {
    "img": "illustrated/clay.webp"
   }
  },
  {
   "text": "colored stones",
   "ar": "أحجار ملوّنة",
   "kind": "word",
   "art": {
    "img": "illustrated/colored-stones.webp"
   }
  },
  {
   "text": "amulet",
   "ar": "تميمة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "temple",
   "ar": "معبد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "linen",
   "ar": "كتان",
   "kind": "word",
   "art": {
    "img": "illustrated/linen.webp"
   }
  },
  {
   "text": "habitats",
   "ar": "بيئات طبيعية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "beak",
   "ar": "منقار",
   "kind": "word",
   "art": {
    "img": "illustrated/beak.webp"
   }
  },
  {
   "text": "beach",
   "ar": "شاطئ",
   "kind": "word",
   "art": {
    "img": "illustrated/beach.webp"
   }
  },
  {
   "text": "Ancient Egyptians used linen to wrap mummies.",
   "ar": "المصريين القدماء استخدموا الكتان في لف المومياوات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We use colored stones to make beautiful jewelry.",
   "ar": "إحنا بنستخدم أحجار ملوّنة عشان نعمل حُلي جميلة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Ancient Egyptians carved huge statues from granite.",
   "ar": "المصريين القدماء نحتوا تماثيل ضخمة من الجرانيت.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In Egypt, we have many temples that we can visit.",
   "ar": "في مصر عندنا معابد كتير نقدر نزورها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Ancient Egyptians used papyrus to write on.",
   "ar": "المصريين القدماء استخدموا البردي عشان يكتبوا عليه.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Energy is something we all need every day.",
   "ar": "الطاقة حاجة كلنا محتاجينها كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In Egypt, we use electricity, gas, and solar power.",
   "ar": "في مصر بنستخدم الكهربا والغاز والطاقة الشمسية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "But energy is not endless, so we must use it wisely.",
   "ar": "بس الطاقة مش بلا نهاية، فلازم نستخدمها بحكمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Wasting energy causes climate change, which affects animals and their homes.",
   "ar": "إهدار الطاقة بيسبب تغيّر المناخ، وده بيأثر على الحيوانات وبيوتها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Small daily actions can make a big difference.",
   "ar": "أفعال صغيرة كل يوم بتقدر تعمل فرق كبير.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u3l1": [
  {
   "text": "paramedic",
   "ar": "مسعف",
   "kind": "word",
   "art": {
    "img": "illustrated/paramedic.webp"
   }
  },
  {
   "text": "architect",
   "ar": "مهندس معماري",
   "kind": "word",
   "art": {
    "img": "illustrated/architect.webp"
   }
  },
  {
   "text": "water engineer",
   "ar": "مهندس مياه",
   "kind": "word",
   "art": {
    "img": "illustrated/water-engineer.webp"
   }
  },
  {
   "text": "mechanic",
   "ar": "ميكانيكي",
   "kind": "word",
   "art": {
    "img": "illustrated/mechanic.webp"
   }
  },
  {
   "text": "tailor",
   "ar": "خياط",
   "kind": "word",
   "art": {
    "img": "illustrated/tailor.webp"
   }
  },
  {
   "text": "delivery worker",
   "ar": "عامل توصيل",
   "kind": "word",
   "art": {
    "img": "illustrated/delivery-worker.webp"
   }
  },
  {
   "text": "street cleaner",
   "ar": "عامل نظافة",
   "kind": "word",
   "art": {
    "img": "illustrated/street-cleaner.webp"
   }
  },
  {
   "text": "traffic officer",
   "ar": "ضابط مرور",
   "kind": "word",
   "art": {
    "img": "illustrated/traffic-officer.webp"
   }
  },
  {
   "text": "community",
   "ar": "مجتمع",
   "kind": "word",
   "art": {
    "img": "illustrated/community.webp"
   }
  },
  {
   "text": "research",
   "ar": "بحث",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "vehicle",
   "ar": "مركبة",
   "kind": "word",
   "art": {
    "img": "illustrated/vehicle.webp"
   }
  },
  {
   "text": "emergency",
   "ar": "طارئ / حالة طارئة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "brave",
   "ar": "شجاع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "control",
   "ar": "يتحكم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "creature",
   "ar": "كائن",
   "kind": "word",
   "art": {
    "img": "illustrated/creature.webp"
   }
  },
  {
   "text": "unpleasant",
   "ar": "غير سار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "refreshed",
   "ar": "منتعش",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "bright",
   "ar": "مشرق / ذكي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "embarrassed",
   "ar": "محرج (مكسوف)",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "A delivery person brings food, or packages to places.",
   "ar": "عامل التوصيل بيجيب الأكل أو الشنط للأماكن.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Water resources engineers make sure people get clean water.",
   "ar": "مهندسين الموارد المائية بيتأكدوا إن الناس بتوصل لمياه نضيفة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Mechanics fix vehicles.",
   "ar": "الميكانيكية بيصلحوا المركبات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The traffic officer helps people cross the road.",
   "ar": "ظابط المرور بيساعد الناس يعدّوا الشارع.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The tailor fixed my old dress.",
   "ar": "الخياط صلّح فستاني القديم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Adam is doing research for school.",
   "ar": "آدم بيعمل بحث للمدرسة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Yesterday, I saw a paramedic helping people in an emergency.",
   "ar": "امبارح شفت مسعف بيساعد ناس في حالة طارئة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Street cleaners help keep the city beautiful.",
   "ar": "عمال النظافة بيساعدوا يخلوا المدينة جميلة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Every job is important and matters.",
   "ar": "كل شغلانة مهمة وليها قيمة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u2l1": [
  {
   "text": "natural fertilizer",
   "ar": "سماد طبيعي",
   "kind": "word",
   "art": {
    "img": "illustrated/natural-fertilizer.webp"
   }
  },
  {
   "text": "weeds",
   "ar": "حشائش ضارة",
   "kind": "word",
   "art": {
    "img": "illustrated/weeds.webp"
   }
  },
  {
   "text": "hibiscus",
   "ar": "كركديه",
   "kind": "word",
   "art": {
    "img": "illustrated/hibiscus.webp"
   }
  },
  {
   "text": "basil",
   "ar": "ريحان",
   "kind": "word",
   "art": {
    "img": "illustrated/basil.webp"
   }
  },
  {
   "text": "pull out",
   "ar": "يقلع",
   "kind": "word",
   "art": {
    "img": "illustrated/pull-out.webp"
   }
  },
  {
   "text": "water",
   "ar": "يسقي",
   "kind": "word",
   "art": {
    "img": "illustrated/watering.webp"
   }
  },
  {
   "text": "care for",
   "ar": "يعتني بـ",
   "kind": "word",
   "art": {
    "img": "illustrated/care-for.webp"
   }
  },
  {
   "text": "grow",
   "ar": "يزرع / ينمو",
   "kind": "word",
   "art": {
    "img": "illustrated/grow.webp"
   }
  },
  {
   "text": "flavor",
   "ar": "طعم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "relax",
   "ar": "يرتاح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "habitat",
   "ar": "بيئة طبيعية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "environment",
   "ar": "البيئة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "survive",
   "ar": "يعيش / يستمر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "shore",
   "ar": "شاطئ",
   "kind": "word",
   "art": {
    "img": "illustrated/shore.webp"
   }
  },
  {
   "text": "lay",
   "ar": "تضع (بيض)",
   "kind": "word",
   "art": {
    "img": "illustrated/lay.webp"
   }
  },
  {
   "text": "guide",
   "ar": "يرشد",
   "kind": "word",
   "art": {
    "img": "illustrated/guide.webp"
   }
  },
  {
   "text": "rare",
   "ar": "نادر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I pull out the weeds from the garden every morning.",
   "ar": "أنا بقلع الحشائش من الجنينة كل صباح.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We help my grandpa care for the plants in his garden.",
   "ar": "إحنا بنساعد جدي يعتني بالنباتات في جنيته.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Every morning, I check for insects on the plants.",
   "ar": "كل صباح، أنا أتأكد من الحشرات اللي على النباتات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Since ancient times, people used olives to make oil.",
   "ar": "من زمان جدًا، الناس استخدموا الزيتون عشان يعملوا زيت.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "My brother and I have a plant. We water it every day.",
   "ar": "أنا وأخويا عندنا نبتة. بنسقيها كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "In Egypt, people use herbs like basil in cooking.",
   "ar": "في مصر، الناس بتستخدم أعشاب زي الريحان في الطبخ.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Farmers grow fruits like guavas and figs.",
   "ar": "الفلاحين بيزرعوا فواكه زي الجوافة والتين.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g6u1l1": [
  {
   "text": "buy souvenirs",
   "ar": "يشتري تذكارات",
   "kind": "word",
   "art": {
    "img": "illustrated/buy-souvenirs.webp"
   }
  },
  {
   "text": "make furniture",
   "ar": "يصنع أثاث",
   "kind": "word",
   "art": {
    "img": "illustrated/make-furniture.webp"
   }
  },
  {
   "text": "play music",
   "ar": "يعزف موسيقى",
   "kind": "word",
   "art": {
    "img": "illustrated/play-music.webp"
   }
  },
  {
   "text": "walk to a small museum",
   "ar": "يمشي لمتحف صغير",
   "kind": "word",
   "art": {
    "img": "illustrated/walk-to-a-small-museum.webp"
   }
  },
  {
   "text": "visit ancient sites",
   "ar": "يزور أماكن قديمة",
   "kind": "word",
   "art": {
    "img": "illustrated/visit-ancient-sites.webp"
   }
  },
  {
   "text": "take photos",
   "ar": "ياخد صور",
   "kind": "word",
   "art": {
    "img": "illustrated/take-photos.webp"
   }
  },
  {
   "text": "coral reefs",
   "ar": "الشعاب المرجانية",
   "kind": "word",
   "art": {
    "img": "illustrated/coral-reefs.webp"
   }
  },
  {
   "text": "snorkel",
   "ar": "يغطس بالسنوركل",
   "kind": "word",
   "art": {
    "img": "illustrated/snorkel.webp"
   }
  },
  {
   "text": "landscape",
   "ar": "منظر طبيعي",
   "kind": "word",
   "art": {
    "img": "illustrated/landscape.webp"
   }
  },
  {
   "text": "marine life",
   "ar": "الكائنات البحرية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "We buy souvenirs from Khan El Khalili.",
   "ar": "إحنا بنشتري تذكارات من خان الخليلي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Tourists come to Egypt to visit the ancient sites.",
   "ar": "السواح بييجوا مصر عشان يزوروا الأماكن القديمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Carpenters make furniture in Damietta.",
   "ar": "النجارين بيصنعوا أثاث في دمياط.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It is known for its beautiful coral reefs, colorful fish, and clear blue sea.",
   "ar": "مشهور بشعابه المرجانية الجميلة وسمكه الملوّن وبحره الأزرق الصافي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People from all over the world visit Ras Mohamed to swim, snorkel, and dive.",
   "ar": "ناس من كل الدنيا بيزوروا رأس محمد عشان يعوموا ويغطسوا بالسنوركل.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u12l1": [
  {
   "text": "river",
   "ar": "نهر",
   "kind": "word",
   "art": {
    "img": "illustrated/river.webp"
   }
  },
  {
   "text": "sunny",
   "ar": "مشمس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "village",
   "ar": "قرية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "kite",
   "ar": "طيارة ورقية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "dates",
   "ar": "بلح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "field",
   "ar": "حقل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "palm trees",
   "ar": "نخيل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "wind",
   "ar": "رياح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "house",
   "ar": "بيت",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "kindness",
   "ar": "لطف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The kite flew over the river.",
   "ar": "الطيارة الورقية طارت فوق النهر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "It was a sunny day in the village.",
   "ar": "كان يوم مشمس في القرية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We ate dates under the palm trees.",
   "ar": "إحنا أكلنا بلح تحت النخيل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The wind took the kite far away.",
   "ar": "الرياح خدت الطيارة بعيد.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "He ran across the field to the house.",
   "ar": "هو جري في الحقل لحد البيت.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Her kindness brought the kite back.",
   "ar": "لطفها رجّع الطيارة الورقية.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u12l1": [
  {
   "text": "tablet",
   "ar": "تابلت",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Wi-Fi",
   "ar": "واي فاي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "level",
   "ar": "مستوى في اللعبة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "excited",
   "ar": "متحمس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "bored",
   "ar": "زهقان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "lonely",
   "ar": "حاسس بوحدة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "rode",
   "ar": "ركب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "called out",
   "ar": "نادى بصوت عالي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "whispered",
   "ar": "همس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "breeze",
   "ar": "نسيم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sidewalk",
   "ar": "رصيف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "chalk",
   "ar": "طباشير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sticks",
   "ar": "عصيان خشب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sunset",
   "ar": "الغروب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I played on my tablet all morning.",
   "ar": "أنا لعبت على التابلت الصبح كله.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Wi-Fi stopped, so we went outside.",
   "ar": "الواي فاي وقف، فنزلنا برة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "She rode her bike down the sidewalk.",
   "ar": "هي ركبت عجلتها على الرصيف.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We drew a game with chalk on the ground.",
   "ar": "إحنا رسمنا لعبة بالطباشير على الأرض.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "He whispered, then called out my name.",
   "ar": "هو همس، وبعدين نادى على اسمي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We watched the sunset together.",
   "ar": "إحنا اتفرجنا على الغروب مع بعض.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u11l1": [
  {
   "text": "solar system",
   "ar": "المجموعة الشمسية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "galaxy",
   "ar": "مجرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "planetarium",
   "ar": "القبة السماوية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Mercury",
   "ar": "عطارد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Venus",
   "ar": "الزهرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Earth",
   "ar": "الأرض",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Mars",
   "ar": "المريخ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Jupiter",
   "ar": "المشتري",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Saturn",
   "ar": "زحل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Uranus",
   "ar": "أورانوس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Neptune",
   "ar": "نبتون",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Milky Way",
   "ar": "درب التبانة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "space",
   "ar": "الفضاء",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "astronaut",
   "ar": "رائد فضاء",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "farther",
   "ar": "أبعد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "describe",
   "ar": "يوصف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "imagine",
   "ar": "يتخيل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "realize",
   "ar": "يدرك",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "universe",
   "ar": "الكون",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "messy",
   "ar": "فوضوي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "shook",
   "ar": "هزّ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sighed",
   "ar": "تنهد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "spaceship",
   "ar": "مركبة فضائية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "rocket",
   "ar": "صاروخ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "landed",
   "ar": "هبط",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ball of stars",
   "ar": "كرة من النجوم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "rolling",
   "ar": "بيتدحرج",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "alien",
   "ar": "كائن فضائي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "soft clouds",
   "ar": "سحاب ناعم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "glowing",
   "ar": "متوهج",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Jupiter is bigger than Earth.",
   "ar": "المشتري أكبر من الأرض.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Mercury is the smallest planet in our solar system.",
   "ar": "عطارد أصغر كوكب في مجموعتنا الشمسية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Saturn is farther from the sun than Mars.",
   "ar": "زحل أبعد عن الشمس من المريخ.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Milky Way is a huge galaxy.",
   "ar": "درب التبانة مجرة ضخمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I imagine a planet that is the most beautiful of all.",
   "ar": "أنا بتخيل كوكب هو الأحلى من الكل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The rocket landed on the moon.",
   "ar": "الصاروخ هبط على القمر.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u10l1": [
  {
   "text": "police dog",
   "ar": "كلب شرطة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "guide dog",
   "ar": "كلب بيقود المكفوفين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "criminals",
   "ar": "مجرمين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "water buffalo",
   "ar": "جاموسة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pigeon",
   "ar": "حمامة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "falcon",
   "ar": "صقر",
   "kind": "word",
   "art": {
    "img": "illustrated/falcon.webp"
   }
  },
  {
   "text": "gecko",
   "ar": "برص",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "scarab beetle",
   "ar": "خنفساء الجعران",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ploughs",
   "ar": "يحرث",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "crops",
   "ar": "محاصيل",
   "kind": "word",
   "art": {
    "img": "illustrated/crops.webp"
   }
  },
  {
   "text": "giants",
   "ar": "عمالقة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "loads",
   "ar": "أحمال",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "containers",
   "ar": "حاويات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ripe",
   "ar": "ناضج",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "routes",
   "ar": "مسارات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "milking",
   "ar": "الحلب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sweeter",
   "ar": "أحلى",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "grain",
   "ar": "حبوب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "watching over",
   "ar": "بيراقب ويحرس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "barn",
   "ar": "حظيرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "carts",
   "ar": "عربات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "narrator",
   "ar": "راوي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "egrets",
   "ar": "أبو قردان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "raids",
   "ar": "هجمات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "beak",
   "ar": "منقار",
   "kind": "word",
   "art": {
    "img": "illustrated/beak.webp"
   }
  },
  {
   "text": "hoppers",
   "ar": "حشرات نطاطة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "bother",
   "ar": "يزعج",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "common sight",
   "ar": "منظر مألوف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pest",
   "ar": "حشرة ضارة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "elegant",
   "ar": "أنيق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The police dog is helping the officer today.",
   "ar": "كلب الشرطة بيساعد الضابط النهاردة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Water buffalo help farmers in the fields every day.",
   "ar": "الجاموس بيساعد الفلاحين في الحقول كل يوم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The pigeon is carrying a message now.",
   "ar": "الحمامة شايلة رسالة دلوقتي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Geckos eat insects at night.",
   "ar": "البراصي بتاكل الحشرات بالليل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Farmers are ploughing the field this morning.",
   "ar": "الفلاحين بيحرثوا الأرض الصبح ده.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The falcon is watching over the crops.",
   "ar": "الصقر بيراقب المحاصيل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Scarab beetles push balls of dung along the ground.",
   "ar": "خنافس الجعران بتدفع كور الزبل على الأرض.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u9l1": [
  {
   "text": "suitcase",
   "ar": "شنطة سفر",
   "kind": "word",
   "art": {
    "img": "illustrated/suitcase.webp"
   }
  },
  {
   "text": "pack",
   "ar": "يحزم",
   "kind": "word",
   "art": {
    "img": "illustrated/pack.webp"
   }
  },
  {
   "text": "travel",
   "ar": "يسافر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "crowded",
   "ar": "مزحوم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "citadel",
   "ar": "قلعة",
   "kind": "word",
   "art": {
    "img": "illustrated/citadel.webp"
   }
  },
  {
   "text": "beach",
   "ar": "شاطئ",
   "kind": "word",
   "art": {
    "img": "illustrated/beach.webp"
   }
  },
  {
   "text": "ticket",
   "ar": "تذكرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "abroad",
   "ar": "برّة البلد",
   "kind": "word",
   "art": {
    "img": "illustrated/abroad.webp"
   }
  },
  {
   "text": "tombs",
   "ar": "مقابر أثرية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ancient",
   "ar": "قديم",
   "kind": "word",
   "art": {
    "img": "illustrated/ancient.webp"
   }
  },
  {
   "text": "Nile cruise",
   "ar": "رحلة نيلية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sandcastles",
   "ar": "قلاع رمل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "temples",
   "ar": "معابد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "campsite",
   "ar": "مكان التخييم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "warm",
   "ar": "دافي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "campfire",
   "ar": "نار المخيم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "hike",
   "ar": "رحلة مشي طويلة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "trail",
   "ar": "مسار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I am going to pack my suitcase tonight.",
   "ar": "أنا هحزم شنطتي الليلة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We are going to travel abroad next summer.",
   "ar": "إحنا هنسافر برّة البلد الصيف الجاي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "She is going to build sandcastles on the beach.",
   "ar": "هي هتبني قلاع رمل على الشاطئ.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Are you going to visit the ancient tombs?",
   "ar": "إنت رايح تزور المقابر الأثرية؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They are not going to stay at the campsite.",
   "ar": "هما مش هيفضلوا في مكان التخييم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Where are you going to hike on the trail?",
   "ar": "إنت رايح تمشي فين على المسار؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u8l1": [
  {
   "text": "headache",
   "ar": "صداع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sore throat",
   "ar": "التهاب في الزور",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cough",
   "ar": "كحة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "stomachache",
   "ar": "وجع في البطن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "waiting room",
   "ar": "غرفة الانتظار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "examination room",
   "ar": "غرفة الكشف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "fever",
   "ar": "حرارة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "serious",
   "ar": "جدي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pharmacy",
   "ar": "صيدلية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "medicine",
   "ar": "دوا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "first aid kit",
   "ar": "شنطة إسعافات أولية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "accidents",
   "ar": "حوادث",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "bandages",
   "ar": "أربطة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "plasters",
   "ar": "لزقات جروح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "scissors",
   "ar": "مقص",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "permission",
   "ar": "إذن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "dangerous",
   "ar": "خطير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "treatment",
   "ar": "علاج",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "donate",
   "ar": "يتبرع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "receptionist",
   "ar": "موظف الاستقبال",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "check-in donations",
   "ar": "تسليم التبرعات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I have to see the doctor today.",
   "ar": "لازم أشوف الدكتور النهاردة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "She has to stay in the waiting room.",
   "ar": "هي لازم تقعد في غرفة الانتظار.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "You must take your medicine after food.",
   "ar": "لازم تاخد الدوا بعد الأكل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "You mustn't play with the scissors.",
   "ar": "ممنوع تلعب بالمقص.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The first aid kit has bandages and plasters.",
   "ar": "شنطة الإسعافات فيها أربطة ولزقات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Do we need permission to donate medicine?",
   "ar": "محتاجين إذن عشان نتبرع بالدوا؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u7l1": [
  {
   "text": "board games",
   "ar": "ألعاب اللوحة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cycling",
   "ar": "ركوب العجلة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "skating",
   "ar": "التزحلق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "painting",
   "ar": "الرسم بالألوان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "singing",
   "ar": "الغنا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "building puzzles",
   "ar": "تركيب البازل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "playing the piano",
   "ar": "العزف على البيانو",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "crafting with paper",
   "ar": "الشغل بالورق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "chores",
   "ar": "شغل البيت",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "hobby",
   "ar": "هواية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "talent show",
   "ar": "حفلة المواهب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "perform",
   "ar": "يقدّم عرض",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "arrangement",
   "ar": "ترتيب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "excitement",
   "ar": "حماس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "caring for",
   "ar": "الاهتمام بـ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "discussion",
   "ar": "مناقشة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "survey",
   "ar": "استبيان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I can play the piano, but I cannot skate.",
   "ar": "أنا بعرف أعزف بيانو، بس مش بعرف أتزحلق.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "She can build puzzles quickly.",
   "ar": "هي بتعرف تركّب البازل بسرعة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We did a survey about hobbies yesterday.",
   "ar": "إحنا عملنا استبيان عن الهوايات امبارح.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "My brother performs in the talent show every year.",
   "ar": "أخويا بيقدّم عرض في حفلة المواهب كل سنة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Can you do your chores and still have time for a hobby?",
   "ar": "تقدر تعمل شغل البيت ويبقى عندك وقت لهواية؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Caring for a pet is a hobby too.",
   "ar": "الاهتمام بحيوان أليف هواية كمان.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u6l1": [
  {
   "text": "hill",
   "ar": "تل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "valley",
   "ar": "وادي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "stream",
   "ar": "جدول مية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "breeze",
   "ar": "نسيم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "whisper",
   "ar": "يهمس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "stone",
   "ar": "حجر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "root",
   "ar": "جذر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "quietly",
   "ar": "بهدوء",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "answer back",
   "ar": "يرد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "listen",
   "ar": "يسمع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The hill whispers to the valley.",
   "ar": "التل بيهمس للوادي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "A cool breeze came from the stream.",
   "ar": "نسيم بارد جه من الجدول.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The roots hold the stones quietly.",
   "ar": "الجذور بتمسك الحجارة بهدوء.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Did the earth answer back?",
   "ar": "الأرض ردّت؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I listen to the breeze every morning.",
   "ar": "أنا بسمع النسيم كل صباح.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Why does the stream run quietly?",
   "ar": "ليه الجدول بيجري بهدوء؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u5l1": [
  {
   "text": "cotton",
   "ar": "قطن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "electricity",
   "ar": "كهربا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "fertile",
   "ar": "خصيب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cargo",
   "ar": "حمولة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "digger",
   "ar": "حفار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "give up",
   "ar": "يستسلم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cheerfully",
   "ar": "بمرح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "path",
   "ar": "طريق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "thick",
   "ar": "سميك",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "load",
   "ar": "يحمّل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The fertile land is better than the dry field.",
   "ar": "الأرض الخصبة أحسن من الأرض الناشفة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The digger is heavier than the tractor.",
   "ar": "الحفار أتقل من التراكتر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "They load the cargo cheerfully.",
   "ar": "هما بيحمّلوا الحمولة بمرح.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Do not give up when the path is thick with mud.",
   "ar": "متستسلمش لما الطريق يبقى مليان طين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Cotton is lighter than a load of cargo.",
   "ar": "القطن أخف من حمولة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Is electricity cheaper than water here?",
   "ar": "الكهربا أرخص من المية هنا؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u4l1": [
  {
   "text": "club",
   "ar": "نادي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "theme park",
   "ar": "مدينة ملاهي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "field",
   "ar": "ملعب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cottage",
   "ar": "بيت ريفي صغير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "community center",
   "ar": "مركز الحي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "barn",
   "ar": "حظيرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "main square",
   "ar": "الميدان الرئيسي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "neighborhood",
   "ar": "الحي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The club opens at six o'clock.",
   "ar": "النادي بيفتح الساعة ستة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We visit the theme park in July.",
   "ar": "إحنا بنزور مدينة الملاهي في يوليو.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The boys play on the field on Friday.",
   "ar": "الولاد بيلعبوا في الملعب يوم الجمعة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "There is a barn at the end of the path.",
   "ar": "في مخزن حصاد في آخر الطريق.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Our neighborhood is quieter than the main square.",
   "ar": "حيّنا أهدى من الميدان الرئيسي.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Is there a community center in your town?",
   "ar": "في مركز شباب في بلدك؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u3l1": [
  {
   "text": "storm",
   "ar": "عاصفة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "flood",
   "ar": "فيضان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "drought",
   "ar": "جفاف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "wildfire",
   "ar": "حريق في الغابة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "heatwave",
   "ar": "موجة حر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "safely",
   "ar": "بأمان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "peaceful",
   "ar": "هادي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "leaped",
   "ar": "نطّ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pond",
   "ar": "بركة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "well",
   "ar": "بئر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "flies",
   "ar": "بيطير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The storm came at night.",
   "ar": "العاصفة جت بالليل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "There was a flood in the village.",
   "ar": "كان في فيضان في القرية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Did the drought last a long time?",
   "ar": "الجفاف كمل وقت طويل؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We did not go out in the heatwave.",
   "ar": "إحنا مخرجناش في موجة الحر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The frog leaped into the pond and we watched safely.",
   "ar": "الضفدع نط في البركة وإحنا اتفرجنا بأمان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Why was the forest peaceful after the rain?",
   "ar": "ليه الغابة كانت هادية بعد المطر؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u2l1": [
  {
   "text": "fit",
   "ar": "لائق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "mental health",
   "ar": "الصحة النفسية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "stressed",
   "ar": "متوتر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "lungs",
   "ar": "الرئتين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "muscles",
   "ar": "العضلات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "organ",
   "ar": "عضو",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "blood vessels",
   "ar": "الأوعية الدموية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "fist",
   "ar": "قبضة اليد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "oxygen",
   "ar": "أكسجين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "nutrients",
   "ar": "عناصر غذائية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "a healthy habit",
   "ar": "عادة صحية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "rest",
   "ar": "يرتاح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "My heart is an organ in my chest.",
   "ar": "قلبي عضو في صدري.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The lungs take in oxygen.",
   "ar": "الرئتين بتاخد أكسجين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I have some healthy habits.",
   "ar": "عندي شوية عادات صحية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Do you have any nutrients in your lunch?",
   "ar": "عندك أي عناصر غذائية في غداك؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I am not stressed after I rest.",
   "ar": "أنا مش متوتر بعد ما أرتاح.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g5u1l1": [
  {
   "text": "crocodile",
   "ar": "تمساح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "hunt",
   "ar": "يصطاد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "water weeds",
   "ar": "حشائش المية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "insects",
   "ar": "حشرات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "trunk",
   "ar": "جذع الشجرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "crown",
   "ar": "تاج",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "care for",
   "ar": "يهتم بـ",
   "kind": "word",
   "art": {
    "img": "illustrated/care-for.webp"
   }
  },
  {
   "text": "selfish",
   "ar": "أناني",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "shade",
   "ar": "ظل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "branch",
   "ar": "فرع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "recipe",
   "ar": "وصفة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "flyer",
   "ar": "منشور",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The crocodile hunts in the river.",
   "ar": "التمساح بيصطاد في النهر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Insects live on the water weeds.",
   "ar": "الحشرات عايشة على حشائش المية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We always care for the animals.",
   "ar": "إحنا دايمًا بنهتم بالحيوانات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The tree gives us shade.",
   "ar": "الشجرة بتدينا ظل.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u11l1": [
  {
   "text": "water springs",
   "ar": "عيون مية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "tents",
   "ar": "خيام",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Bedouins",
   "ar": "بدو",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "traditional life",
   "ar": "حياة تقليدية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "spiritual site",
   "ar": "مكان روحاني",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "scuba diving",
   "ar": "غطس بالأسطوانات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "snorkeling",
   "ar": "سنوركل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "starfish",
   "ar": "نجمة بحر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "hiking",
   "ar": "مشي طويل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "horseback riding",
   "ar": "ركوب خيل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "corals",
   "ar": "مرجان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ferry",
   "ar": "معدية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "seagulls",
   "ar": "نوارس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Corniche",
   "ar": "الكورنيش",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Suez Canal",
   "ar": "قناة السويس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "breeze",
   "ar": "نسيم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "memorable",
   "ar": "مش هيتنسي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "You should visit the Corniche in the evening.",
   "ar": "لازم تزور الكورنيش بالليل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "You shouldn't throw rubbish in the sea.",
   "ar": "مينفعش ترمي زبالة في البحر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We saw starfish and corals.",
   "ar": "إحنا شوفنا نجوم البحر والشعاب المرجانية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The breeze on the ferry was memorable.",
   "ar": "النسيم في المعدية كان مش هيتنسي.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u10l1": [
  {
   "text": "exchange gifts",
   "ar": "يتبادلوا هدايا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "perform music",
   "ar": "يعزفوا موسيقى",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "play a game",
   "ar": "يلعبوا لعبة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "eat special food",
   "ar": "ياكلوا أكل مميز",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "socialize with friends",
   "ar": "يتجمعوا مع أصحابهم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "wear special clothes",
   "ar": "يلبسوا هدوم مميزة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "clap",
   "ar": "يسقّف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "take photos",
   "ar": "ياخدوا صور",
   "kind": "word",
   "art": {
    "img": "illustrated/take-photos.webp"
   }
  },
  {
   "text": "fireworks",
   "ar": "ألعاب نارية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "decorated",
   "ar": "متزيّن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "hung shiny ribbons",
   "ar": "علّقوا شرايط لامعة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cheerful",
   "ar": "مبسوط",
   "kind": "word",
   "art": {
    "img": "illustrated/cheerful.webp"
   }
  },
  {
   "text": "candles",
   "ar": "شموع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "wrapped the giveaways",
   "ar": "غلّفوا الهدايا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "guests",
   "ar": "ضيوف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "We exchange gifts with our friends.",
   "ar": "إحنا بنتبادل هدايا مع أصحابنا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The house is decorated.",
   "ar": "البيت متزيّن.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The guests are cheerful.",
   "ar": "الضيوف مبسوطين.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We take photos and watch the fireworks.",
   "ar": "إحنا بناخد صور وبنشوف الألعاب النارية.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u9l1": [
  {
   "text": "a carton of",
   "ar": "كرتونة من",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "a bar of",
   "ar": "قطعة (شوكولاتة)",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "a packet of",
   "ar": "كيس من",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "a bottle of",
   "ar": "إزازة من",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "a slice of",
   "ar": "شريحة من",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "a piece of",
   "ar": "حِتّة من",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "food packaging",
   "ar": "تغليف الأكل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "neighborhood",
   "ar": "حيّ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "vegetables",
   "ar": "خضار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "elderly lady",
   "ar": "ست كبيرة في السن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "climb the steps",
   "ar": "يطلع السلالم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "delivering",
   "ar": "بيوصّل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "promised",
   "ar": "وعدَ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "picnic",
   "ar": "فسحة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "healthy",
   "ar": "صحي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "share",
   "ar": "يشارك",
   "kind": "word",
   "art": {
    "img": "illustrated/share.webp"
   }
  },
  {
   "text": "dessert",
   "ar": "تحلية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "leftovers",
   "ar": "بواقي الأكل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "crunchy",
   "ar": "مقرمش",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I bought a carton of milk.",
   "ar": "أنا اشتريت كرتونة لبن.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "She ate a slice of cake.",
   "ar": "هي أكلت شريحة تورتة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We had a picnic in the park.",
   "ar": "إحنا عملنا فسحة في الحديقة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Don't waste the leftovers.",
   "ar": "مترميش بواقي الأكل.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u8l1": [
  {
   "text": "reuse",
   "ar": "يعيد استخدام",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "reduce",
   "ar": "يقلّل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "recycle",
   "ar": "يعيد تدوير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "planet",
   "ar": "كوكب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "go green",
   "ar": "يبقى صديق للبيئة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pollution",
   "ar": "تلوث",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "tote bag",
   "ar": "شنطة قماش",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "litter",
   "ar": "زبالة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "bin",
   "ar": "سلة زبالة",
   "kind": "word",
   "art": {
    "img": "illustrated/bin.webp"
   }
  },
  {
   "text": "surroundings",
   "ar": "المحيط",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "resources",
   "ar": "موارد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "run out",
   "ar": "يخلص",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "warm",
   "ar": "دافي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "wisely",
   "ar": "بحكمة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "We reuse old bottles.",
   "ar": "إحنا بنعيد استخدام الببرونة القديمة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We reduce the water we use.",
   "ar": "إحنا بنقلّل المية اللي بنستخدمها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Recycling helps our planet.",
   "ar": "إعادة التدوير بتساعد كوكبنا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Don't throw litter in the street.",
   "ar": "مترميش زبالة في الشارع.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u7l1": [
  {
   "text": "environment",
   "ar": "بيئة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "buildings",
   "ar": "مباني",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "city",
   "ar": "مدينة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "desert",
   "ar": "صحراء",
   "kind": "word",
   "art": {
    "img": "illustrated/desert.webp"
   }
  },
  {
   "text": "forest",
   "ar": "غابة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "oasis",
   "ar": "واحة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "river",
   "ar": "نهر",
   "kind": "word",
   "art": {
    "img": "illustrated/river.webp"
   }
  },
  {
   "text": "village",
   "ar": "قرية",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "wells",
   "ar": "آبار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "farmed",
   "ar": "زرعوا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "raised",
   "ar": "ربّوا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "realized",
   "ar": "أدركوا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "advantages",
   "ar": "مزايا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "challenges",
   "ar": "تحديات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "adapted",
   "ar": "اتأقلموا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "simply",
   "ar": "ببساطة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "fisherman",
   "ar": "صياد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sail",
   "ar": "شراع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "boat",
   "ar": "مركب",
   "kind": "word",
   "art": {
    "img": "illustrated/boat.webp"
   }
  },
  {
   "text": "riverbank",
   "ar": "ضفة النهر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "palm trees",
   "ar": "نخل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "My village is next to the river.",
   "ar": "قريتي جنب النهر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We farmed the land and raised animals.",
   "ar": "إحنا زرعنا الأرض وربّينا حيوانات.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People adapted to the desert.",
   "ar": "الناس اتأقلموا مع الصحرا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The fisherman sails his boat on the river.",
   "ar": "الصياد بيبحر بمركبه في النهر.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/boat.webp"
   }
  }
 ],
 "g4u6l1": [
  {
   "text": "dress",
   "ar": "فستان",
   "kind": "word",
   "art": {
    "img": "illustrated/dress.webp"
   }
  },
  {
   "text": "closet",
   "ar": "دولاب",
   "kind": "word"
  },
  {
   "text": "playground",
   "ar": "ملعب",
   "kind": "word"
  },
  {
   "text": "competition",
   "ar": "مسابقة",
   "kind": "word"
  },
  {
   "text": "drawings",
   "ar": "رسومات",
   "kind": "word"
  },
  {
   "text": "medal",
   "ar": "ميدالية",
   "kind": "word"
  },
  {
   "text": "sign",
   "ar": "لافتة",
   "kind": "word"
  },
  {
   "text": "letter",
   "ar": "جواب",
   "kind": "word"
  },
  {
   "text": "announce",
   "ar": "يعلن",
   "kind": "word"
  },
  {
   "text": "winner",
   "ar": "فايز",
   "kind": "word"
  },
  {
   "text": "notice",
   "ar": "يلاحظ",
   "kind": "word"
  },
  {
   "text": "apologize",
   "ar": "يعتذر",
   "kind": "word"
  },
  {
   "text": "Wanda says she has a hundred dresses.",
   "ar": "واندا بتقول عندها مية فستان.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The girls look at her drawings.",
   "ar": "البنات بيبصّوا على رسوماتها.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "He won a medal in the competition.",
   "ar": "هو كسب ميدالية في المسابقة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The carpenter uses a hammer and nails.",
   "ar": "النجار بيستخدم شاكوش ومسامير.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u5l1": [
  {
   "text": "doctor",
   "ar": "دكتور",
   "kind": "word",
   "art": {
    "img": "illustrated/doctor.webp"
   }
  },
  {
   "text": "nurse",
   "ar": "ممرضة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "teacher",
   "ar": "معلّم",
   "kind": "word",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  },
  {
   "text": "engineer",
   "ar": "مهندس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "firefighter",
   "ar": "رجل إطفاء",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "police officer",
   "ar": "شرطي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "design",
   "ar": "يصمّم",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "stop fires",
   "ar": "يطفّي الحرائق",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "save people",
   "ar": "ينقذ الناس",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "A doctor wears a white coat.",
   "ar": "الدكتور بيلبس بالطو أبيض.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "A nurse wears a white uniform and a cap.",
   "ar": "الممرضة بتلبس يونيفورم أبيض وطاقية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "A firefighter stops fires.",
   "ar": "رجل المطافي بيطفّي الحرائق.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "A police officer saves people.",
   "ar": "الشرطي بينقذ الناس.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u4l1": [
  {
   "text": "Pyramids",
   "ar": "أهرامات",
   "kind": "word",
   "art": {
    "img": "illustrated/pyramids.webp"
   }
  },
  {
   "text": "Nile River",
   "ar": "نهر النيل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Cairo Tower",
   "ar": "برج القاهرة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Siwa Oasis",
   "ar": "واحة سيوة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Egyptian Museum",
   "ar": "المتحف المصري",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Khan Al-Khalili Bazaar",
   "ar": "خان الخليلي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "treasures",
   "ar": "كنوز",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "tour guide",
   "ar": "مرشد سياحي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "tourists",
   "ar": "سائحين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "gifts",
   "ar": "هدايا",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "borrow",
   "ar": "يستعير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "post office",
   "ar": "مكتب بريد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The Siwa Oasis has lots of trees and water.",
   "ar": "واحة سيوة فيها شجر ومية كتير.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Nile River is a very long river in Egypt.",
   "ar": "نهر النيل نهر طويل جدًا في مصر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The Cairo Tower is very tall.",
   "ar": "برج القاهرة عالي جدًا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "People used giant stones to build the Pyramids.",
   "ar": "الناس بنت الأهرامات بحجارة ضخمة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u3l1": [
  {
   "text": "lion",
   "ar": "أسد",
   "kind": "word",
   "art": {
    "img": "illustrated/lion.webp"
   }
  },
  {
   "text": "monkey",
   "ar": "قرد",
   "kind": "word",
   "art": {
    "img": "illustrated/monkey.webp"
   }
  },
  {
   "text": "elephant",
   "ar": "فيل",
   "kind": "word",
   "art": {
    "img": "illustrated/elephant.webp"
   }
  },
  {
   "text": "giraffe",
   "ar": "زرافة",
   "kind": "word",
   "art": {
    "img": "illustrated/giraffe.webp"
   }
  },
  {
   "text": "zebra",
   "ar": "حمار وحشي",
   "kind": "word",
   "art": {
    "img": "illustrated/zebra.webp"
   }
  },
  {
   "text": "bear",
   "ar": "دب",
   "kind": "word",
   "art": {
    "img": "illustrated/bear.webp"
   }
  },
  {
   "text": "forest",
   "ar": "غابة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "park",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "guide",
   "ar": "مرشد",
   "kind": "word",
   "art": {
    "img": "illustrated/guide.webp"
   }
  },
  {
   "text": "vet",
   "ar": "طبيب بيطري",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "challenge",
   "ar": "تحدي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "owner",
   "ar": "صاحب",
   "kind": "word",
   "art": {
    "img": "illustrated/owner.webp"
   }
  },
  {
   "text": "safe",
   "ar": "آمن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "birds",
   "ar": "طيور",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "hunt",
   "ar": "يصطاد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "weak",
   "ar": "ضعيف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "catch",
   "ar": "يمسك",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "trick",
   "ar": "حيلة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "pretend",
   "ar": "يتظاهر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cave",
   "ar": "كهف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "The elephant has a long trunk.",
   "ar": "الفيل عنده خرطوم طويل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The zebra has a striped coat.",
   "ar": "الحمار الوحشي عنده جلد مخطط.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The bear has heavy fur.",
   "ar": "الدب عنده فرو تقيل.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Elephants need bigger spaces than monkeys.",
   "ar": "الأفيال محتاجة مساحات أكبر من القرود.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u2l1": [
  {
   "text": "collect",
   "ar": "يجمع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "plant",
   "ar": "يزرع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "clean",
   "ar": "ينضّف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "help",
   "ar": "يساعد",
   "kind": "word",
   "art": {
    "img": "illustrated/help.webp"
   }
  },
  {
   "text": "feed",
   "ar": "يغذّي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "volunteer",
   "ar": "يتطوّع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "community",
   "ar": "مجتمع",
   "kind": "word",
   "art": {
    "img": "illustrated/community.webp"
   }
  },
  {
   "text": "neighbor",
   "ar": "جار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "neighborhood",
   "ar": "حيّ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "solution",
   "ar": "حل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "trash bin",
   "ar": "سلة قمامة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "traffic",
   "ar": "مرور",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "culture",
   "ar": "ثقافة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "festival",
   "ar": "مهرجان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "harvest",
   "ar": "حصاد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "turban",
   "ar": "عمامة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "sugarcane",
   "ar": "قصب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Nubia",
   "ar": "النوبة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "train station",
   "ar": "محطة القطر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "history",
   "ar": "تاريخ",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I clean trash from the streets.",
   "ar": "أنا بنضّف الزبالة من الشوارع.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Do you plant trees?",
   "ar": "إنت بتزرع شجر؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I feed the dogs and cats.",
   "ar": "أنا بطعّم الكلاب والقطط.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "When we all help, we make our community great.",
   "ar": "لما كلنا نساعد، بنخلّي مجتمعنا أحسن.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g4u1l1": [
  {
   "text": "taste",
   "ar": "يتذوّق",
   "kind": "word",
   "art": {
    "img": "illustrated/taste.webp"
   }
  },
  {
   "text": "smell",
   "ar": "يشمّ",
   "kind": "word",
   "art": {
    "img": "illustrated/nose.webp"
   }
  },
  {
   "text": "see",
   "ar": "يشوف",
   "kind": "word",
   "art": {
    "img": "illustrated/eyes.webp"
   }
  },
  {
   "text": "hear",
   "ar": "يسمع",
   "kind": "word",
   "art": {
    "img": "illustrated/ears.webp"
   }
  },
  {
   "text": "touch",
   "ar": "يلمس",
   "kind": "word",
   "art": {
    "img": "illustrated/hand.webp"
   }
  },
  {
   "text": "senses",
   "ar": "حواس",
   "kind": "word",
   "art": {
    "img": "illustrated/senses.webp"
   }
  },
  {
   "text": "energy",
   "ar": "طاقة",
   "kind": "word",
   "art": {
    "img": "illustrated/energy.webp"
   }
  },
  {
   "text": "habits",
   "ar": "عادات",
   "kind": "word",
   "art": {
    "img": "illustrated/habits.webp"
   }
  },
  {
   "text": "share",
   "ar": "يشارك",
   "kind": "word",
   "art": {
    "img": "illustrated/share.webp"
   }
  },
  {
   "text": "owner",
   "ar": "صاحب",
   "kind": "word",
   "art": {
    "img": "illustrated/owner.webp"
   }
  },
  {
   "text": "greedy",
   "ar": "طمّاع",
   "kind": "word",
   "art": {
    "img": "illustrated/greedy.webp"
   }
  },
  {
   "text": "coin",
   "ar": "عملة معدنية",
   "kind": "word",
   "art": {
    "img": "illustrated/coin.webp"
   }
  },
  {
   "text": "jingling",
   "ar": "رنّة",
   "kind": "word",
   "art": {
    "img": "illustrated/jingling.webp"
   }
  },
  {
   "text": "I see with my eyes.",
   "ar": "أنا بشوف بعيني.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/eyes.webp"
   }
  },
  {
   "text": "I hear with my ears.",
   "ar": "أنا بسمع بوداني.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/ears.webp"
   }
  },
  {
   "text": "I taste with my tongue.",
   "ar": "أنا بتذوّق بلساني.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/taste.webp"
   }
  }
 ],
 "g3u7l1": [
  {
   "text": "safety",
   "ar": "أمان",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "dangerous",
   "ar": "خطير",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "safe",
   "ar": "آمن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "careful",
   "ar": "حذر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "helmet",
   "ar": "خوذة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "street",
   "ar": "شارع",
   "kind": "word",
   "art": {
    "img": "illustrated/street.webp"
   }
  },
  {
   "text": "signs",
   "ar": "علامات",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "rules",
   "ar": "قواعد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Stop! Don't touch.",
   "ar": "قف! متلمسش.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Wear your helmet.",
   "ar": "لبس الخوذة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g3u8l1": [
  {
   "text": "healthy",
   "ar": "صحي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "unhealthy",
   "ar": "غير صحي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "vegetables",
   "ar": "خضار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "fruit",
   "ar": "فاكهة",
   "kind": "word",
   "art": {
    "img": "illustrated/fruit.webp"
   }
  },
  {
   "text": "bread",
   "ar": "عيش",
   "kind": "word",
   "art": {
    "img": "illustrated/bread.webp"
   }
  },
  {
   "text": "milk",
   "ar": "لبن",
   "kind": "word",
   "art": {
    "img": "illustrated/milk.webp"
   }
  },
  {
   "text": "water",
   "ar": "مياه",
   "kind": "word",
   "art": {
    "img": "illustrated/water.webp"
   }
  },
  {
   "text": "exercise",
   "ar": "تمرين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "Vegetables are healthy.",
   "ar": "الخضار صحية.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I drink water every day.",
   "ar": "بشرب مياه كل يوم.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/water.webp"
   }
  }
 ],
 "g3u9l1": [
  {
   "text": "hero",
   "ar": "بطل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "brave",
   "ar": "شجاع",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "kind",
   "ar": "طيب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "strong",
   "ar": "قوي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "helpful",
   "ar": "متعاون",
   "kind": "word",
   "art": {
    "img": "illustrated/helpful.webp"
   }
  },
  {
   "text": "policeman",
   "ar": "شرطي",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "doctor",
   "ar": "دكتور",
   "kind": "word",
   "art": {
    "img": "illustrated/doctor.webp"
   }
  },
  {
   "text": "teacher",
   "ar": "معلّم",
   "kind": "word",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  },
  {
   "text": "The doctor helps people.",
   "ar": "الدكتور بيساعد الناس.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "My teacher is kind.",
   "ar": "معلّمي طيب.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  }
 ],
 "g3u10l1": [
  {
   "text": "computer",
   "ar": "كمبيوتر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "tablet",
   "ar": "تابلت",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "phone",
   "ar": "تليفون",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "robot",
   "ar": "روبوت",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "screen",
   "ar": "شاشة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "keyboard",
   "ar": "كيبورد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "password",
   "ar": "باسورد",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "camera",
   "ar": "كاميرا",
   "kind": "word",
   "art": {
    "img": "illustrated/camera.webp"
   }
  },
  {
   "text": "I use the computer at school.",
   "ar": "بستخدم الكمبيوتر في المدرسة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "Keep your password safe.",
   "ar": "خلي الباسورد بتاعك آمن.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g3u11l1": [
  {
   "text": "habitat",
   "ar": "موطن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "forest",
   "ar": "غابة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "ocean",
   "ar": "محيط",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "desert",
   "ar": "صحراء",
   "kind": "word",
   "art": {
    "img": "illustrated/desert.webp"
   }
  },
  {
   "text": "lion",
   "ar": "أسد",
   "kind": "word",
   "art": {
    "img": "illustrated/lion.webp"
   }
  },
  {
   "text": "elephant",
   "ar": "فيل",
   "kind": "word",
   "art": {
    "img": "illustrated/elephant.webp"
   }
  },
  {
   "text": "monkey",
   "ar": "قرد",
   "kind": "word",
   "art": {
    "img": "illustrated/monkey.webp"
   }
  },
  {
   "text": "bird",
   "ar": "طير",
   "kind": "word",
   "art": {
    "img": "illustrated/bird.webp"
   }
  },
  {
   "text": "The lion lives in the forest.",
   "ar": "الأسد بيعيش في الغابة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/lion.webp"
   }
  },
  {
   "text": "We protect nature.",
   "ar": "إحنا بنحمي الطبيعة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g3u12l1": [
  {
   "text": "honest",
   "ar": "أمين",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "truth",
   "ar": "الحقيقة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "cheating",
   "ar": "غش",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "choice",
   "ar": "اختيار",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "nervous",
   "ar": "متوتر",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "backpack",
   "ar": "شنطة",
   "kind": "word",
   "art": {
    "img": "illustrated/schoolbag.webp"
   }
  },
  {
   "text": "I tell the truth.",
   "ar": "بقول الحقيقة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "That is the honest choice.",
   "ar": "ده الاختيار الأمين.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g3u1l1": [
  {
   "text": "hello",
   "ar": "أهلًا",
   "kind": "word",
   "art": {
    "img": "illustrated/wave-hello.webp"
   }
  },
  {
   "text": "goodbye",
   "ar": "مع السلامة",
   "kind": "word",
   "art": {
    "img": "illustrated/goodbye.webp"
   }
  },
  {
   "text": "good morning",
   "ar": "صباح الخير",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "see you later",
   "ar": "أشوفك بعدين",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "nice to meet you",
   "ar": "تشرّفت بمعرفتك",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "thank you",
   "ar": "شكرًا",
   "kind": "sentence",
   "art": {
    "img": "illustrated/thanks.webp"
   }
  },
  {
   "text": "How are you?",
   "ar": "إزي حالك؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I'm fine, thank you.",
   "ar": "أنا بخير، شكرًا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/thanks.webp"
   }
  }
 ],
 "g3u2l1": [
  {
   "text": "father",
   "ar": "أب",
   "kind": "word",
   "art": {
    "img": "illustrated/father.webp"
   }
  },
  {
   "text": "mother",
   "ar": "أم",
   "kind": "word",
   "art": {
    "img": "illustrated/mother.webp"
   }
  },
  {
   "text": "brother",
   "ar": "أخ",
   "kind": "word",
   "art": {
    "img": "illustrated/brother.webp"
   }
  },
  {
   "text": "sister",
   "ar": "أخت",
   "kind": "word",
   "art": {
    "img": "illustrated/sister.webp"
   }
  },
  {
   "text": "grandmother",
   "ar": "جدّة",
   "kind": "word",
   "art": {
    "img": "illustrated/grandmother.webp"
   }
  },
  {
   "text": "grandfather",
   "ar": "جدّ",
   "kind": "word",
   "art": {
    "img": "illustrated/grandfather.webp"
   }
  },
  {
   "text": "teacher",
   "ar": "معلّم",
   "kind": "word",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  },
  {
   "text": "doctor",
   "ar": "دكتور",
   "kind": "word",
   "art": {
    "img": "illustrated/doctor.webp"
   }
  },
  {
   "text": "aunt",
   "ar": "عمة",
   "kind": "word",
   "art": {
    "img": "illustrated/aunt.webp"
   }
  },
  {
   "text": "cousin",
   "ar": "ابن عم",
   "kind": "word",
   "art": {
    "img": "illustrated/cousin.webp"
   }
  },
  {
   "text": "uncle",
   "ar": "عم",
   "kind": "word",
   "art": {
    "img": "illustrated/uncle.webp"
   }
  },
  {
   "text": "baker",
   "ar": "خبّاز",
   "kind": "word",
   "art": {
    "img": "illustrated/baker.webp"
   }
  },
  {
   "text": "farmer",
   "ar": "فلاح",
   "kind": "word",
   "art": {
    "img": "illustrated/farmer.webp"
   }
  },
  {
   "text": "pilot",
   "ar": "طيّار",
   "kind": "word",
   "art": {
    "img": "illustrated/pilot.webp"
   }
  },
  {
   "text": "This is my brother.",
   "ar": "ده أخويا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/brother.webp"
   }
  },
  {
   "text": "My mother is a teacher.",
   "ar": "ماما معلّمة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  }
 ],
 "g3u3l1": [
  {
   "text": "house",
   "ar": "بيت",
   "kind": "word",
   "art": {
    "img": "illustrated/house.webp"
   }
  },
  {
   "text": "park",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "library",
   "ar": "مكتبة",
   "kind": "word",
   "art": {
    "img": "illustrated/library.webp"
   }
  },
  {
   "text": "supermarket",
   "ar": "سوبر ماركت",
   "kind": "word",
   "art": {
    "img": "illustrated/supermarket-g3.webp"
   }
  },
  {
   "text": "museum",
   "ar": "متحف",
   "kind": "word",
   "art": {
    "img": "illustrated/museum.webp"
   }
  },
  {
   "text": "train station",
   "ar": "محطة القطر",
   "kind": "word",
   "art": {
    "img": "illustrated/train-station-g3.webp"
   }
  },
  {
   "text": "Let's go to the park.",
   "ar": "يلا نروح الجنينة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "The library is big.",
   "ar": "المكتبة كبيرة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/library.webp"
   }
  }
 ],
 "g3u4l1": [
  {
   "text": "happy",
   "ar": "مبسوط",
   "kind": "word",
   "art": {
    "img": "illustrated/happy-g3.webp"
   }
  },
  {
   "text": "sad",
   "ar": "زعلان",
   "kind": "word",
   "art": {
    "img": "illustrated/sad-g3.webp"
   }
  },
  {
   "text": "tired",
   "ar": "تعبان",
   "kind": "word",
   "art": {
    "img": "illustrated/tired-g3.webp"
   }
  },
  {
   "text": "excited",
   "ar": "متحمّس",
   "kind": "word",
   "art": {
    "img": "illustrated/excited-g3.webp"
   }
  },
  {
   "text": "scared",
   "ar": "خايف",
   "kind": "word",
   "art": {
    "img": "illustrated/scared-g3.webp"
   }
  },
  {
   "text": "angry",
   "ar": "غضبان",
   "kind": "word",
   "art": {
    "img": "illustrated/angry-g3.webp"
   }
  },
  {
   "text": "bored",
   "ar": "زهقان",
   "kind": "word",
   "art": {
    "img": "illustrated/bored-g3.webp"
   }
  },
  {
   "text": "I am happy.",
   "ar": "أنا مبسوط.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/happy-g3.webp"
   }
  },
  {
   "text": "The story is funny.",
   "ar": "الحكاية مضحكة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g3u5l1": [
  {
   "text": "share",
   "ar": "يشارك",
   "kind": "word",
   "art": {
    "img": "illustrated/share-g3.webp"
   }
  },
  {
   "text": "care",
   "ar": "يهتم",
   "kind": "word",
   "art": {
    "img": "illustrated/care.webp"
   }
  },
  {
   "text": "help",
   "ar": "يساعد",
   "kind": "word",
   "art": {
    "img": "illustrated/giving-hands.webp"
   }
  },
  {
   "text": "cheer",
   "ar": "يشجّع",
   "kind": "word",
   "art": {
    "img": "illustrated/cheer.webp"
   }
  },
  {
   "text": "plant",
   "ar": "يزرع",
   "kind": "word",
   "art": {
    "img": "illustrated/plant.webp"
   }
  },
  {
   "text": "tidy up",
   "ar": "يرتّب",
   "kind": "word",
   "art": {
    "img": "illustrated/tidy-up.webp"
   }
  },
  {
   "text": "Let's tidy up together.",
   "ar": "يلا نرتّب مع بعض.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We share the toys.",
   "ar": "إحنا بنشارك اللعب.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g3u6l1": [
  {
   "text": "goal",
   "ar": "هدف",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "try",
   "ar": "يحاول",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "plan",
   "ar": "خطة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "practice",
   "ar": "تدريب",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "success",
   "ar": "نجاح",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "celebrate",
   "ar": "يحتفل",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "I try again.",
   "ar": "بحاول تاني.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We celebrate success.",
   "ar": "إحنا بنحتفل بالنجاح.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g1u7l1": [
  {
   "text": "Saturday",
   "ar": "السبت",
   "kind": "word",
   "art": {
    "img": "illustrated/saturday.webp"
   }
  },
  {
   "text": "Sunday",
   "ar": "الحد",
   "kind": "word",
   "art": {
    "img": "illustrated/sunday.webp"
   }
  },
  {
   "text": "Monday",
   "ar": "الاتنين",
   "kind": "word",
   "art": {
    "img": "illustrated/monday.webp"
   }
  },
  {
   "text": "Tuesday",
   "ar": "التلات",
   "kind": "word",
   "art": {
    "img": "illustrated/tuesday.webp"
   }
  },
  {
   "text": "Wednesday",
   "ar": "الأربع",
   "kind": "word",
   "art": {
    "img": "illustrated/wednesday.webp"
   }
  },
  {
   "text": "Thursday",
   "ar": "الخميس",
   "kind": "word",
   "art": {
    "img": "illustrated/thursday.webp"
   }
  },
  {
   "text": "Friday",
   "ar": "الجمعة",
   "kind": "word",
   "art": {
    "img": "illustrated/friday.webp"
   }
  },
  {
   "text": "breakfast",
   "ar": "فطار",
   "kind": "word",
   "art": {
    "img": "illustrated/have-breakfast.webp"
   }
  },
  {
   "text": "What day is it today?",
   "ar": "النهارده يوم إيه؟",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I eat bread and eggs.",
   "ar": "بأكل عيش وبيض.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bread.webp"
   }
  }
 ],
 "g1u8l1": [
  {
   "text": "happy",
   "ar": "مبسوط",
   "kind": "word",
   "art": {
    "img": "illustrated/happy.webp"
   }
  },
  {
   "text": "sad",
   "ar": "زعلان",
   "kind": "word",
   "art": {
    "img": "illustrated/sad.webp"
   }
  },
  {
   "text": "tired",
   "ar": "تعبان",
   "kind": "word",
   "art": {
    "img": "illustrated/tired.webp"
   }
  },
  {
   "text": "hot",
   "ar": "سخنان",
   "kind": "word",
   "art": {
    "img": "illustrated/hot.webp"
   }
  },
  {
   "text": "cold",
   "ar": "بردان",
   "kind": "word",
   "art": {
    "img": "illustrated/cold.webp"
   }
  },
  {
   "text": "hungry",
   "ar": "جعان",
   "kind": "word",
   "art": {
    "img": "illustrated/hungry.webp"
   }
  },
  {
   "text": "I am happy.",
   "ar": "أنا مبسوط.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/happy.webp"
   }
  },
  {
   "text": "How do you feel?",
   "ar": "حاسس بإيه؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/sad.webp"
   }
  }
 ],
 "g1u9l1": [
  {
   "text": "spring",
   "ar": "الربيع",
   "kind": "word",
   "art": {
    "img": "illustrated/spring.webp"
   }
  },
  {
   "text": "summer",
   "ar": "الصيف",
   "kind": "word",
   "art": {
    "img": "illustrated/summer.webp"
   }
  },
  {
   "text": "fall",
   "ar": "الخريف",
   "kind": "word",
   "art": {
    "img": "illustrated/fall.webp"
   }
  },
  {
   "text": "winter",
   "ar": "الشتا",
   "kind": "word",
   "art": {
    "img": "illustrated/winter.webp"
   }
  },
  {
   "text": "sunny",
   "ar": "مشمس",
   "kind": "word",
   "art": {
    "img": "illustrated/sunny.webp"
   }
  },
  {
   "text": "windy",
   "ar": "فيه هوا",
   "kind": "word",
   "art": {
    "img": "illustrated/windy.webp"
   }
  },
  {
   "text": "rainy",
   "ar": "بتمطر",
   "kind": "word",
   "art": {
    "img": "illustrated/rainy.webp"
   }
  },
  {
   "text": "cloudy",
   "ar": "مغيّم",
   "kind": "word",
   "art": {
    "img": "illustrated/cloudy.webp"
   }
  },
  {
   "text": "What's the weather like in summer?",
   "ar": "الجو في الصيف عامل إيه؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/sunny.webp"
   }
  },
  {
   "text": "When is your birthday?",
   "ar": "عيد ميلادك إمتى؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/birthday-cake.webp"
   }
  }
 ],
 "g1u10l1": [
  {
   "text": "bedroom",
   "ar": "أوضة النوم",
   "kind": "word",
   "art": {
    "img": "illustrated/bedroom.webp"
   }
  },
  {
   "text": "bathroom",
   "ar": "حمّام",
   "kind": "word",
   "art": {
    "img": "illustrated/bathroom.webp"
   }
  },
  {
   "text": "kitchen",
   "ar": "مطبخ",
   "kind": "word",
   "art": {
    "img": "illustrated/kitchen.webp"
   }
  },
  {
   "text": "living room",
   "ar": "أوضة القعدة",
   "kind": "word",
   "art": {
    "img": "illustrated/living-room.webp"
   }
  },
  {
   "text": "bed",
   "ar": "سرير",
   "kind": "word",
   "art": {
    "img": "illustrated/bed.webp"
   }
  },
  {
   "text": "fridge",
   "ar": "تلاجة",
   "kind": "word",
   "art": {
    "img": "illustrated/fridge.webp"
   }
  },
  {
   "text": "This is the living room.",
   "ar": "دي أوضة القعدة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/living-room.webp"
   }
  },
  {
   "text": "I sleep in the bedroom.",
   "ar": "أنا بنام في أوضة النوم.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bedroom.webp"
   }
  }
 ],
 "g1u11l1": [
  {
   "text": "hospital",
   "ar": "مستشفى",
   "kind": "word",
   "art": {
    "img": "illustrated/hospital.webp"
   }
  },
  {
   "text": "school",
   "ar": "مدرسة",
   "kind": "word",
   "art": {
    "img": "illustrated/school.webp"
   }
  },
  {
   "text": "shop",
   "ar": "دكان",
   "kind": "word",
   "art": {
    "img": "illustrated/shop.webp"
   }
  },
  {
   "text": "street",
   "ar": "شارع",
   "kind": "word",
   "art": {
    "img": "illustrated/street.webp"
   }
  },
  {
   "text": "car",
   "ar": "عربية",
   "kind": "word",
   "art": {
    "img": "illustrated/car.webp"
   }
  },
  {
   "text": "bus",
   "ar": "أتوبيس",
   "kind": "word",
   "art": {
    "img": "illustrated/bus.webp"
   }
  },
  {
   "text": "park",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "Where do you go when you're sick?",
   "ar": "بتروح فين لما تكون تعبان؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/hospital.webp"
   }
  },
  {
   "text": "I see a truck.",
   "ar": "شايف عربية نقل.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g1u12l1": [
  {
   "text": "sunny",
   "ar": "مشمس",
   "kind": "word",
   "art": {
    "img": "illustrated/sunny.webp"
   }
  },
  {
   "text": "park",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "apple",
   "ar": "تفاحة",
   "kind": "word",
   "art": {
    "img": "illustrated/apple.webp"
   }
  },
  {
   "text": "happy",
   "ar": "مبسوط",
   "kind": "word",
   "art": {
    "img": "illustrated/happy.webp"
   }
  },
  {
   "text": "sad",
   "ar": "زعلان",
   "kind": "word",
   "art": {
    "img": "illustrated/sad.webp"
   }
  },
  {
   "text": "smile",
   "ar": "يبتسم",
   "kind": "word",
   "art": {
    "img": "illustrated/smile.webp"
   }
  },
  {
   "text": "friend",
   "ar": "صاحب",
   "kind": "word",
   "art": {
    "img": "illustrated/friend.webp"
   }
  },
  {
   "text": "This is my friend.",
   "ar": "ده صاحبي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/family.webp"
   }
  },
  {
   "text": "We are happy.",
   "ar": "إحنا مبسوطين.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/happy.webp"
   }
  }
 ],
 "g1u2l1": [
  {
   "text": "red",
   "ar": "أحمر",
   "kind": "word",
   "art": {
    "swatch": "#e74f58"
   }
  },
  {
   "text": "blue",
   "ar": "أزرق",
   "kind": "word",
   "art": {
    "swatch": "#3887dc"
   }
  },
  {
   "text": "green",
   "ar": "أخضر",
   "kind": "word",
   "art": {
    "swatch": "#35945d"
   }
  },
  {
   "text": "yellow",
   "ar": "أصفر",
   "kind": "word",
   "art": {
    "swatch": "#f4ca47"
   }
  },
  {
   "text": "circle",
   "ar": "دايرة",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><circle cx='160' cy='170' r='96' fill='#e74f58'/>"
   }
  },
  {
   "text": "square",
   "ar": "مربع",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><rect x='66' y='76' width='188' height='188' rx='12' fill='#3887dc'/>"
   }
  },
  {
   "text": "triangle",
   "ar": "مثلث",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><path d='M160 64 276 268H44z' fill='#35945d'/>"
   }
  },
  {
   "text": "bird",
   "ar": "طير",
   "kind": "word",
   "art": {
    "img": "illustrated/bird.webp"
   }
  },
  {
   "text": "The grass is green.",
   "ar": "النجيلة خضرا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "The sky is blue.",
   "ar": "السماء زرقا.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "This is a circle.",
   "ar": "دي دايرة.",
   "kind": "sentence",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><circle cx='160' cy='170' r='96' fill='#e74f58'/>"
   }
  }
 ],
 "g1u3l1": [
  {
   "text": "mother",
   "ar": "أم",
   "kind": "word",
   "art": {
    "img": "illustrated/mother.webp"
   }
  },
  {
   "text": "father",
   "ar": "أب",
   "kind": "word",
   "art": {
    "img": "illustrated/father.webp"
   }
  },
  {
   "text": "sister",
   "ar": "أخت",
   "kind": "word",
   "art": {
    "img": "illustrated/sister.webp"
   }
  },
  {
   "text": "brother",
   "ar": "أخ",
   "kind": "word",
   "art": {
    "img": "illustrated/brother.webp"
   }
  },
  {
   "text": "grandmother",
   "ar": "جدّة",
   "kind": "word",
   "art": {
    "img": "illustrated/grandmother.webp"
   }
  },
  {
   "text": "grandfather",
   "ar": "جدّ",
   "kind": "word",
   "art": {
    "img": "illustrated/grandfather.webp"
   }
  },
  {
   "text": "family",
   "ar": "أسرة",
   "kind": "word",
   "art": {
    "img": "illustrated/family.webp"
   }
  },
  {
   "text": "Who's this?",
   "ar": "ده مين؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/family.webp"
   }
  },
  {
   "text": "This is my father.",
   "ar": "ده بابا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/father.webp"
   }
  },
  {
   "text": "I have 1 brother.",
   "ar": "عندي أخ واحد.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/brother.webp"
   }
  }
 ],
 "g1u4l1": [
  {
   "text": "head",
   "ar": "راس",
   "kind": "word",
   "art": {
    "img": "illustrated/head.webp"
   }
  },
  {
   "text": "eyes",
   "ar": "عيون",
   "kind": "word",
   "art": {
    "img": "illustrated/eyes.webp"
   }
  },
  {
   "text": "ears",
   "ar": "ودان",
   "kind": "word",
   "art": {
    "img": "illustrated/ears.webp"
   }
  },
  {
   "text": "nose",
   "ar": "مناخير",
   "kind": "word",
   "art": {
    "img": "illustrated/nose.webp"
   }
  },
  {
   "text": "mouth",
   "ar": "بقّ",
   "kind": "word",
   "art": {
    "img": "illustrated/mouth.webp"
   }
  },
  {
   "text": "hand",
   "ar": "إيد",
   "kind": "word",
   "art": {
    "img": "illustrated/hand.webp"
   }
  },
  {
   "text": "leg",
   "ar": "رجل",
   "kind": "word",
   "art": {
    "img": "illustrated/leg.webp"
   }
  },
  {
   "text": "foot",
   "ar": "قدم",
   "kind": "word",
   "art": {
    "img": "illustrated/foot.webp"
   }
  },
  {
   "text": "I have 2 eyes.",
   "ar": "عندي عينين.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/eyes.webp"
   }
  },
  {
   "text": "I can see with my eyes.",
   "ar": "أنا بشوف بعيني.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/eyes.webp"
   }
  },
  {
   "text": "I can hear with my ears.",
   "ar": "أنا بسمع بوداني.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/ears.webp"
   }
  }
 ],
 "g1u5l1": [
  {
   "text": "farm",
   "ar": "مزرعة",
   "kind": "word",
   "art": {
    "img": "illustrated/farm.webp"
   }
  },
  {
   "text": "cow",
   "ar": "بقرة",
   "kind": "word",
   "art": {
    "img": "illustrated/cow.webp"
   }
  },
  {
   "text": "duck",
   "ar": "بطة",
   "kind": "word",
   "art": {
    "img": "illustrated/duck.webp"
   }
  },
  {
   "text": "chicken",
   "ar": "فرخة",
   "kind": "word",
   "art": {
    "img": "illustrated/chicken.webp"
   }
  },
  {
   "text": "milk",
   "ar": "لبن",
   "kind": "word",
   "art": {
    "img": "illustrated/milk.webp"
   }
  },
  {
   "text": "cheese",
   "ar": "جبنة",
   "kind": "word",
   "art": {
    "img": "illustrated/cheese.webp"
   }
  },
  {
   "text": "The cow gives us milk.",
   "ar": "البقرة بتدينا لبن.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/milk.webp"
   }
  },
  {
   "text": "The cow is big.",
   "ar": "البقرة كبيرة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g1u6l1": [
  {
   "text": "bird",
   "ar": "طير",
   "kind": "word",
   "art": {
    "img": "illustrated/bird.webp"
   }
  },
  {
   "text": "lion",
   "ar": "أسد",
   "kind": "word",
   "art": {
    "img": "illustrated/lion.webp"
   }
  },
  {
   "text": "elephant",
   "ar": "فيل",
   "kind": "word",
   "art": {
    "img": "illustrated/elephant.webp"
   }
  },
  {
   "text": "monkey",
   "ar": "قرد",
   "kind": "word",
   "art": {
    "img": "illustrated/monkey.webp"
   }
  },
  {
   "text": "giraffe",
   "ar": "زرافة",
   "kind": "word",
   "art": {
    "img": "illustrated/giraffe.webp"
   }
  },
  {
   "text": "snake",
   "ar": "تعبان",
   "kind": "word",
   "art": {
    "img": "illustrated/snake.webp"
   }
  },
  {
   "text": "The lion has 4 legs.",
   "ar": "الأسد عنده أربع رجلين.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/lion.webp"
   }
  },
  {
   "text": "The bird is in the cage.",
   "ar": "الطير في القفص.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bird.webp"
   }
  }
 ],
 "g2u7l1": [
  {
   "text": "park",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "tree",
   "ar": "شجرة",
   "kind": "word",
   "art": {
    "img": "illustrated/tree.webp"
   }
  },
  {
   "text": "grass",
   "ar": "نجيلة",
   "kind": "word",
   "art": {
    "img": "illustrated/grass.webp"
   }
  },
  {
   "text": "river",
   "ar": "نهر",
   "kind": "word",
   "art": {
    "img": "illustrated/river.webp"
   }
  },
  {
   "text": "flower",
   "ar": "زهرة",
   "kind": "word",
   "art": {
    "img": "illustrated/flower.webp"
   }
  },
  {
   "text": "bench",
   "ar": "دكّة",
   "kind": "word",
   "art": {
    "img": "illustrated/bench.webp"
   }
  },
  {
   "text": "bin",
   "ar": "سلة زبالة",
   "kind": "word",
   "art": {
    "img": "illustrated/bin.webp"
   }
  },
  {
   "text": "rubbish",
   "ar": "زبالة",
   "kind": "word",
   "art": {
    "img": "illustrated/rubbish.webp"
   }
  },
  {
   "text": "There is a park in my city.",
   "ar": "في جنينة في مدينتي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "There is a bin.",
   "ar": "في سلة زبالة.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "We must keep it clean.",
   "ar": "لازم نحافظ عليها نضيفة.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g2u8l1": [
  {
   "text": "ruler",
   "ar": "مسطرة",
   "kind": "word",
   "art": {
    "img": "illustrated/ruler.webp"
   }
  },
  {
   "text": "bag",
   "ar": "شنطة",
   "kind": "word",
   "art": {
    "img": "illustrated/schoolbag.webp"
   }
  },
  {
   "text": "pen",
   "ar": "قلم",
   "kind": "word",
   "art": {
    "img": "illustrated/pen.webp"
   }
  },
  {
   "text": "book",
   "ar": "كتاب",
   "kind": "word",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "shoes",
   "ar": "جزمة",
   "kind": "word",
   "art": {
    "img": "illustrated/shoes.webp"
   }
  },
  {
   "text": "shop",
   "ar": "دكان",
   "kind": "word",
   "art": {
    "img": "illustrated/shop.webp"
   }
  },
  {
   "text": "shelf",
   "ar": "رف",
   "kind": "word",
   "art": {
    "img": "illustrated/shelf.webp"
   }
  },
  {
   "text": "There are books on the shelf.",
   "ar": "في كتب على الرف.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "There is a ruler in my bag.",
   "ar": "في مسطرة في شنطتي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/ruler.webp"
   }
  }
 ],
 "g2u9l1": [
  {
   "text": "football",
   "ar": "كورة قدم",
   "kind": "word",
   "art": {
    "img": "illustrated/football.webp"
   }
  },
  {
   "text": "basketball",
   "ar": "كرة سلة",
   "kind": "word",
   "art": {
    "img": "illustrated/basketball.webp"
   }
  },
  {
   "text": "tennis",
   "ar": "تنس",
   "kind": "word",
   "art": {
    "img": "illustrated/tennis.webp"
   }
  },
  {
   "text": "swimming",
   "ar": "سباحة",
   "kind": "word",
   "art": {
    "img": "illustrated/swim.webp"
   }
  },
  {
   "text": "running",
   "ar": "جري",
   "kind": "word",
   "art": {
    "img": "illustrated/run.webp"
   }
  },
  {
   "text": "racket",
   "ar": "مضرب",
   "kind": "word",
   "art": {
    "img": "illustrated/racket.webp"
   }
  },
  {
   "text": "ball",
   "ar": "كورة",
   "kind": "word",
   "art": {
    "img": "illustrated/ball.webp"
   }
  },
  {
   "text": "goal",
   "ar": "هدف",
   "kind": "word",
   "art": {
    "img": "illustrated/goal.webp"
   }
  },
  {
   "text": "I play football.",
   "ar": "أنا بلعب كورة قدم.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "How many players are there?",
   "ar": "في كام لاعب؟",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g2u10l1": [
  {
   "text": "car",
   "ar": "عربية",
   "kind": "word",
   "art": {
    "img": "illustrated/car.webp"
   }
  },
  {
   "text": "taxi",
   "ar": "تاكسي",
   "kind": "word"
  },
  {
   "text": "bicycle",
   "ar": "عجلة",
   "kind": "word",
   "art": {
    "img": "illustrated/bike.webp"
   }
  },
  {
   "text": "plane",
   "ar": "طيارة",
   "kind": "word"
  },
  {
   "text": "motorcycle",
   "ar": "موتوسكيل",
   "kind": "word"
  },
  {
   "text": "walk",
   "ar": "يمشي",
   "kind": "word",
   "art": {
    "img": "illustrated/walk.webp"
   }
  },
  {
   "text": "drive",
   "ar": "يسوق",
   "kind": "word"
  },
  {
   "text": "ride",
   "ar": "يركب",
   "kind": "word"
  },
  {
   "text": "I go to school by bus.",
   "ar": "أنا بروح المدرسة بالأتوبيس.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bus.webp"
   }
  },
  {
   "text": "The car is fast.",
   "ar": "العربية سريعة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/car.webp"
   }
  }
 ],
 "g2u11l1": [
  {
   "text": "pyramids",
   "ar": "أهرامات",
   "kind": "word",
   "art": {
    "img": "illustrated/pyramids.webp"
   }
  },
  {
   "text": "desert",
   "ar": "صحراء",
   "kind": "word",
   "art": {
    "img": "illustrated/desert.webp"
   }
  },
  {
   "text": "camel",
   "ar": "جمل",
   "kind": "word",
   "art": {
    "img": "illustrated/camel.webp"
   }
  },
  {
   "text": "juice",
   "ar": "عصير",
   "kind": "word",
   "art": {
    "img": "illustrated/juice.webp"
   }
  },
  {
   "text": "camera",
   "ar": "كاميرا",
   "kind": "word",
   "art": {
    "img": "illustrated/camera.webp"
   }
  },
  {
   "text": "trip",
   "ar": "رحلة",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "statue",
   "ar": "تمثال",
   "kind": "word",
   "art": {
    "img": "illustrated/statue.webp"
   }
  },
  {
   "text": "guide",
   "ar": "مرشد",
   "kind": "word",
   "art": {
    "img": "illustrated/guide.webp"
   }
  },
  {
   "text": "The Pyramids are in Egypt.",
   "ar": "الأهرامات في مصر.",
   "kind": "sentence",
   "art": {
   }
  },
  {
   "text": "I take pictures.",
   "ar": "أنا باخد صور.",
   "kind": "sentence",
   "art": {
   }
  }
 ],
 "g2u12l1": [
  {
   "text": "park",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "bus",
   "ar": "أتوبيس",
   "kind": "word",
   "art": {
    "img": "illustrated/bus.webp"
   }
  },
  {
   "text": "sky",
   "ar": "سما",
   "kind": "word"
  },
  {
   "text": "weather",
   "ar": "جو",
   "kind": "word"
  },
  {
   "text": "grass",
   "ar": "نجيلة",
   "kind": "word"
  },
  {
   "text": "flowers",
   "ar": "ورد",
   "kind": "word"
  },
  {
   "text": "tree",
   "ar": "شجرة",
   "kind": "word",
   "art": {
    "img": "illustrated/tree.webp"
   }
  },
  {
   "text": "football",
   "ar": "كرة قدم",
   "kind": "word"
  },
  {
   "text": "We go to the park.",
   "ar": "إحنا بنروح الجنينة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "I play football with my father.",
   "ar": "بلعب كورة مع بابا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/father.webp"
   }
  }
 ],
 "g2u2l1": [
  {
   "text": "red",
   "ar": "أحمر",
   "kind": "word",
   "art": {
    "swatch": "#e74f58"
   }
  },
  {
   "text": "blue",
   "ar": "أزرق",
   "kind": "word",
   "art": {
    "swatch": "#3887dc"
   }
  },
  {
   "text": "green",
   "ar": "أخضر",
   "kind": "word",
   "art": {
    "swatch": "#35945d"
   }
  },
  {
   "text": "yellow",
   "ar": "أصفر",
   "kind": "word",
   "art": {
    "swatch": "#f4ca47"
   }
  },
  {
   "text": "circle",
   "ar": "دايرة",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><circle cx='160' cy='170' r='96' fill='#e74f58'/>"
   }
  },
  {
   "text": "square",
   "ar": "مربع",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><rect x='66' y='76' width='188' height='188' rx='12' fill='#3887dc'/>"
   }
  },
  {
   "text": "triangle",
   "ar": "مثلث",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><path d='M160 64 276 268H44z' fill='#35945d'/>"
   }
  },
  {
   "text": "one",
   "ar": "واحد",
   "kind": "word",
   "art": {
    "img": "illustrated/num-1.webp"
   }
  },
  {
   "text": "two",
   "ar": "اتنين",
   "kind": "word",
   "art": {
    "img": "illustrated/num-2.webp"
   }
  },
  {
   "text": "three",
   "ar": "تلاتة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-3.webp"
   }
  },
  {
   "text": "four",
   "ar": "أربعة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-4.webp"
   }
  },
  {
   "text": "five",
   "ar": "خمسة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-5.webp"
   }
  },
  {
   "text": "six",
   "ar": "ستة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-6.webp"
   }
  },
  {
   "text": "seven",
   "ar": "سبعة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-7.webp"
   }
  },
  {
   "text": "eight",
   "ar": "تمانية",
   "kind": "word",
   "art": {
    "img": "illustrated/num-8.webp"
   }
  },
  {
   "text": "nine",
   "ar": "تسعة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-9.webp"
   }
  },
  {
   "text": "ten",
   "ar": "عشرة",
   "kind": "word",
   "art": {
    "img": "illustrated/num-10.webp"
   }
  },
  {
   "text": "eleven",
   "ar": "حداشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-11.webp"
   }
  },
  {
   "text": "twelve",
   "ar": "اتناشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-12.webp"
   }
  },
  {
   "text": "thirteen",
   "ar": "تلتاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-13.webp"
   }
  },
  {
   "text": "fourteen",
   "ar": "أربعتاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-14.webp"
   }
  },
  {
   "text": "fifteen",
   "ar": "خمستاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-15.webp"
   }
  },
  {
   "text": "sixteen",
   "ar": "ستاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-16.webp"
   }
  },
  {
   "text": "seventeen",
   "ar": "سبعتاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-17.webp"
   }
  },
  {
   "text": "eighteen",
   "ar": "تمنتاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-18.webp"
   }
  },
  {
   "text": "nineteen",
   "ar": "تسعتاشر",
   "kind": "word",
   "art": {
    "img": "illustrated/num-19.webp"
   }
  },
  {
   "text": "twenty",
   "ar": "عشرين",
   "kind": "word",
   "art": {
    "img": "illustrated/num-20.webp"
   }
  },
  {
   "text": "This is a red circle.",
   "ar": "دي دايرة حمرا.",
   "kind": "sentence",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><circle cx='160' cy='170' r='96' fill='#e74f58'/>"
   }
  },
  {
   "text": "What color is this?",
   "ar": "ده لونه إيه؟",
   "kind": "sentence",
   "art": {
    "swatch": "#3887dc"
   }
  },
  {
   "text": "How many pencils do you have?",
   "ar": "عندك كام قلم؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/pencil.webp"
   }
  }
 ],
 "g2u3l1": [
  {
   "text": "read",
   "ar": "يقرأ",
   "kind": "word",
   "art": {
    "img": "illustrated/read.webp"
   }
  },
  {
   "text": "draw",
   "ar": "يرسم",
   "kind": "word",
   "art": {
    "img": "illustrated/draw.webp"
   }
  },
  {
   "text": "sing",
   "ar": "يغنّي",
   "kind": "word",
   "art": {
    "img": "illustrated/sing.webp"
   }
  },
  {
   "text": "play",
   "ar": "يلعب",
   "kind": "word",
   "art": {
    "img": "illustrated/play.webp"
   }
  },
  {
   "text": "write",
   "ar": "يكتب",
   "kind": "word"
  },
  {
   "text": "open",
   "ar": "يفتح",
   "kind": "word"
  },
  {
   "text": "close",
   "ar": "يقفل",
   "kind": "word"
  },
  {
   "text": "sit",
   "ar": "يقعد",
   "kind": "word"
  },
  {
   "text": "I read a book.",
   "ar": "أنا بقرأ كتاب.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/read.webp"
   }
  },
  {
   "text": "What do you do?",
   "ar": "بتعمل إيه؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/draw.webp"
   }
  },
  {
   "text": "Open your book.",
   "ar": "افتح كتابك.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/book.webp"
   }
  }
 ],
 "g2u4l1": [
  {
   "text": "mother",
   "ar": "أم",
   "kind": "word",
   "art": {
    "img": "illustrated/mother-g2.webp"
   }
  },
  {
   "text": "father",
   "ar": "أب",
   "kind": "word",
   "art": {
    "img": "illustrated/father-g2.webp"
   }
  },
  {
   "text": "sister",
   "ar": "أخت",
   "kind": "word",
   "art": {
    "img": "illustrated/sister-g2.webp"
   }
  },
  {
   "text": "brother",
   "ar": "أخ",
   "kind": "word",
   "art": {
    "img": "illustrated/brother-g2.webp"
   }
  },
  {
   "text": "grandmother",
   "ar": "جدّة",
   "kind": "word",
   "art": {
    "img": "illustrated/grandmother-g2.webp"
   }
  },
  {
   "text": "grandfather",
   "ar": "جدّ",
   "kind": "word",
   "art": {
    "img": "illustrated/grandfather-g2.webp"
   }
  },
  {
   "text": "family",
   "ar": "أسرة",
   "kind": "word",
   "art": {
    "img": "illustrated/family.webp"
   }
  },
  {
   "text": "baby",
   "ar": "طفل رضيع",
   "kind": "word",
   "art": {
    "img": "illustrated/baby-g2.webp"
   }
  },
  {
   "text": "nose",
   "ar": "مناخير",
   "kind": "word",
   "art": {
    "img": "illustrated/nose-g2.webp"
   }
  },
  {
   "text": "rose",
   "ar": "وردة",
   "kind": "word",
   "art": {
    "img": "illustrated/rose.webp"
   }
  },
  {
   "text": "glue",
   "ar": "صمغ",
   "kind": "word",
   "art": {
    "img": "illustrated/glue.webp"
   }
  },
  {
   "text": "cube",
   "ar": "مكعب",
   "kind": "word",
   "art": {
    "img": "illustrated/cube.webp"
   }
  },
  {
   "text": "thin",
   "ar": "رقيق",
   "kind": "word",
   "art": {
    "img": "illustrated/thin.webp"
   }
  },
  {
   "text": "thick",
   "ar": "تخين",
   "kind": "word",
   "art": {
    "img": "illustrated/thick.webp"
   }
  },
  {
   "text": "thumb",
   "ar": "إبهام",
   "kind": "word",
   "art": {
    "img": "illustrated/thumb-g2.webp"
   }
  },
  {
   "text": "teeth",
   "ar": "أسنان",
   "kind": "word",
   "art": {
    "img": "illustrated/teeth.webp"
   }
  },
  {
   "text": "thunder",
   "ar": "رعد",
   "kind": "word",
   "art": {
    "img": "illustrated/thunder.webp"
   }
  },
  {
   "text": "math",
   "ar": "حساب",
   "kind": "word",
   "art": {
    "img": "illustrated/math-g2.webp"
   }
  },
  {
   "text": "Who's this?",
   "ar": "ده مين؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/family.webp"
   }
  },
  {
   "text": "This is my sister.",
   "ar": "دي أختي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/sister.webp"
   }
  },
  {
   "text": "This is your brother.",
   "ar": "ده أخوك.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/brother.webp"
   }
  }
 ],
 "g2u5l1": [
  {
   "text": "table",
   "ar": "ترابيزة",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><rect x='56' y='120' width='208' height='22' rx='8' fill='#b5793f'/><rect x='76' y='142' width='16' height='92' rx='6' fill='#8a5a2b'/><rect x='228' y='142' width='16' height='92' rx='6' fill='#8a5a2b'/>"
   }
  },
  {
   "text": "chair",
   "ar": "كرسي",
   "kind": "word",
   "art": {
    "img": "illustrated/chair.webp"
   }
  },
  {
   "text": "bed",
   "ar": "سرير",
   "kind": "word",
   "art": {
    "img": "illustrated/bed.webp"
   }
  },
  {
   "text": "door",
   "ar": "باب",
   "kind": "word",
   "art": {
    "img": "illustrated/door.webp"
   }
  },
  {
   "text": "window",
   "ar": "شباك",
   "kind": "word",
   "art": {
    "img": "illustrated/window.webp"
   }
  },
  {
   "text": "lamp",
   "ar": "أباجورة",
   "kind": "word",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><path d='M160 60v56' stroke='#8a5a2b' stroke-width='10'/><path d='M112 116h96l30 74H82z' fill='#f4ca47'/><ellipse cx='160' cy='200' rx='92' ry='12' fill='#ffe9a8'/><rect x='128' y='240' width='64' height='18' rx='9' fill='#8a5a2b'/><rect x='150' y='196' width='20' height='52' fill='#8a5a2b'/>"
   }
  },
  {
   "text": "The lamp is on the table.",
   "ar": "الأباجورة على الترابيزة.",
   "kind": "sentence",
   "art": {
    "svg": "<rect x='6' y='6' width='308' height='328' rx='34' fill='#f7efe0'/><path d='M160 60v56' stroke='#8a5a2b' stroke-width='10'/><path d='M112 116h96l30 74H82z' fill='#f4ca47'/><ellipse cx='160' cy='200' rx='92' ry='12' fill='#ffe9a8'/><rect x='128' y='240' width='64' height='18' rx='9' fill='#8a5a2b'/><rect x='150' y='196' width='20' height='52' fill='#8a5a2b'/>"
   }
  },
  {
   "text": "I help my mother clean.",
   "ar": "أنا بساعد ماما تنضّف.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/mother.webp"
   }
  }
 ],
 "g2u6l1": [
  {
   "text": "kitchen",
   "ar": "مطبخ",
   "kind": "word",
   "art": {
    "img": "illustrated/kitchen.webp"
   }
  },
  {
   "text": "living room",
   "ar": "أوضة القعدة",
   "kind": "word",
   "art": {
    "img": "illustrated/living-room.webp"
   }
  },
  {
   "text": "bedroom",
   "ar": "أوضة النوم",
   "kind": "word",
   "art": {
    "img": "illustrated/bedroom.webp"
   }
  },
  {
   "text": "bathroom",
   "ar": "حمّام",
   "kind": "word",
   "art": {
    "img": "illustrated/bathroom.webp"
   }
  },
  {
   "text": "sofa",
   "ar": "كنبة",
   "kind": "word",
   "art": {
    "img": "illustrated/sofa.webp"
   }
  },
  {
   "text": "house",
   "ar": "بيت",
   "kind": "word",
   "art": {
    "img": "illustrated/house.webp"
   }
  },
  {
   "text": "dining room",
   "ar": "أوضة السفرة",
   "kind": "word",
   "art": {
    "img": "illustrated/dining-room.webp"
   }
  },
  {
   "text": "garden",
   "ar": "جنينة",
   "kind": "word",
   "art": {
    "img": "illustrated/garden.webp"
   }
  },
  {
   "text": "chair",
   "ar": "كرسي",
   "kind": "word",
   "art": {
    "img": "illustrated/chair.webp"
   }
  },
  {
   "text": "chin",
   "ar": "دقن",
   "kind": "word",
   "art": {
   }
  },
  {
   "text": "lunch",
   "ar": "غداء",
   "kind": "word",
   "art": {
    "img": "illustrated/lunch.webp"
   }
  },
  {
   "text": "There is a kitchen in my house.",
   "ar": "في مطبخ في بيتي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/kitchen.webp"
   }
  },
  {
   "text": "There is a bed in my room.",
   "ar": "في سرير في أوضتي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bed.webp"
   }
  }
 ],
 "g2u1l1": [
  {
   "text": "teacher",
   "ar": "معلّم",
   "kind": "word",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  },
  {
   "text": "chair",
   "ar": "كرسي",
   "kind": "word",
   "art": {
    "img": "illustrated/chair.webp"
   }
  },
  {
   "text": "desk",
   "ar": "مكتب",
   "kind": "word",
   "art": {
    "img": "illustrated/desk.webp"
   }
  },
  {
   "text": "eraser",
   "ar": "ممحاة",
   "kind": "word",
   "art": {
    "svg": "eraser"
   }
  },
  {
   "text": "book",
   "ar": "كتاب",
   "kind": "word",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "ruler",
   "ar": "مسطرة",
   "kind": "word",
   "art": {
    "img": "illustrated/ruler.webp"
   }
  },
  {
   "text": "bag",
   "ar": "شنطة",
   "kind": "word",
   "art": {
    "img": "illustrated/schoolbag.webp"
   }
  },
  {
   "text": "window",
   "ar": "شباك",
   "kind": "word",
   "art": {
    "img": "illustrated/window.webp"
   }
  },
  {
   "text": "door",
   "ar": "باب",
   "kind": "word",
   "art": {
    "img": "illustrated/door.webp"
   }
  },
  {
   "text": "board",
   "ar": "سبورة",
   "kind": "word",
   "art": {
    "img": "illustrated/board.webp"
   }
  },
  {
   "text": "pencil case",
   "ar": "مقلمة",
   "kind": "word",
   "art": {
    "img": "illustrated/pencil-case.webp"
   }
  },
  {
   "text": "Hello, I'm Ali.",
   "ar": "أهلًا، أنا علي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/wave-hello.webp"
   }
  },
  {
   "text": "What's your name?",
   "ar": "إيه اسمك؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  },
  {
   "text": "This is a chair.",
   "ar": "ده كرسي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/chair.webp"
   }
  },
  {
   "text": "That is a desk.",
   "ar": "ده مكتب.",
   "kind": "sentence",
   "art": {
    "svg": "<rect x=\"6\" y=\"6\" width=\"308\" height=\"328\" rx=\"34\" fill=\"#f7efe0\"/><rect x=\"66\" y=\"126\" width=\"188\" height=\"24\" rx=\"8\" fill=\"#b5793f\" stroke=\"rgba(0,0,0,.14)\" stroke-width=\"3\"/><rect x=\"84\" y=\"150\" width=\"18\" height=\"86\" rx=\"6\" fill=\"#8a5a2b\"/><rect x=\"218\" y=\"150\" width=\"18\" height=\"86\" rx=\"6\" fill=\"#8a5a2b\"/><rect x=\"150\" y=\"150\" width=\"66\" height=\"58\" rx=\"8\" fill=\"#9c6733\"/><rect x=\"158\" y=\"160\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#f7f6ed\" opacity=\".8\"/><rect x=\"158\" y=\"180\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#f7f6ed\" opacity=\".55\"/><rect x=\"104\" y=\"96\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#3887dc\"/><rect x=\"108\" y=\"90\" width=\"38\" height=\"8\" rx=\"4\" fill=\"#2b6cb0\"/>"
   }
  }
 ],
 "u1l1": [
  {
   "text": "book",
   "ar": "كتاب",
   "kind": "word",
   "art": {
    "svg": "<rect x=\"6\" y=\"6\" width=\"308\" height=\"328\" rx=\"34\" fill=\"#f7efe0\"/><rect x=\"74\" y=\"92\" width=\"172\" height=\"156\" rx=\"14\" fill=\"#3887dc\" stroke=\"rgba(0,0,0,.14)\" stroke-width=\"3\"/><rect x=\"90\" y=\"108\" width=\"140\" height=\"124\" rx=\"8\" fill=\"#f7f6ed\"/><path d=\"M160 108v124\" stroke=\"#c9c3b0\" stroke-width=\"5\"/><path d=\"M104 128h40M104 146h40M104 164h40M176 128h40M176 146h40M176 164h40\" stroke=\"#b9c6d6\" stroke-width=\"7\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"92\" width=\"18\" height=\"156\" rx=\"8\" fill=\"#2b6cb0\"/>"
   }
  },
  {
   "text": "pen",
   "ar": "قلم",
   "kind": "word",
   "art": {
    "img": "illustrated/pen.webp"
   }
  },
  {
   "text": "bag",
   "ar": "شنطة",
   "kind": "word",
   "art": {
    "img": "illustrated/schoolbag.webp"
   }
  },
  {
   "text": "desk",
   "ar": "مكتب",
   "kind": "word",
   "art": {
    "svg": "<rect x=\"6\" y=\"6\" width=\"308\" height=\"328\" rx=\"34\" fill=\"#f7efe0\"/><rect x=\"66\" y=\"126\" width=\"188\" height=\"24\" rx=\"8\" fill=\"#b5793f\" stroke=\"rgba(0,0,0,.14)\" stroke-width=\"3\"/><rect x=\"84\" y=\"150\" width=\"18\" height=\"86\" rx=\"6\" fill=\"#8a5a2b\"/><rect x=\"218\" y=\"150\" width=\"18\" height=\"86\" rx=\"6\" fill=\"#8a5a2b\"/><rect x=\"150\" y=\"150\" width=\"66\" height=\"58\" rx=\"8\" fill=\"#9c6733\"/><rect x=\"158\" y=\"160\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#f7f6ed\" opacity=\".8\"/><rect x=\"158\" y=\"180\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#f7f6ed\" opacity=\".55\"/><rect x=\"104\" y=\"96\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#3887dc\"/><rect x=\"108\" y=\"90\" width=\"38\" height=\"8\" rx=\"4\" fill=\"#2b6cb0\"/>"
   }
  }
 ],
 "family": [
  {
   "text": "mother",
   "ar": "أم",
   "kind": "word",
   "art": {
    "img": "illustrated/mother.webp"
   }
  },
  {
   "text": "father",
   "ar": "أب",
   "kind": "word",
   "art": {
    "img": "illustrated/father.webp"
   }
  },
  {
   "text": "sister",
   "ar": "أخت",
   "kind": "word",
   "art": {
    "img": "illustrated/sister.webp"
   }
  },
  {
   "text": "brother",
   "ar": "أخ",
   "kind": "word",
   "art": {
    "img": "illustrated/brother.webp"
   }
  },
  {
   "text": "grandmother",
   "ar": "جدّة",
   "kind": "word",
   "art": {
    "img": "illustrated/grandmother.webp"
   }
  },
  {
   "text": "grandfather",
   "ar": "جدّ",
   "kind": "word",
   "art": {
    "img": "illustrated/grandfather.webp"
   }
  },
  {
   "text": "baby",
   "ar": "طفل رضيع",
   "kind": "word",
   "art": {
    "img": "illustrated/baby.webp"
   }
  },
  {
   "text": "family",
   "ar": "أسرة",
   "kind": "word",
   "art": {
    "img": "illustrated/family.webp"
   }
  },
  {
   "text": "This is my family.",
   "ar": "هذه أسرتي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/family.webp"
   }
  }
 ],
 "colours": [
  {
   "text": "red",
   "ar": "أحمر",
   "kind": "word",
   "art": {
    "swatch": "#e53935"
   }
  },
  {
   "text": "blue",
   "ar": "أزرق",
   "kind": "word",
   "art": {
    "swatch": "#1e88e5"
   }
  },
  {
   "text": "green",
   "ar": "أخضر",
   "kind": "word",
   "art": {
    "swatch": "#43a047"
   }
  },
  {
   "text": "yellow",
   "ar": "أصفر",
   "kind": "word",
   "art": {
    "swatch": "#fdd835"
   }
  },
  {
   "text": "black",
   "ar": "أسود",
   "kind": "word",
   "art": {
    "swatch": "#212121"
   }
  },
  {
   "text": "white",
   "ar": "أبيض",
   "kind": "word",
   "art": {
    "swatch": "#fafafa"
   }
  },
  {
   "text": "orange",
   "ar": "برتقالي",
   "kind": "word",
   "art": {
    "swatch": "#fb8c00"
   }
  },
  {
   "text": "pink",
   "ar": "وردي",
   "kind": "word",
   "art": {
    "swatch": "#f48fb1"
   }
  },
  {
   "text": "It is blue.",
   "ar": "لونه أزرق.",
   "kind": "sentence",
   "art": {
    "swatch": "#1e88e5"
   }
  }
 ],
 "body": [
  {
   "text": "head",
   "ar": "رأس",
   "kind": "word",
   "art": {
    "img": "illustrated/head.webp"
   }
  },
  {
   "text": "hair",
   "ar": "شعر",
   "kind": "word",
   "art": {
    "img": "illustrated/hair.webp"
   }
  },
  {
   "text": "eye",
   "ar": "عين",
   "kind": "word",
   "art": {
    "img": "illustrated/eyes.webp"
   }
  },
  {
   "text": "ear",
   "ar": "أذن",
   "kind": "word",
   "art": {
    "img": "illustrated/ears.webp"
   }
  },
  {
   "text": "nose",
   "ar": "أنف",
   "kind": "word",
   "art": {
    "img": "illustrated/nose.webp"
   }
  },
  {
   "text": "mouth",
   "ar": "فم",
   "kind": "word",
   "art": {
    "img": "illustrated/mouth.webp"
   }
  },
  {
   "text": "hand",
   "ar": "يد",
   "kind": "word",
   "art": {
    "img": "illustrated/hand.webp"
   }
  },
  {
   "text": "arm",
   "ar": "ذراع",
   "kind": "word",
   "art": {
    "img": "illustrated/arm.webp"
   }
  },
  {
   "text": "leg",
   "ar": "رجل",
   "kind": "word",
   "art": {
    "img": "illustrated/leg.webp"
   }
  },
  {
   "text": "foot",
   "ar": "قدم",
   "kind": "word",
   "art": {
    "img": "illustrated/foot.webp"
   }
  },
  {
   "text": "Touch your head.",
   "ar": "المس رأسك.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/head.webp"
   }
  }
 ],
 "home-rooms": [
  {
   "text": "house",
   "ar": "بيت",
   "kind": "word",
   "art": {
    "img": "illustrated/house.webp"
   }
  },
  {
   "text": "bedroom",
   "ar": "غرفة نوم",
   "kind": "word",
   "art": {
    "img": "illustrated/bedroom.webp"
   }
  },
  {
   "text": "kitchen",
   "ar": "مطبخ",
   "kind": "word",
   "art": {
    "img": "illustrated/kitchen.webp"
   }
  },
  {
   "text": "bathroom",
   "ar": "حمّام",
   "kind": "word",
   "art": {
    "img": "illustrated/bathroom.webp"
   }
  },
  {
   "text": "living room",
   "ar": "غرفة معيشة",
   "kind": "word",
   "art": {
    "img": "illustrated/living-room.webp"
   }
  },
  {
   "text": "This is the kitchen.",
   "ar": "هذا المطبخ.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/kitchen.webp"
   }
  }
 ],
 "home-furniture": [
  {
   "text": "bed",
   "ar": "سرير",
   "kind": "word",
   "art": {
    "img": "illustrated/bed.webp"
   }
  },
  {
   "text": "chair",
   "ar": "كرسي",
   "kind": "word",
   "art": {
    "img": "illustrated/chair.webp"
   }
  },
  {
   "text": "table",
   "ar": "طاولة",
   "kind": "word",
   "art": {
    "svg": "table"
   }
  },
  {
   "text": "sofa",
   "ar": "أريكة",
   "kind": "word",
   "art": {
    "img": "illustrated/sofa.webp"
   }
  },
  {
   "text": "door",
   "ar": "باب",
   "kind": "word",
   "art": {
    "img": "illustrated/door.webp"
   }
  },
  {
   "text": "window",
   "ar": "نافذة",
   "kind": "word",
   "art": {
    "img": "illustrated/window.webp"
   }
  },
  {
   "text": "This is a chair.",
   "ar": "هذا كرسي.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/chair.webp"
   }
  }
 ],
 "school-tools": [
  {
   "text": "bag",
   "ar": "حقيبة",
   "kind": "word",
   "art": {
    "img": "illustrated/schoolbag.webp"
   }
  },
  {
   "text": "book",
   "ar": "كتاب",
   "kind": "word",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "pencil",
   "ar": "قلم رصاص",
   "kind": "word",
   "art": {
    "img": "illustrated/pencil.webp"
   }
  },
  {
   "text": "pen",
   "ar": "قلم",
   "kind": "word",
   "art": {
    "img": "illustrated/pen.webp"
   }
  },
  {
   "text": "ruler",
   "ar": "مسطرة",
   "kind": "word",
   "art": {
    "img": "illustrated/ruler.webp"
   }
  },
  {
   "text": "eraser",
   "ar": "ممحاة",
   "kind": "word",
   "art": {
    "svg": "eraser"
   }
  },
  {
   "text": "I have got a book.",
   "ar": "معي كتاب.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "Have you got a book?",
   "ar": "هل معك كتاب؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "Yes, I have.",
   "ar": "أيوه، معايا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/thumbs-up.webp"
   }
  }
 ],
 "positions": [
  {
   "text": "ball",
   "ar": "كرة",
   "kind": "word",
   "art": {
    "img": "illustrated/ball.webp"
   }
  },
  {
   "text": "box",
   "ar": "صندوق",
   "kind": "word",
   "art": {
    "img": "illustrated/box.webp"
   }
  },
  {
   "text": "in",
   "ar": "داخل",
   "kind": "word",
   "art": {
    "svg": "in"
   }
  },
  {
   "text": "on",
   "ar": "على",
   "kind": "word",
   "art": {
    "svg": "on"
   }
  },
  {
   "text": "under",
   "ar": "تحت",
   "kind": "word",
   "art": {
    "svg": "under"
   }
  },
  {
   "text": "Where is the ball?",
   "ar": "أين الكرة؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/ball.webp"
   }
  },
  {
   "text": "It is under the table.",
   "ar": "إنها تحت الطاولة.",
   "kind": "sentence",
   "art": {
    "svg": "under"
   }
  }
 ],
 "classroom-mission": [
  {
   "text": "teacher",
   "ar": "معلّم أو معلّمة",
   "kind": "word",
   "art": {
    "img": "illustrated/teacher.webp"
   }
  },
  {
   "text": "school",
   "ar": "مدرسة",
   "kind": "word",
   "art": {
    "img": "illustrated/school.webp"
   }
  },
  {
   "text": "classroom",
   "ar": "فصل",
   "kind": "word",
   "art": {
    "img": "illustrated/classroom.webp"
   }
  },
  {
   "text": "Open your book.",
   "ar": "افتح كتابك.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "Close your book.",
   "ar": "اقفل كتابك.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/book.webp"
   }
  },
  {
   "text": "Listen, please.",
   "ar": "اسمع، من فضلك.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/music.webp"
   }
  },
  {
   "text": "Here you are.",
   "ar": "اتفضل.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/giving-hands.webp"
   }
  }
 ],
 "garden-pets": [
  {
   "text": "cat",
   "ar": "قطة",
   "kind": "word",
   "art": {
    "img": "illustrated/cat.webp"
   }
  },
  {
   "text": "dog",
   "ar": "كلب",
   "kind": "word",
   "art": {
    "img": "illustrated/dog.webp"
   }
  },
  {
   "text": "fish",
   "ar": "سمكة",
   "kind": "word",
   "art": {
    "img": "illustrated/fish.webp"
   }
  },
  {
   "text": "bird",
   "ar": "عصفور",
   "kind": "word",
   "art": {
    "img": "illustrated/bird.webp"
   }
  },
  {
   "text": "rabbit",
   "ar": "أرنب",
   "kind": "word",
   "art": {
    "img": "illustrated/rabbit.webp"
   }
  },
  {
   "text": "It is a cat.",
   "ar": "إنها قطة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/cat.webp"
   }
  },
  {
   "text": "brown",
   "ar": "بني",
   "kind": "word",
   "art": {
    "swatch": "#8b5a2b"
   }
  }
 ],
 "garden-wildlife": [
  {
   "text": "lion",
   "ar": "أسد",
   "kind": "word",
   "art": {
    "img": "illustrated/lion.webp"
   }
  },
  {
   "text": "elephant",
   "ar": "فيل",
   "kind": "word",
   "art": {
    "img": "illustrated/elephant.webp"
   }
  },
  {
   "text": "monkey",
   "ar": "قرد",
   "kind": "word",
   "art": {
    "img": "illustrated/monkey.webp"
   }
  },
  {
   "text": "giraffe",
   "ar": "زرافة",
   "kind": "word",
   "art": {
    "img": "illustrated/giraffe.webp"
   }
  },
  {
   "text": "zebra",
   "ar": "حمار وحشي",
   "kind": "word",
   "art": {
    "img": "illustrated/zebra.webp"
   }
  },
  {
   "text": "big",
   "ar": "كبير",
   "kind": "word",
   "art": {
    "img": "illustrated/elephant.webp"
   }
  },
  {
   "text": "small",
   "ar": "صغير",
   "kind": "word",
   "art": {
    "img": "illustrated/rabbit.webp"
   }
  }
 ],
 "garden-actions": [
  {
   "text": "run",
   "ar": "يجري",
   "kind": "word",
   "art": {
    "img": "illustrated/run.webp"
   }
  },
  {
   "text": "jump",
   "ar": "يقفز",
   "kind": "word",
   "art": {
    "img": "illustrated/jump.webp"
   }
  },
  {
   "text": "swim",
   "ar": "يسبح",
   "kind": "word",
   "art": {
    "img": "illustrated/swim.webp"
   }
  },
  {
   "text": "fly",
   "ar": "يطير",
   "kind": "word",
   "art": {
    "img": "illustrated/bird.webp"
   }
  },
  {
   "text": "walk",
   "ar": "يمشي",
   "kind": "word",
   "art": {
    "img": "illustrated/walk.webp"
   }
  },
  {
   "text": "I can jump.",
   "ar": "أستطيع القفز.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/jump.webp"
   }
  },
  {
   "text": "I cannot fly.",
   "ar": "لا أستطيع الطيران.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bird.webp"
   }
  },
  {
   "text": "Can you jump?",
   "ar": "هل تستطيع القفز؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/jump.webp"
   }
  },
  {
   "text": "Yes, I can.",
   "ar": "أيوه، أقدر.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/thumbs-up.webp"
   }
  }
 ],
 "garden-picnic": [
  {
   "text": "apple",
   "ar": "تفاحة",
   "kind": "word",
   "art": {
    "img": "illustrated/apple.webp"
   }
  },
  {
   "text": "banana",
   "ar": "موزة",
   "kind": "word",
   "art": {
    "img": "illustrated/banana.webp"
   }
  },
  {
   "text": "orange",
   "ar": "برتقالة",
   "kind": "word",
   "art": {
    "img": "illustrated/orange.webp"
   }
  },
  {
   "text": "bread",
   "ar": "خبز",
   "kind": "word",
   "art": {
    "img": "illustrated/bread.webp"
   }
  },
  {
   "text": "cheese",
   "ar": "جبن",
   "kind": "word",
   "art": {
    "img": "illustrated/cheese.webp"
   }
  },
  {
   "text": "rice",
   "ar": "أرز",
   "kind": "word",
   "art": {
    "img": "illustrated/rice.webp"
   }
  },
  {
   "text": "I like apples.",
   "ar": "أحب التفاح.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/apple.webp"
   }
  },
  {
   "text": "I do not like rice.",
   "ar": "لا أحب الأرز.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/rice.webp"
   }
  },
  {
   "text": "Does she like bananas?",
   "ar": "هل هي بتحب الموز؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/banana.webp"
   }
  },
  {
   "text": "No, she does not.",
   "ar": "لا، هي مش بتحبه.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/head-no.webp"
   }
  }
 ],
 "garden-cafe": [
  {
   "text": "water",
   "ar": "ماء",
   "kind": "word",
   "art": {
    "img": "illustrated/water.webp"
   }
  },
  {
   "text": "milk",
   "ar": "حليب",
   "kind": "word",
   "art": {
    "img": "illustrated/milk.webp"
   }
  },
  {
   "text": "juice",
   "ar": "عصير",
   "kind": "word",
   "art": {
    "img": "illustrated/juice.webp"
   }
  },
  {
   "text": "Can I have water, please?",
   "ar": "هل يمكن أن آخذ ماءً، من فضلك؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/water.webp"
   }
  },
  {
   "text": "Here you are.",
   "ar": "اتفضل.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/giving-hands.webp"
   }
  },
  {
   "text": "Thank you.",
   "ar": "شكرًا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/thanks.webp"
   }
  }
 ],
 "town-places": [
  {
   "text": "park",
   "ar": "حديقة",
   "kind": "word",
   "art": {
    "img": "illustrated/park.webp"
   }
  },
  {
   "text": "shop",
   "ar": "محل",
   "kind": "word",
   "art": {
    "img": "illustrated/shop.webp"
   }
  },
  {
   "text": "school",
   "ar": "مدرسة",
   "kind": "word",
   "art": {
    "img": "illustrated/school.webp"
   }
  },
  {
   "text": "library",
   "ar": "مكتبة",
   "kind": "word",
   "art": {
    "img": "illustrated/library.webp"
   }
  },
  {
   "text": "hospital",
   "ar": "مستشفى",
   "kind": "word",
   "art": {
    "img": "illustrated/hospital.webp"
   }
  },
  {
   "text": "Where is the park?",
   "ar": "أين الحديقة؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/park.webp"
   }
  }
 ],
 "town-transport": [
  {
   "text": "bus",
   "ar": "أتوبيس",
   "kind": "word",
   "art": {
    "img": "illustrated/bus.webp"
   }
  },
  {
   "text": "car",
   "ar": "سيارة",
   "kind": "word",
   "art": {
    "img": "illustrated/car.webp"
   }
  },
  {
   "text": "train",
   "ar": "قطار",
   "kind": "word",
   "art": {
    "img": "illustrated/train.webp"
   }
  },
  {
   "text": "bike",
   "ar": "دراجة",
   "kind": "word",
   "art": {
    "img": "illustrated/bike.webp"
   }
  },
  {
   "text": "boat",
   "ar": "قارب",
   "kind": "word",
   "art": {
    "img": "illustrated/boat.webp"
   }
  },
  {
   "text": "I go by bus.",
   "ar": "أذهب بالأتوبيس.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/bus.webp"
   }
  }
 ],
 "town-clothes": [
  {
   "text": "hat",
   "ar": "قبعة",
   "kind": "word",
   "art": {
    "img": "illustrated/hat.webp"
   }
  },
  {
   "text": "shirt",
   "ar": "قميص",
   "kind": "word",
   "art": {
    "img": "illustrated/shirt.webp"
   }
  },
  {
   "text": "trousers",
   "ar": "بنطلون",
   "kind": "word",
   "art": {
    "img": "illustrated/trousers.webp"
   }
  },
  {
   "text": "shoes",
   "ar": "حذاء",
   "kind": "word",
   "art": {
    "img": "illustrated/shoes.webp"
   }
  },
  {
   "text": "coat",
   "ar": "معطف",
   "kind": "word",
   "art": {
    "img": "illustrated/coat.webp"
   }
  },
  {
   "text": "I am wearing a hat.",
   "ar": "أنا أرتدي قبعة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/hat.webp"
   }
  }
 ],
 "town-weather": [
  {
   "text": "sunny",
   "ar": "مشمس",
   "kind": "word",
   "art": {
    "img": "illustrated/sunny.webp"
   }
  },
  {
   "text": "rainy",
   "ar": "ممطر",
   "kind": "word",
   "art": {
    "img": "illustrated/rainy.webp"
   }
  },
  {
   "text": "windy",
   "ar": "به رياح",
   "kind": "word",
   "art": {
    "img": "illustrated/windy.webp"
   }
  },
  {
   "text": "cloudy",
   "ar": "غائم",
   "kind": "word",
   "art": {
    "img": "illustrated/cloudy.webp"
   }
  },
  {
   "text": "hot",
   "ar": "حار",
   "kind": "word",
   "art": {
    "img": "illustrated/hot.webp"
   }
  },
  {
   "text": "cold",
   "ar": "بارد",
   "kind": "word",
   "art": {
    "img": "illustrated/cold.webp"
   }
  },
  {
   "text": "It is sunny.",
   "ar": "الجو مشمس.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/sunny.webp"
   }
  }
 ],
 "town-clock": [
  {
   "text": "eleven",
   "ar": "أحد عشر",
   "kind": "word",
   "art": {
    "text": "11"
   }
  },
  {
   "text": "twelve",
   "ar": "اثنا عشر",
   "kind": "word",
   "art": {
    "text": "12"
   }
  },
  {
   "text": "What time is it?",
   "ar": "كم الساعة؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/clock-3.webp"
   }
  },
  {
   "text": "It is three o'clock.",
   "ar": "الساعة الثالثة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/clock-3.webp"
   }
  },
  {
   "text": "It is eight o'clock.",
   "ar": "الساعة الثامنة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/clock-8.webp"
   }
  },
  {
   "text": "Thank you.",
   "ar": "شكرًا.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/thanks.webp"
   }
  },
  {
   "text": "You are welcome.",
   "ar": "العفو.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/wave-hello.webp"
   }
  }
 ],
 "festival-days": [
  {
   "text": "Monday",
   "ar": "الاثنين",
   "kind": "word",
   "art": {
    "text": "Mon",
    "label": "cal"
   }
  },
  {
   "text": "Tuesday",
   "ar": "الثلاثاء",
   "kind": "word",
   "art": {
    "text": "Tue",
    "label": "cal"
   }
  },
  {
   "text": "Wednesday",
   "ar": "الأربعاء",
   "kind": "word",
   "art": {
    "text": "Wed",
    "label": "cal"
   }
  },
  {
   "text": "Thursday",
   "ar": "الخميس",
   "kind": "word",
   "art": {
    "text": "Thu",
    "label": "cal"
   }
  },
  {
   "text": "Friday",
   "ar": "الجمعة",
   "kind": "word",
   "art": {
    "text": "Fri",
    "label": "cal"
   }
  },
  {
   "text": "Saturday",
   "ar": "السبت",
   "kind": "word",
   "art": {
    "text": "Sat",
    "label": "cal"
   }
  },
  {
   "text": "Sunday",
   "ar": "الأحد",
   "kind": "word",
   "art": {
    "text": "Sun",
    "label": "cal"
   }
  },
  {
   "text": "Today is Monday.",
   "ar": "اليوم الاثنين.",
   "kind": "sentence",
   "art": {
    "text": "Mon",
    "label": "cal"
   }
  }
 ],
 "festival-routine": [
  {
   "text": "get up",
   "ar": "يستيقظ",
   "kind": "word",
   "art": {
    "img": "illustrated/wake-up.webp"
   }
  },
  {
   "text": "wash",
   "ar": "يغسل",
   "kind": "word",
   "art": {
    "img": "illustrated/wash.webp"
   }
  },
  {
   "text": "eat breakfast",
   "ar": "يفطر",
   "kind": "word",
   "art": {
    "img": "illustrated/have-breakfast.webp"
   }
  },
  {
   "text": "go to school",
   "ar": "يذهب إلى المدرسة",
   "kind": "word",
   "art": {
    "img": "illustrated/go-to-school.webp"
   }
  },
  {
   "text": "play",
   "ar": "يلعب",
   "kind": "word",
   "art": {
    "img": "illustrated/play.webp"
   }
  },
  {
   "text": "go to bed",
   "ar": "يذهب للنوم",
   "kind": "word",
   "art": {
    "img": "illustrated/go-to-bed.webp"
   }
  },
  {
   "text": "I get up at seven.",
   "ar": "أستيقظ الساعة السابعة.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/wake-up.webp"
   }
  }
 ],
 "festival-feelings": [
  {
   "text": "happy",
   "ar": "سعيد",
   "kind": "word",
   "art": {
    "img": "illustrated/happy.webp"
   }
  },
  {
   "text": "sad",
   "ar": "حزين",
   "kind": "word",
   "art": {
    "img": "illustrated/sad.webp"
   }
  },
  {
   "text": "tired",
   "ar": "متعب",
   "kind": "word",
   "art": {
    "img": "illustrated/tired.webp"
   }
  },
  {
   "text": "hungry",
   "ar": "جائع",
   "kind": "word",
   "art": {
    "img": "illustrated/hungry.webp"
   }
  },
  {
   "text": "thirsty",
   "ar": "عطشان",
   "kind": "word",
   "art": {
    "img": "illustrated/thirsty.webp"
   }
  },
  {
   "text": "I am happy.",
   "ar": "أنا سعيد.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/happy.webp"
   }
  },
  {
   "text": "How do you feel?",
   "ar": "كيف تشعر؟",
   "kind": "sentence",
   "art": {
    "img": "illustrated/happy.webp"
   }
  }
 ],
 "festival-hobbies": [
  {
   "text": "read",
   "ar": "يقرأ",
   "kind": "word",
   "art": {
    "img": "illustrated/read.webp"
   }
  },
  {
   "text": "draw",
   "ar": "يرسم",
   "kind": "word",
   "art": {
    "img": "illustrated/draw.webp"
   }
  },
  {
   "text": "sing",
   "ar": "يغني",
   "kind": "word",
   "art": {
    "img": "illustrated/sing.webp"
   }
  },
  {
   "text": "dance",
   "ar": "يرقص",
   "kind": "word",
   "art": {
    "img": "illustrated/dance.webp"
   }
  },
  {
   "text": "play football",
   "ar": "يلعب كرة القدم",
   "kind": "word",
   "art": {
    "img": "illustrated/ball.webp"
   }
  },
  {
   "text": "I like drawing.",
   "ar": "أحب الرسم.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/draw.webp"
   }
  },
  {
   "text": "Let us play.",
   "ar": "هيا نلعب.",
   "kind": "sentence",
   "art": {
    "img": "illustrated/play.webp"
   }
  }
 ],
 "festival-birthday": [
  {
   "text": "birthday",
   "ar": "عيد ميلاد",
   "kind": "word",
   "art": {
    "img": "illustrated/birthday-party.webp"
   }
  },
  {
   "text": "cake",
   "ar": "كعكة",
   "kind": "word",
   "art": {
    "img": "illustrated/birthday-cake.webp"
   }
  },
  {
   "text": "present",
   "ar": "هدية",
   "kind": "word",
   "art": {
    "img": "illustrated/thanks.webp"
   }
  },
  {
   "text": "Happy birthday!",
   "ar": "عيد ميلاد سعيد!",
   "kind": "sentence",
   "art": {
    "img": "illustrated/present.webp"
   }
  },
  {
   "text": "thirteen",
   "ar": "١٣",
   "kind": "word",
   "art": {
    "text": "13"
   }
  },
  {
   "text": "fourteen",
   "ar": "١٤",
   "kind": "word",
   "art": {
    "text": "14"
   }
  },
  {
   "text": "fifteen",
   "ar": "١٥",
   "kind": "word",
   "art": {
    "text": "15"
   }
  },
  {
   "text": "sixteen",
   "ar": "١٦",
   "kind": "word",
   "art": {
    "text": "16"
   }
  },
  {
   "text": "seventeen",
   "ar": "١٧",
   "kind": "word",
   "art": {
    "text": "17"
   }
  },
  {
   "text": "eighteen",
   "ar": "١٨",
   "kind": "word",
   "art": {
    "text": "18"
   }
  },
  {
   "text": "nineteen",
   "ar": "١٩",
   "kind": "word",
   "art": {
    "text": "19"
   }
  },
  {
   "text": "twenty",
   "ar": "٢٠",
   "kind": "word",
   "art": {
    "text": "20"
   }
  }
 ]
};
export function teachingItemsFor(lessonId:string):TeachingItem[]{return data[lessonId]??[]}
export function teachingStageIds(lessonId:string):string[]{return teachingItemsFor(lessonId).flatMap((_,i)=>['write','speech','use'].map(s=>'learn:'+i+':'+s))}
