// src/data/spanish-2/games.ts

// ═══════════════════════════════════════
// 🇪🇸 الألعاب والهوايات - Plaza Mayor Salamanca
// ═══════════════════════════════════════
// المنهج: Instituto Cervantes / MCER A1.1
// المرجع: Plan Curricular - Nociones específicas 9.3 (Ocio y aficiones)
// 15 لعبة وهواية = 3 مجموعات × 5 عناصر
// مناسب للأطفال 7-8 سنوات
// الدرس: es-mayor-games
// 🆕 الميزة اللغوية: Juego (ألعب) + Me gusta (أنا بحب)
// 🎓 المنهج: Communicative Approach (الجرامر في السياق)
// ═══════════════════════════════════════

export interface SpanishGameItem {
  // الكلمة الأساسية
  word: string;          // Pelota
  wordAr: string;        // كرة
  emoji: string;         // 🏐
  imageName: string;     // pelota

  // الجملة الكاملة (للجرامر في السياق)
  sentenceEs: string;          // Juego con la pelota
  sentenceAr: string;          // ألعب بالكرة
  sentenceWords: string[];     // ["Juego", "con", "la", "pelota"]
  sentenceDistractors: string[]; // ["el", "una", "corro"]

  // شرح مصغر للجرامر
  grammarHint: {
    pattern: string;     // "Juego + con + la + juego"
    patternAr: string;   // "ألعب + بـ + الـ + لعبة"
  };

  // معلومات إضافية
  category: 'Juguetes' | 'JuegosActivos' | 'Hobbies';
  categoryAr: string;
  gender: 'M' | 'F';     // مذكر / مؤنث (el/la)

  // التصميم
  color: string;
  gradient: [string, string];
}

export interface SpanishGameGroup {
  items: SpanishGameItem[];
  title: string;
  titleEs: string;
  groupId: number;

  grammarFocus: {
    pattern: string;
    patternAr: string;
    description: string;
  };
}

