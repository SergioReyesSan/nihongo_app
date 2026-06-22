import type { Lesson, MultipleChoiceActivity, SentenceBuilderActivity } from '@/types/learning'

export const n5SelfIntroductionBuilder: SentenceBuilderActivity = {
  id: 'n5-01-international-student-builder',
  type: 'sentence_builder',
  prompt: 'I am an international student.',
  target: {
    kanji: '私は留学生です。',
    hiragana: 'わたしはりゅうがくせいです。',
    romaji: 'watashi wa ryugakusei desu.',
    english: 'I am an international student.',
  },
  tokens: [
    {
      id: 'topic-watashi-wa',
      line: {
        kanji: '私は',
        hiragana: 'わたしは',
        romaji: 'watashi wa',
        english: 'I am',
      },
    },
    {
      id: 'international-student',
      line: {
        kanji: '留学生',
        hiragana: 'りゅうがくせい',
        romaji: 'ryugakusei',
        english: 'international student',
      },
    },
    {
      id: 'polite-copula',
      line: {
        kanji: 'です。',
        hiragana: 'です。',
        romaji: 'desu.',
        english: 'am',
      },
    },
    {
      id: 'also-student',
      line: {
        kanji: '学生も',
        hiragana: 'がくせいも',
        romaji: 'gakusei mo',
        english: 'student also',
      },
    },
  ],
  solutionTokenIds: ['topic-watashi-wa', 'international-student', 'polite-copula'],
}

export const n5CheckoutListeningActivity: MultipleChoiceActivity = {
  id: 'n5-02-bento-warming-response',
  type: 'multiple_choice',
  prompt: 'Choose the natural response when the clerk asks whether to heat your bento.',
  listeningCue: {
    kanji: 'お弁当を温めますか。',
    hiragana: 'おべんとうをあたためますか。',
    romaji: 'obento o atatamemasu ka.',
    english: 'Would you like me to heat the bento?',
  },
  options: [
    {
      id: 'please-warm',
      choice: {
        kanji: 'はい、お願いします。',
        hiragana: 'はい、おねがいします。',
        romaji: 'hai, onegai shimasu.',
        english: 'Yes, please.',
      },
      isCorrect: true,
      feedback: 'Natural and polite. お願いします confirms the offered service clearly.',
    },
    {
      id: 'bag-please-wrong-context',
      choice: {
        kanji: '袋をお願いします。',
        hiragana: 'ふくろをおねがいします。',
        romaji: 'fukuro o onegai shimasu.',
        english: 'A bag, please.',
      },
      isCorrect: false,
      feedback: 'This is useful at checkout, but it answers a bag question, not a warming question.',
    },
    {
      id: 'points-card-wrong-context',
      choice: {
        kanji: 'ポイントカードはありません。',
        hiragana: 'ぽいんとかーどはありません。',
        romaji: 'pointo kado wa arimasen.',
        english: 'I do not have a point card.',
      },
      isCorrect: false,
      feedback: 'This answers a different common register question. Listen for 温めますか before choosing.',
    },
  ],
}

