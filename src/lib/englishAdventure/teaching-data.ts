// Single source for English lessons 3-25 per-word teaching. Plain data, no imports.
// Both the iframe renderer and the shared plan import teachingItemsFor(lessonId).
// Stage IDs per item index i: learn:<i>:write, learn:<i>:speech, learn:<i>:use. All three expect item.text.
export type TeachingArt={img?:string;emoji?:string;swatch?:string;text?:string;label?:string;svg?:string};
export type TeachingItem={text:string;ar:string;kind:'word'|'sentence';art?:TeachingArt};
export const teachingLessonIds=["family","colours","body","home-rooms","home-furniture","school-tools","positions","classroom-mission","garden-pets","garden-wildlife","garden-actions","garden-picnic","garden-cafe","town-places","town-transport","town-clothes","town-weather","town-clock","festival-days","festival-routine","festival-feelings","festival-hobbies","festival-birthday"] as const;
const data:Record<string,TeachingItem[]>={
 "u1l1": [
  {"text": "book", "ar": "كتاب", "kind": "word", "art": {"img": "illustrated/book.webp"}},
  {"text": "pen", "ar": "قلم", "kind": "word", "art": {"img": "illustrated/pen.webp"}},
  {"text": "bag", "ar": "شنطة", "kind": "word", "art": {"img": "illustrated/bag.webp"}},
  {"text": "desk", "ar": "مكتب", "kind": "word", "art": {"img": "illustrated/desk.webp"}}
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