export const SPANISH_GAMES: SpanishGameItem[] = [
  // ═══════════════════════════════════════
  // 🧸 المجموعة الأولى: الألعاب (Juguetes)
  // 🎓 الجرامر: Juego + con + el/la/los + juego (حرف الجر con مع التذكير والتأنيث)
  // ═══════════════════════════════════════
  {
    word: 'Pelota',
    wordAr: 'كرة',
    emoji: '🏐',
    imageName: 'pelota',
    sentenceEs: 'Juego con la pelota',
    sentenceAr: 'ألعب بالكرة',
    sentenceWords: ['Juego', 'con', 'la', 'pelota'],
    sentenceDistractors: ['el', 'una', 'corro'],
    grammarHint: {
      pattern: 'Juego + con + la + juego',
      patternAr: 'ألعب + بـ + الـ + لعبة',
    },
    category: 'Juguetes',
    categoryAr: 'ألعاب',
    gender: 'F',
    color: '#F59E0B',
    gradient: ['#FBBF24', '#B45309'],
  },
  {
    word: 'Muñeca',
    wordAr: 'دمية',
    emoji: '🪆',
    imageName: 'muneca',
    sentenceEs: 'Juego con la muñeca',
    sentenceAr: 'ألعب بالدمية',
    sentenceWords: ['Juego', 'con', 'la', 'muñeca'],
    sentenceDistractors: ['el', 'un', 'salto'],
    grammarHint: {
      pattern: 'Juego + con + la + juego',
      patternAr: 'ألعب + بـ + الـ + لعبة',
    },
    category: 'Juguetes',
    categoryAr: 'ألعاب',
    gender: 'F',
    color: '#EC4899',
    gradient: ['#F472B6', '#BE185D'],
  },
  {
    word: 'Osito',
    wordAr: 'دبدوب',
    emoji: '🧸',
    imageName: 'osito',
    sentenceEs: 'Juego con el osito',
    sentenceAr: 'ألعب بالدبدوب',
    sentenceWords: ['Juego', 'con', 'el', 'osito'],
    sentenceDistractors: ['la', 'una', 'nado'],
    grammarHint: {
      pattern: 'Juego + con + el + juego',
      patternAr: 'ألعب + بـ + الـ + لعبة',
    },
    category: 'Juguetes',
    categoryAr: 'ألعاب',
    gender: 'M',
    color: '#8B5CF6',
    gradient: ['#A78BFA', '#6D28D9'],
  },
  {
    word: 'Rompecabezas',
    wordAr: 'بازل',
    emoji: '🧩',
    imageName: 'rompecabezas',
    sentenceEs: 'Juego con el rompecabezas',
    sentenceAr: 'ألعب بالبازل',
    sentenceWords: ['Juego', 'con', 'el', 'rompecabezas'],
    sentenceDistractors: ['la', 'un', 'libro'],
    grammarHint: {
      pattern: 'Juego + con + el + juego',
      patternAr: 'ألعب + بـ + الـ + لعبة',
    },
    category: 'Juguetes',
    categoryAr: 'ألعاب',
    gender: 'M',
    color: '#10B981',
    gradient: ['#34D399', '#047857'],
  },
  {
    word: 'Videojuegos',
    wordAr: 'ألعاب فيديو',
    emoji: '🎮',
    imageName: 'videojuegos',
    sentenceEs: 'Juego con los videojuegos',
    sentenceAr: 'ألعب ألعاب الفيديو',
    sentenceWords: ['Juego', 'con', 'los', 'videojuegos'],
    sentenceDistractors: ['las', 'una', 'mesa'],
    grammarHint: {
      pattern: 'Juego + con + los + juegos',
      patternAr: 'ألعب + بـ + الـ + ألعاب',
    },
    category: 'Juguetes',
    categoryAr: 'ألعاب',
    gender: 'M',
    color: '#3B82F6',
    gradient: ['#60A5FA', '#1E40AF'],
  },

  // ═══════════════════════════════════════
  // ⚽ المجموعة الثانية: ألعاب الحركة (Juegos y Deportes)
  // 🎓 الجرامر: Juego + al/a la + juego (الانكماش al = a + el)
  // ═══════════════════════════════════════
  {
    word: 'Fútbol',
    wordAr: 'كرة القدم',
    emoji: '⚽',
    imageName: 'futbol',
    sentenceEs: 'Juego al fútbol',
    sentenceAr: 'ألعب كرة القدم',
    sentenceWords: ['Juego', 'al', 'fútbol'],
    sentenceDistractors: ['a la', 'con', 'corro'],
    grammarHint: {
      pattern: 'Juego + al + juego',
      patternAr: 'ألعب + الـ + لعبة',
    },
    category: 'JuegosActivos',
    categoryAr: 'ألعاب حركة',
    gender: 'M',
    color: '#DC2626',
    gradient: ['#EF4444', '#991B1B'],
  },
  {
    word: 'Baloncesto',
    wordAr: 'كرة السلة',
    emoji: '🏀',
    imageName: 'baloncesto',
    sentenceEs: 'Juego al baloncesto',
    sentenceAr: 'ألعب كرة السلة',
    sentenceWords: ['Juego', 'al', 'baloncesto'],
    sentenceDistractors: ['a la', 'el', 'nado'],
    grammarHint: {
      pattern: 'Juego + al + juego',
      patternAr: 'ألعب + الـ + لعبة',
    },
    category: 'JuegosActivos',
    categoryAr: 'ألعاب حركة',
    gender: 'M',
    color: '#2563EB',
    gradient: ['#3B82F6', '#1E3A8A'],
  },
  {
    word: 'Escondite',
    wordAr: 'الغميضة',
    emoji: '🫣',
    imageName: 'escondite',
    sentenceEs: 'Juego al escondite',
    sentenceAr: 'ألعب الغميضة',
    sentenceWords: ['Juego', 'al', 'escondite'],
    sentenceDistractors: ['a la', 'con', 'salto'],
    grammarHint: {
      pattern: 'Juego + al + juego',
      patternAr: 'ألعب + الـ + لعبة',
    },
    category: 'JuegosActivos',
    categoryAr: 'ألعاب حركة',
    gender: 'M',
    color: '#059669',
    gradient: ['#10B981', '#065F46'],
  },
  {
    word: 'Rayuela',
    wordAr: 'الحجلة',
    emoji: '🔢',
    imageName: 'rayuela',
    sentenceEs: 'Juego a la rayuela',
    sentenceAr: 'ألعب الحجلة',
    sentenceWords: ['Juego', 'a la', 'rayuela'],
    sentenceDistractors: ['al', 'con', 'libro'],
    grammarHint: {
      pattern: 'Juego + a la + juego',
      patternAr: 'ألعب + الـ + لعبة (مؤنث: a la مش al)',
    },
    category: 'JuegosActivos',
    categoryAr: 'ألعاب حركة',
    gender: 'F',
    color: '#7C3AED',
    gradient: ['#A78BFA', '#5B21B6'],
  },
  {
    word: 'Parchís',
    wordAr: 'البارشيس',
    emoji: '🎲',
    imageName: 'parchis',
    sentenceEs: 'Juego al parchís',
    sentenceAr: 'ألعب البارشيس',
    sentenceWords: ['Juego', 'al', 'parchís'],
    sentenceDistractors: ['a la', 'el', 'mesa'],
    grammarHint: {
      pattern: 'Juego + al + juego',
      patternAr: 'ألعب + الـ + لعبة',
    },
    category: 'JuegosActivos',
    categoryAr: 'ألعاب حركة',
    gender: 'M',
    color: '#D97706',
    gradient: ['#F59E0B', '#92400E'],
  },

  // ═══════════════════════════════════════
  // 🎨 المجموعة الثالثة: الهوايات (Hobbies)
  // 🎓 الجرامر: Me gusta + el/la + hobby (التعبير عن التفضيل)
  // ═══════════════════════════════════════
  {
    word: 'Dibujo',
    wordAr: 'رسم',
    emoji: '🎨',
    imageName: 'dibujo',
    sentenceEs: 'Me gusta el dibujo',
    sentenceAr: 'بحب الرسم',
    sentenceWords: ['Me', 'gusta', 'el', 'dibujo'],
    sentenceDistractors: ['la', 'una', 'Juego'],
    grammarHint: {
      pattern: 'Me gusta + el + hobby',
      patternAr: 'بحب + الـ + هواية',
    },
    category: 'Hobbies',
    categoryAr: 'هوايات',
    gender: 'M',
    color: '#0891B2',
    gradient: ['#06B6D4', '#155E75'],
  },
  {
    word: 'Lectura',
    wordAr: 'قراءة',
    emoji: '📚',
    imageName: 'lectura',
    sentenceEs: 'Me gusta la lectura',
    sentenceAr: 'بحب القراءة',
    sentenceWords: ['Me', 'gusta', 'la', 'lectura'],
    sentenceDistractors: ['el', 'un', 'Juego'],
    grammarHint: {
      pattern: 'Me gusta + la + hobby',
      patternAr: 'بحب + الـ + هواية',
    },
    category: 'Hobbies',
    categoryAr: 'هوايات',
    gender: 'F',
    color: '#DB2777',
    gradient: ['#EC4899', '#9D174D'],
  },
  {
    word: 'Música',
    wordAr: 'موسيقى',
    emoji: '🎵',
    imageName: 'musica',
    sentenceEs: 'Me gusta la música',
    sentenceAr: 'بحب الموسيقى',
    sentenceWords: ['Me', 'gusta', 'la', 'música'],
    sentenceDistractors: ['el', 'una', 'Juego'],
    grammarHint: {
      pattern: 'Me gusta + la + hobby',
      patternAr: 'بحب + الـ + هواية',
    },
    category: 'Hobbies',
    categoryAr: 'هوايات',
    gender: 'F',
    color: '#65A30D',
    gradient: ['#84CC16', '#3F6212'],
  },
  {
    word: 'Baile',
    wordAr: 'رقص',
    emoji: '💃',
    imageName: 'baile',
    sentenceEs: 'Me gusta el baile',
    sentenceAr: 'بحب الرقص',
    sentenceWords: ['Me', 'gusta', 'el', 'baile'],
    sentenceDistractors: ['la', 'una', 'Juego'],
    grammarHint: {
      pattern: 'Me gusta + el + hobby',
      patternAr: 'بحب + الـ + هواية',
    },
    category: 'Hobbies',
    categoryAr: 'هوايات',
    gender: 'M',
    color: '#EA580C',
    gradient: ['#F97316', '#9A3412'],
  },
  {
    word: 'Natación',
    wordAr: 'سباحة',
    emoji: '🏊',
    imageName: 'natacion',
    sentenceEs: 'Me gusta la natación',
    sentenceAr: 'بحب السباحة',
    sentenceWords: ['Me', 'gusta', 'la', 'natación'],
    sentenceDistractors: ['el', 'un', 'Juego'],
    grammarHint: {
      pattern: 'Me gusta + la + hobby',
      patternAr: 'بحب + الـ + هواية',
    },
    category: 'Hobbies',
    categoryAr: 'هوايات',
    gender: 'F',
    color: '#4F46E5',
    gradient: ['#6366F1', '#312E81'],
  },
];

