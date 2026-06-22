import type { Lesson, SentenceBuilderActivity } from '@/types/learning'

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

export const n5Lessons: Lesson[] = [
  {
    id: 'N5-01',
    level: 'N5',
    title: 'Self-Introductions (自己紹介)',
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
    activities: [n5SelfIntroductionBuilder],
  },
]