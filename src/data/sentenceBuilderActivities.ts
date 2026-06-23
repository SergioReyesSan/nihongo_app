import type { SentenceBuilderActivity } from '@/types/learning'

export const dashboardSentenceBuilderActivity: SentenceBuilderActivity = {
  id: 'n5-office-return-builder',
  type: 'sentence_builder',
  prompt: 'I am returning to the office.',
  target: {
    kanji: '会社に戻ります。',
    hiragana: 'かいしゃにもどります。',
    romaji: 'kaisha ni modorimasu.',
    english: 'I am returning to the office.',
  },
  tokens: [
    {
      id: 'office-destination',
      line: {
        kanji: '会社に',
        hiragana: 'かいしゃに',
        romaji: 'kaisha ni',
        english: 'to the office',
      },
    },
    {
      id: 'return-polite',
      line: {
        kanji: '戻ります。',
        hiragana: 'もどります。',
        romaji: 'modorimasu.',
        english: 'return',
      },
    },
    {
      id: 'office-location',
      line: {
        kanji: '会社で',
        hiragana: 'かいしゃで',
        romaji: 'kaisha de',
        english: 'at the office',
      },
    },
  ],
  solutionTokenIds: ['office-destination', 'return-polite'],
  feedback: 'Great job!',
}