export const SPANISH_GAMES_GROUPS: SpanishGameGroup[] = [
  {
    items: SPANISH_GAMES.slice(0, 5),
    title: 'الألعاب',
    titleEs: 'Grupo 1: Juguetes',
    groupId: 0,
    grammarFocus: {
      pattern: 'Juego + con + el/la + juego',
      patternAr: 'ألعب + بـ + الـ + لعبة',
      description: 'تعلم الفعل Juego (ألعب) مع حرف الجر con (بـ) والتذكير والتأنيث',
    },
  },
  {
    items: SPANISH_GAMES.slice(5, 10),
    title: 'ألعاب الحركة',
    titleEs: 'Grupo 2: Juegos y Deportes',
    groupId: 1,
    grammarFocus: {
      pattern: 'Juego + al/a la + juego',
      patternAr: 'ألعب + الـ + لعبة',
      description: 'الانكماش الشهير: al = a + el، وللمؤنث بنقول a la',
    },
  },
  {
    items: SPANISH_GAMES.slice(10, 15),
    title: 'الهوايات',
    titleEs: 'Grupo 3: Hobbies',
    groupId: 2,
    grammarFocus: {
      pattern: 'Me gusta + el/la + hobby',
      patternAr: 'بحب + الـ + هواية',
      description: 'التعبير عن التفضيل مع Me gusta (أنا بحب)',
    },
  },
];

