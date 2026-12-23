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
  "art": {}
 },
 {
  "text": "What's your name?",
  "ar": "إيه اسمك؟",
  "kind": "sentence",
  "art": {}
 },
 {
  "text": "This is a chair.",
  "ar": "ده كرسي.",
  "kind": "sentence",
  "art": {}
 },
 {
  "text": "That is a desk.",
  "ar": "ده مكتب.",
  "kind": "sentence",
  "art": {}
 }
],
 "g5u12l1": [
  {
   "text": "tablet",
   "ar": "تابلت",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Wi-Fi",
   "ar": "واي فاي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "level",
   "ar": "مستوى في اللعبة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "excited",
   "ar": "متحمس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "bored",
   "ar": "زهقان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "lonely",
   "ar": "حاسس بوحدة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "rode",
   "ar": "ركب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "called out",
   "ar": "نادى بصوت عالي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "whispered",
   "ar": "همس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "breeze",
   "ar": "نسيم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sidewalk",
   "ar": "رصيف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "chalk",
   "ar": "طباشير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sticks",
   "ar": "عصيان خشب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sunset",
   "ar": "الغروب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I played on my tablet all morning.",
   "ar": "أنا لعبت على التابلت الصبح كله.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The Wi-Fi stopped, so we went outside.",
   "ar": "الواي فاي وقف، فنزلنا برة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "She rode her bike down the sidewalk.",
   "ar": "هي ركبت عجلتها على الرصيف.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We drew a game with chalk on the ground.",
   "ar": "إحنا رسمنا لعبة بالطباشير على الأرض.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "He whispered, then called out my name.",
   "ar": "هو همس، وبعدين نادى على اسمي.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We watched the sunset together.",
   "ar": "إحنا اتفرجنا على الغروب مع بعض.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u11l1": [
  {
   "text": "solar system",
   "ar": "المجموعة الشمسية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "galaxy",
   "ar": "مجرة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "planetarium",
   "ar": "القبة السماوية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Mercury",
   "ar": "عطارد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Venus",
   "ar": "الزهرة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Earth",
   "ar": "الأرض",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Mars",
   "ar": "المريخ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Jupiter",
   "ar": "المشتري",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Saturn",
   "ar": "زحل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Uranus",
   "ar": "أورانوس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Neptune",
   "ar": "نبتون",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Milky Way",
   "ar": "درب التبانة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "space",
   "ar": "الفضاء",
   "kind": "word",
   "art": {}
  },
  {
   "text": "astronaut",
   "ar": "رائد فضاء",
   "kind": "word",
   "art": {}
  },
  {
   "text": "farther",
   "ar": "أبعد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "describe",
   "ar": "يوصف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "imagine",
   "ar": "يتخيل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "realize",
   "ar": "يدرك",
   "kind": "word",
   "art": {}
  },
  {
   "text": "universe",
   "ar": "الكون",
   "kind": "word",
   "art": {}
  },
  {
   "text": "messy",
   "ar": "فوضوي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "shook",
   "ar": "هزّ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sighed",
   "ar": "تنهد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "spaceship",
   "ar": "مركبة فضائية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "rocket",
   "ar": "صاروخ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "landed",
   "ar": "هبط",
   "kind": "word",
   "art": {}
  },
  {
   "text": "ball of stars",
   "ar": "كرة من النجوم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "rolling",
   "ar": "بيتدحرج",
   "kind": "word",
   "art": {}
  },
  {
   "text": "alien",
   "ar": "كائن فضائي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "soft clouds",
   "ar": "سحاب ناعم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "glowing",
   "ar": "متوهج",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Jupiter is bigger than Earth.",
   "ar": "المشتري أكبر من الأرض.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Mercury is the smallest planet in our solar system.",
   "ar": "عطارد أصغر كوكب في مجموعتنا الشمسية.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Saturn is farther from the sun than Mars.",
   "ar": "زحل أبعد عن الشمس من المريخ.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The Milky Way is a huge galaxy.",
   "ar": "درب التبانة مجرة ضخمة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "I imagine a planet that is the most beautiful of all.",
   "ar": "أنا بتخيل كوكب هو الأحلى من الكل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The rocket landed on the moon.",
   "ar": "الصاروخ هبط على القمر.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u10l1": [
  {
   "text": "police dog",
   "ar": "كلب شرطة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "guide dog",
   "ar": "كلب بيقود المكفوفين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "criminals",
   "ar": "مجرمين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "water buffalo",
   "ar": "جاموسة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "pigeon",
   "ar": "حمامة",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "scarab beetle",
   "ar": "خنفساء الجعران",
   "kind": "word",
   "art": {}
  },
  {
   "text": "ploughs",
   "ar": "يحرث",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "loads",
   "ar": "أحمال",
   "kind": "word",
   "art": {}
  },
  {
   "text": "containers",
   "ar": "حاويات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "ripe",
   "ar": "ناضج",
   "kind": "word",
   "art": {}
  },
  {
   "text": "routes",
   "ar": "مسارات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "milking",
   "ar": "الحلب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sweeter",
   "ar": "أحلى",
   "kind": "word",
   "art": {}
  },
  {
   "text": "grain",
   "ar": "حبوب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "watching over",
   "ar": "بيراقب ويحرس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "barn",
   "ar": "حظيرة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "carts",
   "ar": "عربات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "narrator",
   "ar": "راوي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "egrets",
   "ar": "أبو قردان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "raids",
   "ar": "هجمات",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "bother",
   "ar": "يزعج",
   "kind": "word",
   "art": {}
  },
  {
   "text": "common sight",
   "ar": "منظر مألوف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "pest",
   "ar": "حشرة ضارة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "elegant",
   "ar": "أنيق",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The police dog is helping the officer today.",
   "ar": "كلب الشرطة بيساعد الضابط النهاردة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Water buffalo help farmers in the fields every day.",
   "ar": "الجاموس بيساعد الفلاحين في الحقول كل يوم.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The pigeon is carrying a message now.",
   "ar": "الحمامة شايلة رسالة دلوقتي.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Geckos eat insects at night.",
   "ar": "البراصي بتاكل الحشرات بالليل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Farmers are ploughing the field this morning.",
   "ar": "الفلاحين بيحرثوا الأرض الصبح ده.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The falcon is watching over the crops.",
   "ar": "الصقر بيراقب المحاصيل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Scarab beetles push balls of dung along the ground.",
   "ar": "خنافس الجعران بتدفع كور الزبل على الأرض.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
  },
  {
   "text": "crowded",
   "ar": "مزحوم",
   "kind": "word",
   "art": {}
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
   "art": {}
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "sandcastles",
   "ar": "قلاع رمل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "temples",
   "ar": "معابد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "campsite",
   "ar": "مكان التخييم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "warm",
   "ar": "دافي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "campfire",
   "ar": "نار المخيم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hike",
   "ar": "رحلة مشي طويلة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "trail",
   "ar": "مسار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I am going to pack my suitcase tonight.",
   "ar": "أنا هحزم شنطتي الليلة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We are going to travel abroad next summer.",
   "ar": "إحنا هنسافر برّة البلد الصيف الجاي.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "She is going to build sandcastles on the beach.",
   "ar": "هي هتبني قلاع رمل على الشاطئ.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Are you going to visit the ancient tombs?",
   "ar": "إنت رايح تزور المقابر الأثرية؟",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "They are not going to stay at the campsite.",
   "ar": "هما مش هيفضلوا في مكان التخييم.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Where are you going to hike on the trail?",
   "ar": "إنت رايح تمشي فين على المسار؟",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u8l1": [
  {
   "text": "headache",
   "ar": "صداع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sore throat",
   "ar": "التهاب في الزور",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cough",
   "ar": "كحة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "stomachache",
   "ar": "وجع في البطن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "waiting room",
   "ar": "غرفة الانتظار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "examination room",
   "ar": "غرفة الكشف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "fever",
   "ar": "حرارة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "serious",
   "ar": "جدي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "pharmacy",
   "ar": "صيدلية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "medicine",
   "ar": "دوا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "first aid kit",
   "ar": "شنطة إسعافات أولية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "accidents",
   "ar": "حوادث",
   "kind": "word",
   "art": {}
  },
  {
   "text": "bandages",
   "ar": "أربطة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "plasters",
   "ar": "لزقات جروح",
   "kind": "word",
   "art": {}
  },
  {
   "text": "scissors",
   "ar": "مقص",
   "kind": "word",
   "art": {}
  },
  {
   "text": "permission",
   "ar": "إذن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "dangerous",
   "ar": "خطير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "treatment",
   "ar": "علاج",
   "kind": "word",
   "art": {}
  },
  {
   "text": "donate",
   "ar": "يتبرع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "receptionist",
   "ar": "موظف الاستقبال",
   "kind": "word",
   "art": {}
  },
  {
   "text": "check-in donations",
   "ar": "تسليم التبرعات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I have to see the doctor today.",
   "ar": "لازم أشوف الدكتور النهاردة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "She has to stay in the waiting room.",
   "ar": "هي لازم تقعد في غرفة الانتظار.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "You must take your medicine after food.",
   "ar": "لازم تاخد الدوا بعد الأكل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "You mustn't play with the scissors.",
   "ar": "ممنوع تلعب بالمقص.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The first aid kit has bandages and plasters.",
   "ar": "شنطة الإسعافات فيها أربطة ولزقات.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Do we need permission to donate medicine?",
   "ar": "محتاجين إذن عشان نتبرع بالدوا؟",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u7l1": [
  {
   "text": "board games",
   "ar": "ألعاب اللوحة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cycling",
   "ar": "ركوب العجلة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "skating",
   "ar": "التزحلق",
   "kind": "word",
   "art": {}
  },
  {
   "text": "painting",
   "ar": "الرسم بالألوان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "singing",
   "ar": "الغنا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "building puzzles",
   "ar": "تركيب البازل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "playing the piano",
   "ar": "العزف على البيانو",
   "kind": "word",
   "art": {}
  },
  {
   "text": "crafting with paper",
   "ar": "الشغل بالورق",
   "kind": "word",
   "art": {}
  },
  {
   "text": "chores",
   "ar": "شغل البيت",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hobby",
   "ar": "هواية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "talent show",
   "ar": "حفلة المواهب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "perform",
   "ar": "يقدّم عرض",
   "kind": "word",
   "art": {}
  },
  {
   "text": "arrangement",
   "ar": "ترتيب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "excitement",
   "ar": "حماس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "caring for",
   "ar": "الاهتمام بـ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "discussion",
   "ar": "مناقشة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "survey",
   "ar": "استبيان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I can play the piano, but I cannot skate.",
   "ar": "أنا بعرف أعزف بيانو، بس مش بعرف أتزحلق.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "She can build puzzles quickly.",
   "ar": "هي بتعرف تركّب البازل بسرعة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We did a survey about hobbies yesterday.",
   "ar": "إحنا عملنا استبيان عن الهوايات امبارح.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "My brother performs in the talent show every year.",
   "ar": "أخويا بيقدّم عرض في حفلة المواهب كل سنة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Can you do your chores and still have time for a hobby?",
   "ar": "تقدر تعمل شغل البيت ويبقى عندك وقت لهواية؟",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Caring for a pet is a hobby too.",
   "ar": "الاهتمام بحيوان أليف هواية كمان.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u6l1": [
  {
   "text": "hill",
   "ar": "تل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "valley",
   "ar": "وادي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "stream",
   "ar": "جدول مية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "breeze",
   "ar": "نسيم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "whisper",
   "ar": "يهمس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "stone",
   "ar": "حجر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "root",
   "ar": "جذر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "quietly",
   "ar": "بهدوء",
   "kind": "word",
   "art": {}
  },
  {
   "text": "answer back",
   "ar": "يرد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "listen",
   "ar": "يسمع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The hill whispers to the valley.",
   "ar": "التل بيهمس للوادي.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "A cool breeze came from the stream.",
   "ar": "نسيم بارد جه من الجدول.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The roots hold the stones quietly.",
   "ar": "الجذور بتمسك الحجارة بهدوء.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Did the earth answer back?",
   "ar": "الأرض ردّت؟",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "I listen to the breeze every morning.",
   "ar": "أنا بسمع النسيم كل صباح.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Why does the stream run quietly?",
   "ar": "ليه الجدول بيجري بهدوء؟",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u5l1": [
  {
   "text": "cotton",
   "ar": "قطن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "electricity",
   "ar": "كهربا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "fertile",
   "ar": "خصيب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cargo",
   "ar": "حمولة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "digger",
   "ar": "حفار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "give up",
   "ar": "يستسلم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cheerfully",
   "ar": "بمرح",
   "kind": "word",
   "art": {}
  },
  {
   "text": "path",
   "ar": "طريق",
   "kind": "word",
   "art": {}
  },
  {
   "text": "thick",
   "ar": "سميك",
   "kind": "word",
   "art": {}
  },
  {
   "text": "load",
   "ar": "يحمّل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The fertile land is better than the dry field.",
   "ar": "الأرض الخصبة أحسن من الأرض الناشفة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The digger is heavier than the tractor.",
   "ar": "الحفار أتقل من التراكتر.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "They load the cargo cheerfully.",
   "ar": "هما بيحمّلوا الحمولة بمرح.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Do not give up when the path is thick with mud.",
   "ar": "متستسلمش لما الطريق يبقى مليان طين.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Cotton is lighter than a load of cargo.",
   "ar": "القطن أخف من حمولة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Is electricity cheaper than water here?",
   "ar": "الكهربا أرخص من المية هنا؟",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u4l1": [
  {
   "text": "club",
   "ar": "نادي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "theme park",
   "ar": "مدينة ملاهي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "field",
   "ar": "ملعب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cottage",
   "ar": "بيت ريفي صغير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "community center",
   "ar": "مركز الحي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "barn",
   "ar": "حظيرة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "main square",
   "ar": "الميدان الرئيسي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "neighborhood",
   "ar": "الحي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The club opens at six o'clock.",
   "ar": "النادي بيفتح الساعة ستة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We visit the theme park in July.",
   "ar": "إحنا بنزور مدينة الملاهي في يوليو.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The boys play on the field on Friday.",
   "ar": "الولاد بيلعبوا في الملعب يوم الجمعة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "There is a barn at the end of the path.",
   "ar": "في مخزن حصاد في آخر الطريق.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Our neighborhood is quieter than the main square.",
   "ar": "حيّنا أهدى من الميدان الرئيسي.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Is there a community center in your town?",
   "ar": "في مركز شباب في بلدك؟",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u3l1": [
  {
   "text": "storm",
   "ar": "عاصفة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "flood",
   "ar": "فيضان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "drought",
   "ar": "جفاف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "wildfire",
   "ar": "حريق في الغابة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "heatwave",
   "ar": "موجة حر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "safely",
   "ar": "بأمان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "peaceful",
   "ar": "هادي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "leaped",
   "ar": "نطّ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "pond",
   "ar": "بركة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "well",
   "ar": "بئر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "flies",
   "ar": "بيطير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The storm came at night.",
   "ar": "العاصفة جت بالليل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "There was a flood in the village.",
   "ar": "كان في فيضان في القرية.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Did the drought last a long time?",
   "ar": "الجفاف كمل وقت طويل؟",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We did not go out in the heatwave.",
   "ar": "إحنا مخرجناش في موجة الحر.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The frog leaped into the pond and we watched safely.",
   "ar": "الضفدع نط في البركة وإحنا اتفرجنا بأمان.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Why was the forest peaceful after the rain?",
   "ar": "ليه الغابة كانت هادية بعد المطر؟",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u2l1": [
  {
   "text": "fit",
   "ar": "لائق",
   "kind": "word",
   "art": {}
  },
  {
   "text": "mental health",
   "ar": "الصحة النفسية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "stressed",
   "ar": "متوتر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "lungs",
   "ar": "الرئتين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "muscles",
   "ar": "العضلات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "organ",
   "ar": "عضو",
   "kind": "word",
   "art": {}
  },
  {
   "text": "blood vessels",
   "ar": "الأوعية الدموية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "fist",
   "ar": "قبضة اليد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "oxygen",
   "ar": "أكسجين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "nutrients",
   "ar": "عناصر غذائية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "a healthy habit",
   "ar": "عادة صحية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "rest",
   "ar": "يرتاح",
   "kind": "word",
   "art": {}
  },
  {
   "text": "My heart is an organ in my chest.",
   "ar": "قلبي عضو في صدري.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The lungs take in oxygen.",
   "ar": "الرئتين بتاخد أكسجين.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "I have some healthy habits.",
   "ar": "عندي شوية عادات صحية.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Do you have any nutrients in your lunch?",
   "ar": "عندك أي عناصر غذائية في غداك؟",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "I am not stressed after I rest.",
   "ar": "أنا مش متوتر بعد ما أرتاح.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g5u1l1": [
  {
   "text": "crocodile",
   "ar": "تمساح",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hunt",
   "ar": "يصطاد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "water weeds",
   "ar": "حشائش المية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "insects",
   "ar": "حشرات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "trunk",
   "ar": "جذع الشجرة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "crown",
   "ar": "تاج",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "shade",
   "ar": "ظل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "branch",
   "ar": "فرع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "recipe",
   "ar": "وصفة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "flyer",
   "ar": "منشور",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The crocodile hunts in the river.",
   "ar": "التمساح بيصطاد في النهر.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Insects live on the water weeds.",
   "ar": "الحشرات عايشة على حشائش المية.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We always care for the animals.",
   "ar": "إحنا دايمًا بنهتم بالحيوانات.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The tree gives us shade.",
   "ar": "الشجرة بتدينا ظل.",
   "kind": "sentence",
   "art": {}
  }
 ],

 "g4u11l1": [
  {
   "text": "water springs",
   "ar": "عيون مية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "tents",
   "ar": "خيام",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Bedouins",
   "ar": "بدو",
   "kind": "word",
   "art": {}
  },
  {
   "text": "traditional life",
   "ar": "حياة تقليدية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "spiritual site",
   "ar": "مكان روحاني",
   "kind": "word",
   "art": {}
  },
  {
   "text": "scuba diving",
   "ar": "غطس بالأسطوانات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "snorkeling",
   "ar": "سنوركل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "starfish",
   "ar": "نجمة بحر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hiking",
   "ar": "مشي طويل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "horseback riding",
   "ar": "ركوب خيل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "corals",
   "ar": "مرجان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "ferry",
   "ar": "معدية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "seagulls",
   "ar": "نوارس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Corniche",
   "ar": "الكورنيش",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Suez Canal",
   "ar": "قناة السويس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "breeze",
   "ar": "نسيم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "memorable",
   "ar": "مش هيتنسي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "You should visit the Corniche in the evening.",
   "ar": "لازم تزور الكورنيش بالليل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "You shouldn't throw rubbish in the sea.",
   "ar": "مينفعش ترمي زبالة في البحر.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We saw starfish and corals.",
   "ar": "إحنا شوفنا نجوم البحر والشعاب المرجانية.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The breeze on the ferry was memorable.",
   "ar": "النسيم في المعدية كان مش هيتنسي.",
   "kind": "sentence",
   "art": {}
  }
 ],

 "g4u10l1": [
  {
   "text": "exchange gifts",
   "ar": "يتبادلوا هدايا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "perform music",
   "ar": "يعزفوا موسيقى",
   "kind": "word",
   "art": {}
  },
  {
   "text": "play a game",
   "ar": "يلعبوا لعبة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "eat special food",
   "ar": "ياكلوا أكل مميز",
   "kind": "word",
   "art": {}
  },
  {
   "text": "socialize with friends",
   "ar": "يتجمعوا مع أصحابهم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "wear special clothes",
   "ar": "يلبسوا هدوم مميزة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "clap",
   "ar": "يسقّف",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "decorated",
   "ar": "متزيّن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hung shiny ribbons",
   "ar": "علّقوا شرايط لامعة",
   "kind": "word",
   "art": {}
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
   "text": "candies",
   "ar": "حلويات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "wrapped the gifts",
   "ar": "غلّفوا الهدايا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "guests",
   "ar": "ضيوف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "We exchange gifts with our friends.",
   "ar": "إحنا بنتبادل هدايا مع أصحابنا.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The house is decorated.",
   "ar": "البيت متزيّن.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The guests are cheerful.",
   "ar": "الضيوف مبسوطين.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We take photos and watch the fireworks.",
   "ar": "إحنا بناخد صور وبنشوف الألعاب النارية.",
   "kind": "sentence",
   "art": {}
  }
 ],

 "g4u9l1": [
  {
   "text": "a carton of",
   "ar": "كرتونة من",
   "kind": "word",
   "art": {}
  },
  {
   "text": "a bar of",
   "ar": "قطعة (شوكولاتة)",
   "kind": "word",
   "art": {}
  },
  {
   "text": "a packet of",
   "ar": "كيس من",
   "kind": "word",
   "art": {}
  },
  {
   "text": "a bottle of",
   "ar": "إزازة من",
   "kind": "word",
   "art": {}
  },
  {
   "text": "a slice of",
   "ar": "شريحة من",
   "kind": "word",
   "art": {}
  },
  {
   "text": "a piece of",
   "ar": "حِتّة من",
   "kind": "word",
   "art": {}
  },
  {
   "text": "food packaging",
   "ar": "تغليف الأكل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "neighborhood",
   "ar": "حيّ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "vegetables",
   "ar": "خضار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "elderly lady",
   "ar": "ست كبيرة في السن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "climb the steps",
   "ar": "يطلع السلالم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "delivering",
   "ar": "بيوصّل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "promised",
   "ar": "وعدَ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "picnic",
   "ar": "فسحة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "healthy",
   "ar": "صحي",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "leftovers",
   "ar": "بواقي الأكل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "crunchy",
   "ar": "مقرمش",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I bought a carton of milk.",
   "ar": "أنا اشتريت كرتونة لبن.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "She ate a slice of cake.",
   "ar": "هي أكلت شريحة تورتة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We had a picnic in the park.",
   "ar": "إحنا عملنا فسحة في الحديقة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Don't waste the leftovers.",
   "ar": "مترميش بواقي الأكل.",
   "kind": "sentence",
   "art": {}
  }
 ],

 "g4u8l1": [
  {
   "text": "reuse",
   "ar": "يعيد استخدام",
   "kind": "word",
   "art": {}
  },
  {
   "text": "reduce",
   "ar": "يقلّل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "recycle",
   "ar": "يعيد تدوير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "planet",
   "ar": "كوكب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "go green",
   "ar": "يبقى صديق للبيئة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "pollution",
   "ar": "تلوث",
   "kind": "word",
   "art": {}
  },
  {
   "text": "tote bag",
   "ar": "شنطة قماش",
   "kind": "word",
   "art": {}
  },
  {
   "text": "litter",
   "ar": "زبالة",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "resources",
   "ar": "موارد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "run out",
   "ar": "يخلص",
   "kind": "word",
   "art": {}
  },
  {
   "text": "warm",
   "ar": "دافي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "wisely",
   "ar": "بحكمة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "We reuse old bottles.",
   "ar": "إحنا بنعيد استخدام الببرونة القديمة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We reduce the water we use.",
   "ar": "إحنا بنقلّل المية اللي بنستخدمها.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Recycling helps our planet.",
   "ar": "إعادة التدوير بتساعد كوكبنا.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Don't throw litter in the street.",
   "ar": "مترميش زبالة في الشارع.",
   "kind": "sentence",
   "art": {}
  }
 ],

 "g4u7l1": [
  {
   "text": "environment",
   "ar": "بيئة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "buildings",
   "ar": "مباني",
   "kind": "word",
   "art": {}
  },
  {
   "text": "city",
   "ar": "مدينة",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "oasis",
   "ar": "واحة",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "wells",
   "ar": "آبار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "farmed",
   "ar": "زرعوا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "raised",
   "ar": "ربّوا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "realized",
   "ar": "أدركوا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "advantages",
   "ar": "مزايا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "challenges",
   "ar": "تحديات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "adapted",
   "ar": "اتأقلموا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "simply",
   "ar": "ببساطة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "fisherman",
   "ar": "صياد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sail",
   "ar": "شراع",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "palm trees",
   "ar": "نخل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "My village is next to the river.",
   "ar": "قريتي جنب النهر.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We farmed the land and raised animals.",
   "ar": "إحنا زرعنا الأرض وربّينا حيوانات.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "People adapted to the desert.",
   "ar": "الناس اتأقلموا مع الصحرا.",
   "kind": "sentence",
   "art": {}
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
   "text": "nail",
   "ar": "مسمار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hammer",
   "ar": "شاكوش",
   "kind": "word",
   "art": {}
  },
  {
   "text": "carpenter",
   "ar": "نجار",
   "kind": "word",
   "art": {}
  },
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
   "kind": "word",
   "art": {}
  },
  {
   "text": "playground",
   "ar": "ملعب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "competition",
   "ar": "مسابقة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "drawings",
   "ar": "رسومات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "medal",
   "ar": "ميدالية",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sign",
   "ar": "لافتة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "letter",
   "ar": "جواب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "announce",
   "ar": "يعلن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Wanda says she has a hundred dresses.",
   "ar": "واندا بتقول عندها مية فستان.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The girls look at her drawings.",
   "ar": "البنات بيبصّوا على رسوماتها.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "He won a medal in the competition.",
   "ar": "هو كسب ميدالية في المسابقة.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The carpenter uses a hammer and nails.",
   "ar": "النجار بيستخدم شاكوش ومسامير.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "firefighter",
   "ar": "رجل إطفاء",
   "kind": "word",
   "art": {}
  },
  {
   "text": "police officer",
   "ar": "شرطي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "design",
   "ar": "يصمّم",
   "kind": "word",
   "art": {}
  },
  {
   "text": "stop fires",
   "ar": "يطفّي الحرائق",
   "kind": "word",
   "art": {}
  },
  {
   "text": "save people",
   "ar": "ينقذ الناس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "A doctor wears a white coat.",
   "ar": "الدكتور بيلبس بالطو أبيض.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "A nurse wears a white uniform and a cap.",
   "ar": "الممرضة بتلبس يونيفورم أبيض وطاقية.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "A firefighter stops fires.",
   "ar": "رجل المطافي بيطفّي الحرائق.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "A police officer saves people.",
   "ar": "الشرطي بينقذ الناس.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
  },
  {
   "text": "Cairo Tower",
   "ar": "برج القاهرة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Siwa Oasis",
   "ar": "واحة سيوة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Egyptian Museum",
   "ar": "المتحف المصري",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Khan Al-Khalili Bazaar",
   "ar": "خان الخليلي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "treasures",
   "ar": "كنوز",
   "kind": "word",
   "art": {}
  },
  {
   "text": "tour guide",
   "ar": "مرشد سياحي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "tourists",
   "ar": "سائحين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "gifts",
   "ar": "هدايا",
   "kind": "word",
   "art": {}
  },
  {
   "text": "borrow",
   "ar": "يستعير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "post office",
   "ar": "مكتب بريد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The Siwa Oasis has lots of trees and water.",
   "ar": "واحة سيوة فيها شجر ومية كتير.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The Nile River is a very long river in Egypt.",
   "ar": "نهر النيل نهر طويل جدًا في مصر.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The Cairo Tower is very tall.",
   "ar": "برج القاهرة عالي جدًا.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "People used giant stones to build the Pyramids.",
   "ar": "الناس بنت الأهرامات بحجارة ضخمة.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "challenge",
   "ar": "تحدي",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "birds",
   "ar": "طيور",
   "kind": "word",
   "art": {}
  },
  {
   "text": "hunt",
   "ar": "يصطاد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "weak",
   "ar": "ضعيف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "catch",
   "ar": "يمسك",
   "kind": "word",
   "art": {}
  },
  {
   "text": "trick",
   "ar": "حيلة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "pretend",
   "ar": "يتظاهر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cave",
   "ar": "كهف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "The elephant has a long trunk.",
   "ar": "الفيل عنده خرطوم طويل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The zebra has a striped coat.",
   "ar": "الحمار الوحشي عنده جلد مخطط.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "The bear has heavy fur.",
   "ar": "الدب عنده فرو تقيل.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Elephants need bigger spaces than monkeys.",
   "ar": "الأفيال محتاجة مساحات أكبر من القرود.",
   "kind": "sentence",
   "art": {}
  }
 ],

 "g4u2l1": [
  {
   "text": "collect",
   "ar": "يجمع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "plant",
   "ar": "يزرع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "clean",
   "ar": "ينضّف",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "volunteer",
   "ar": "يتطوّع",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "neighborhood",
   "ar": "حيّ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "solution",
   "ar": "حل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "trash bin",
   "ar": "سلة قمامة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "traffic",
   "ar": "مرور",
   "kind": "word",
   "art": {}
  },
  {
   "text": "culture",
   "ar": "ثقافة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "festival",
   "ar": "مهرجان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "harvest",
   "ar": "حصاد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "turban",
   "ar": "عمامة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "sugarcane",
   "ar": "قصب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Nubia",
   "ar": "النوبة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "train station",
   "ar": "محطة القطر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "history",
   "ar": "تاريخ",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I clean trash from the streets.",
   "ar": "أنا بنضّف الزبالة من الشوارع.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Do you plant trees?",
   "ar": "إنت بتزرع شجر؟",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "I feed the dogs and cats.",
   "ar": "أنا بطعّم الكلاب والقطط.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "When we all help, we make our community great.",
   "ar": "لما كلنا نساعد، بنخلّي مجتمعنا أحسن.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
  },
  {
   "text": "dangerous",
   "ar": "خطير",
   "kind": "word",
   "art": {}
  },
  {
   "text": "safe",
   "ar": "آمن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "careful",
   "ar": "حذر",
   "kind": "word",
   "art": {}
  },
  {
   "text": "helmet",
   "ar": "خوذة",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "rules",
   "ar": "قواعد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Stop! Don't touch.",
   "ar": "قف! متلمسش.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "Wear your helmet.",
   "ar": "لبس الخوذة.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g3u8l1": [
  {
   "text": "healthy",
   "ar": "صحي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "unhealthy",
   "ar": "غير صحي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "vegetables",
   "ar": "خضار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "fruit",
   "ar": "فاكهة",
   "kind": "word",
   "art": {
    "img": "illustrated/apple.webp"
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
   "art": {}
  },
  {
   "text": "Vegetables are healthy.",
   "ar": "الخضار صحية.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
  },
  {
   "text": "brave",
   "ar": "شجاع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "kind",
   "ar": "طيب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "strong",
   "ar": "قوي",
   "kind": "word",
   "art": {}
  },
  {
   "text": "helpful",
   "ar": "متعاون",
   "kind": "word",
   "art": {
    "img": "illustrated/giving-hands.webp"
   }
  },
  {
   "text": "policeman",
   "ar": "شرطي",
   "kind": "word",
   "art": {}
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "tablet",
   "ar": "تابلت",
   "kind": "word",
   "art": {}
  },
  {
   "text": "phone",
   "ar": "تليفون",
   "kind": "word",
   "art": {}
  },
  {
   "text": "robot",
   "ar": "روبوت",
   "kind": "word",
   "art": {}
  },
  {
   "text": "screen",
   "ar": "شاشة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "keyboard",
   "ar": "كيبورد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "password",
   "ar": "باسورد",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "Keep your password safe.",
   "ar": "خلي الباسورد بتاعك آمن.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g3u11l1": [
  {
   "text": "habitat",
   "ar": "موطن",
   "kind": "word",
   "art": {}
  },
  {
   "text": "forest",
   "ar": "غابة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "ocean",
   "ar": "محيط",
   "kind": "word",
   "art": {}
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
   "art": {}
  }
 ],
 "g3u12l1": [
  {
   "text": "honest",
   "ar": "أمين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "truth",
   "ar": "الحقيقة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "cheating",
   "ar": "غش",
   "kind": "word",
   "art": {}
  },
  {
   "text": "choice",
   "ar": "اختيار",
   "kind": "word",
   "art": {}
  },
  {
   "text": "nervous",
   "ar": "متوتر",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "That is the honest choice.",
   "ar": "ده الاختيار الأمين.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
  },
  {
   "text": "see you later",
   "ar": "أشوفك بعدين",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "nice to meet you",
   "ar": "تشرّفت بمعرفتك",
   "kind": "sentence",
   "art": {}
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
   "art": {}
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
    "img": "illustrated/shop.webp"
   }
  },
  {
   "text": "museum",
   "ar": "متحف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "train station",
   "ar": "محطة القطر",
   "kind": "word",
   "art": {
    "img": "illustrated/train.webp"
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
   "text": "excited",
   "ar": "متحمّس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "scared",
   "ar": "خايف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "angry",
   "ar": "غضبان",
   "kind": "word",
   "art": {}
  },
  {
   "text": "bored",
   "ar": "زهقان",
   "kind": "word",
   "art": {}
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
   "text": "The story is funny.",
   "ar": "الحكاية مضحكة.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g3u5l1": [
  {
   "text": "share",
   "ar": "يشارك",
   "kind": "word",
   "art": {}
  },
  {
   "text": "care",
   "ar": "يهتم",
   "kind": "word",
   "art": {}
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
   "art": {}
  },
  {
   "text": "plant",
   "ar": "يزرع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "tidy up",
   "ar": "يرتّب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Let's tidy up together.",
   "ar": "يلا نرتّب مع بعض.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We share the toys.",
   "ar": "إحنا بنشارك اللعب.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g3u6l1": [
  {
   "text": "goal",
   "ar": "هدف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "try",
   "ar": "يحاول",
   "kind": "word",
   "art": {}
  },
  {
   "text": "plan",
   "ar": "خطة",
   "kind": "word",
   "art": {}
  },
  {
   "text": "practice",
   "ar": "تدريب",
   "kind": "word",
   "art": {}
  },
  {
   "text": "success",
   "ar": "نجاح",
   "kind": "word",
   "art": {}
  },
  {
   "text": "celebrate",
   "ar": "يحتفل",
   "kind": "word",
   "art": {}
  },
  {
   "text": "I try again.",
   "ar": "بحاول تاني.",
   "kind": "sentence",
   "art": {}
  },
  {
   "text": "We celebrate success.",
   "ar": "إحنا بنحتفل بالنجاح.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g1u7l1": [
  {
   "text": "Saturday",
   "ar": "السبت",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Sunday",
   "ar": "الحد",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Monday",
   "ar": "الاتنين",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Tuesday",
   "ar": "التلات",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Wednesday",
   "ar": "الأربع",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Thursday",
   "ar": "الخميس",
   "kind": "word",
   "art": {}
  },
  {
   "text": "Friday",
   "ar": "الجمعة",
   "kind": "word",
   "art": {}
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "summer",
   "ar": "الصيف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "fall",
   "ar": "الخريف",
   "kind": "word",
   "art": {}
  },
  {
   "text": "winter",
   "ar": "الشتا",
   "kind": "word",
   "art": {}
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
   "art": {}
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
    "img": "illustrated/family.webp"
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
   "art": {}
  },
  {
   "text": "The sky is blue.",
   "ar": "السماء زرقا.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "We must keep it clean.",
   "ar": "لازم نحافظ عليها نضيفة.",
   "kind": "sentence",
   "art": {}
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
   "art": {}
  },
  {
   "text": "How many players are there?",
   "ar": "في كام لاعب؟",
   "kind": "sentence",
   "art": {}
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
   "text": "bus",
   "ar": "أتوبيس",
   "kind": "word",
   "art": {
    "img": "illustrated/bus.webp"
   }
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
   "text": "walk",
   "ar": "يمشي",
   "kind": "word",
   "art": {
    "img": "illustrated/walk.webp"
   }
  },
  {
   "text": "train",
   "ar": "قطر",
   "kind": "word",
   "art": {
    "img": "illustrated/train.webp"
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
   "text": "library",
   "ar": "مكتبة",
   "kind": "word",
   "art": {
    "img": "illustrated/library.webp"
   }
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
   "art": {}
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
   "art": {}
  },
  {
   "text": "I take pictures.",
   "ar": "أنا باخد صور.",
   "kind": "sentence",
   "art": {}
  }
 ],
 "g2u12l1": [
  {
   "text": "family",
   "ar": "أسرة",
   "kind": "word",
   "art": {
    "img": "illustrated/family.webp"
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
   "text": "bus",
   "ar": "أتوبيس",
   "kind": "word",
   "art": {
    "img": "illustrated/bus.webp"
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
   "text": "tree",
   "ar": "شجرة",
   "kind": "word",
   "art": {
    "img": "illustrated/tree.webp"
   }
  },
  {
   "text": "story",
   "ar": "حكاية",
   "kind": "word",
   "art": {
    "img": "illustrated/story.webp"
   }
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
   "text": "run",
   "ar": "يجري",
   "kind": "word",
   "art": {
    "img": "illustrated/run.webp"
   }
  },
  {
   "text": "jump",
   "ar": "ينطّ",
   "kind": "word",
   "art": {
    "img": "illustrated/jump.webp"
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
   "text": "wash",
   "ar": "يغسل",
   "kind": "word",
   "art": {
    "img": "illustrated/wash.webp"
   }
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
   "text": "baby",
   "ar": "طفل رضيع",
   "kind": "word",
   "art": {
    "img": "illustrated/baby.webp"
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
    "img": "illustrated/thumb.webp"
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
    "img": "illustrated/math.webp"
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
   "art": {}
  },
  {
   "text": "lunch",
   "ar": "غداء",
   "kind": "word",
   "art": {
    "img": "illustrated/rice.webp"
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
  {"text": "book", "ar": "كتاب", "kind": "word", "art": {"svg": "<rect x=\"6\" y=\"6\" width=\"308\" height=\"328\" rx=\"34\" fill=\"#f7efe0\"/><rect x=\"74\" y=\"92\" width=\"172\" height=\"156\" rx=\"14\" fill=\"#3887dc\" stroke=\"rgba(0,0,0,.14)\" stroke-width=\"3\"/><rect x=\"90\" y=\"108\" width=\"140\" height=\"124\" rx=\"8\" fill=\"#f7f6ed\"/><path d=\"M160 108v124\" stroke=\"#c9c3b0\" stroke-width=\"5\"/><path d=\"M104 128h40M104 146h40M104 164h40M176 128h40M176 146h40M176 164h40\" stroke=\"#b9c6d6\" stroke-width=\"7\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"92\" width=\"18\" height=\"156\" rx=\"8\" fill=\"#2b6cb0\"/>"}},
  {"text": "pen", "ar": "قلم", "kind": "word", "art": {"img": "illustrated/pen.webp"}},
  {"text": "bag", "ar": "شنطة", "kind": "word", "art": {"img": "illustrated/schoolbag.webp"}},
  {"text": "desk", "ar": "مكتب", "kind": "word", "art": {"svg": "<rect x=\"6\" y=\"6\" width=\"308\" height=\"328\" rx=\"34\" fill=\"#f7efe0\"/><rect x=\"66\" y=\"126\" width=\"188\" height=\"24\" rx=\"8\" fill=\"#b5793f\" stroke=\"rgba(0,0,0,.14)\" stroke-width=\"3\"/><rect x=\"84\" y=\"150\" width=\"18\" height=\"86\" rx=\"6\" fill=\"#8a5a2b\"/><rect x=\"218\" y=\"150\" width=\"18\" height=\"86\" rx=\"6\" fill=\"#8a5a2b\"/><rect x=\"150\" y=\"150\" width=\"66\" height=\"58\" rx=\"8\" fill=\"#9c6733\"/><rect x=\"158\" y=\"160\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#f7f6ed\" opacity=\".8\"/><rect x=\"158\" y=\"180\" width=\"50\" height=\"14\" rx=\"6\" fill=\"#f7f6ed\" opacity=\".55\"/><rect x=\"104\" y=\"96\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#3887dc\"/><rect x=\"108\" y=\"90\" width=\"38\" height=\"8\" rx=\"4\" fill=\"#2b6cb0\"/>"}}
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