export const n5Lessons: Lesson[] = [
  {
    id: 'N5-01',
    level: 'N5',
    title: 'Self-Introductions (自己紹介)',
    scenario: 'A first classroom or workplace introduction where the learner gives a simple identity statement.',
    canDoStatements: ['Say your role using ～は～です.', 'Recognize ～も when another person shares the same role.'],
    culturalNotes: ['Short self-introductions often close with よろしく, even before learners know the longer phrase.'],
    grammarDetails: [
      {
        pattern: '～は～です',
        meaning: 'Marks the topic and identifies it politely.',
        example: {
          kanji: '私は学生です。',
          hiragana: 'わたしはがくせいです。',
          romaji: 'watashi wa gakusei desu.',
          english: 'I am a student.',
        },
      },
      {
        pattern: '～も',
        meaning: 'Adds “also” to show shared information.',
        example: {
          kanji: '私も学生です。',
          hiragana: 'わたしもがくせいです。',
          romaji: 'watashi mo gakusei desu.',
          english: 'I am also a student.',
        },
      },
    ],
    grammarPoints: ['～は～です', '～も'],
    vocabulary: [
      {
        kanji: '私',
        hiragana: 'わたし',
        romaji: 'watashi',
        english: 'I; me',
      },
      {
        kanji: '名前',
        hiragana: 'なまえ',
        romaji: 'namae',
        english: 'name',
      },
      {
        kanji: '出身',
        hiragana: 'しゅっしん',
        romaji: 'shusshin',
        english: 'hometown; origin',
      },
      {
        kanji: '会社員',
        hiragana: 'かいしゃいん',
        romaji: 'kaishain',
        english: 'company employee',
      },
      {
        kanji: '学生',
        hiragana: 'がくせい',
        romaji: 'gakusei',
        english: 'student',
      },
      {
        kanji: 'よろしく',
        hiragana: 'よろしく',
        romaji: 'yoroshiku',
        english: 'nice to meet you',
      },
    ],
    practiceLines: [
      {
        kanji: '私の名前はアナです。',
        hiragana: 'わたしのなまえはあなです。',
        romaji: 'watashi no namae wa Ana desu.',
        english: 'My name is Ana.',
      },
      {
        kanji: '出身はメキシコです。',
        hiragana: 'しゅっしんはめきしこです。',
        romaji: 'shusshin wa Mekishiko desu.',
        english: 'My hometown is Mexico.',
      },
    ],
    activities: [n5SelfIntroductionBuilder],
  },
  {
    id: 'N5-02',
    level: 'N5',
    title: 'Checkout at the Convenience Store (コンビニのレジ)',
    scenario:
      'A busy convenience store checkout where the learner responds to fast, predictable service questions about bags, warming food, point cards, and payment.',
    canDoStatements: [
      'Accept or decline a checkout service using お願いします and 大丈夫です.',
      'Recognize common register prompts for bags, warming food, point cards, and payment.',
      'Choose context-appropriate responses without over-answering.',
    ],
    culturalNotes: [
      '大丈夫です often means “No, thank you” at a register when declining a bag or service.',
      'Cashiers may ask several short questions quickly; learners should listen for the key noun before responding.',
      '電子マネー is common at convenience stores, but cash is still a safe default for beginner roleplay.',
    ],
    grammarDetails: [
      {
        pattern: '～をお願いします',
        meaning: 'Politely asks for a specific item or service.',
        example: {
          kanji: '袋をお願いします。',
          hiragana: 'ふくろをおねがいします。',
          romaji: 'fukuro o onegai shimasu.',
          english: 'A bag, please.',
        },
      },
      {
        pattern: '～は大丈夫です',
        meaning: 'Politely declines an offered item or service.',
        example: {
          kanji: '袋は大丈夫です。',
          hiragana: 'ふくろはだいじょうぶです。',
          romaji: 'fukuro wa daijobu desu.',
          english: 'No bag is fine.',
        },
      },
    ],
    grammarPoints: ['～をお願いします', '～は大丈夫です'],
    vocabulary: [
      {
        kanji: '袋',
        hiragana: 'ふくろ',
        romaji: 'fukuro',
        english: 'bag',
      },
      {
        kanji: '温め',
        hiragana: 'あたため',
        romaji: 'atatame',
        english: 'warming up',
      },
      {
        kanji: 'ポイントカード',
        hiragana: 'ぽいんとかーど',
        romaji: 'pointo kado',
        english: 'point card',
      },
      {
        kanji: 'お会計',
        hiragana: 'おかいけい',
        romaji: 'okaikei',
        english: 'checkout; bill',
      },
      {
        kanji: '電子マネー',
        hiragana: 'でんしまねー',
        romaji: 'denshi mane',
        english: 'electronic money',
      },
      {
        kanji: 'お弁当',
        hiragana: 'おべんとう',
        romaji: 'obento',
        english: 'boxed lunch',
      },
    ],
    practiceLines: [
      {
        kanji: '袋をお願いします。',
        hiragana: 'ふくろをおねがいします。',
        romaji: 'fukuro o onegai shimasu.',
        english: 'A bag, please.',
      },
      {
        kanji: 'ポイントカードはありません。',
        hiragana: 'ぽいんとかーどはありません。',
        romaji: 'pointo kado wa arimasen.',
        english: 'I do not have a point card.',
      },
      {
        kanji: '電子マネーでお願いします。',
        hiragana: 'でんしまねーでおねがいします。',
        romaji: 'denshi mane de onegai shimasu.',
        english: 'Electronic money, please.',
      },
    ],
    activities: [n5CheckoutListeningActivity],
  },
]