// ═══════════════════════════════════════
// 🎨 ألوان غامقة للنصوص
// ═══════════════════════════════════════
export const DARK_SPANISH_GAMES_COLORS: Record<string, string> = {
  '#F59E0B': '#78350F',
  '#EC4899': '#831843',
  '#8B5CF6': '#4C1D95',
  '#10B981': '#064E3B',
  '#3B82F6': '#1E3A8A',
  '#DC2626': '#7F1D1D',
  '#2563EB': '#1E3A8A',
  '#059669': '#064E3B',
  '#7C3AED': '#4C1D95',
  '#D97706': '#78350F',
  '#0891B2': '#164E63',
  '#DB2777': '#831843',
  '#65A30D': '#365314',
  '#EA580C': '#7C2D12',
  '#4F46E5': '#312E81',
};

export function getDarkSpanishGamesColor(originalColor: string): string {
  return DARK_SPANISH_GAMES_COLORS[originalColor] || originalColor;
}

// ═══════════════════════════════════════
// 🔧 Helpers
// ═══════════════════════════════════════

export function getSpanishGamesByWord(word: string): SpanishGameItem | undefined {
  return SPANISH_GAMES.find(
    (item) => item.word.toLowerCase() === word.trim().toLowerCase()
  );
}

export function generateSpanishGamesChoices(
  correctWord: string,
  count: number = 3
): SpanishGameItem[] {
  const correctItem = getSpanishGamesByWord(correctWord);
  if (!correctItem) return [];

  const allItems = SPANISH_GAMES.filter((p) => p.word !== correctWord);
  const shuffled = allItems.sort(() => Math.random() - 0.5);
  const wrongChoices = shuffled.slice(0, count - 1);
  const choices = [...wrongChoices, correctItem];

  return choices.sort(() => Math.random() - 0.5);
}

export function generateGamesSentenceWordPool(item: SpanishGameItem): string[] {
  return [...item.sentenceWords, ...item.sentenceDistractors]
    .sort(() => Math.random() - 0.5);
}

export function checkGamesSentenceOrder(selected: string[], correct: string[]): boolean {
  if (selected.length !== correct.length) return false;
  return selected.every((word, i) => word === correct[i]);
}

// ═══════════════════════════════════════
// 📊 ثوابت الدرس
// ═══════════════════════════════════════
export const TOTAL_SPANISH_GAMES = SPANISH_GAMES.length; // 15
export const TOTAL_SPANISH_GAMES_GROUPS = SPANISH_GAMES_GROUPS.length; // 3
export const PHASES_PER_SPANISH_GAMES = 3; // listen + build + speak
export const TOTAL_ANSWERS_PER_SPANISH_GAMES_LESSON =
  TOTAL_SPANISH_GAMES * PHASES_PER_SPANISH_GAMES; // 45
