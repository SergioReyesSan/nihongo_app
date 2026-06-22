import type { Lesson } from '@/types/learning';

export const N5_06_Lesson: Lesson = {
  id: 'N5-06',
  level: 'N5',
  title: 'Numbers & Counters (数字と数え方)',
  description: 'Learn how to count various objects like food, small items, and flat objects using correct Japanese counters.',
  vocabulary: [
    {
      kanji: '一つ',
      hiragana: 'ひとつ',
      romaji: 'hitotsu',
      english: 'one (general counter)',
    },
    {
      kanji: '二つ',
      hiragana: 'ふたつ',
      romaji: 'futatsu',
      english: 'two (general counter)',
    },
    {
      kanji: '三つ',
      hiragana: 'みっつ',
      romaji: 'mittsu',
      english: 'three (general counter)',
    },
    {
      kanji: '個',
      hiragana: 'こ',
      romaji: 'ko',
      english: 'counter for small, round objects',
    },
    {
      kanji: '枚',
      hiragana: 'まい',
      romaji: 'mai',
      english: 'counter for flat objects (paper, shirts)',
    },
  ],
  activities: [
    {
      id: 'n5-06-act-01',
      type: 'multiple_choice',
      prompt: 'How do you say "Two apples" using a general counter?',
      options: [
        {
          id: 'opt-1',
          choice: { kanji: 'りんごが 二つ あります。', hiragana: 'りんごが ふたつ あります。', romaji: 'ringo ga futatsu arimasu.', english: 'There are two apples.' },
          isCorrect: true,
          feedback: 'Correct! "Futatsu" is a general counter.',
        },
        {
          id: 'opt-2',
          choice: { kanji: 'りんごが 二枚 あります。', hiragana: 'りんごが にまい あります。', romaji: 'ringo ga nimai arimasu.', english: 'There are two sheets of apples.' },
          isCorrect: false,
          feedback: 'Incorrect. "Mai" is for flat objects.',
        },
        {
          id: 'opt-3',
          choice: { kanji: 'りんごが 二人 あります。', hiragana: 'りんごが ふたり あります。', romaji: 'ringo ga futari arimasu.', english: 'There are two people (apples).' },
          isCorrect: false,
          feedback: 'Incorrect. "Futari" is for two people.',
        },
      ],
    },
    {
      id: 'n5-06-act-02',
      type: 'sentence_builder',
      prompt: 'Construct the sentence: "Please give me three sheets of paper."',
      target: { kanji: '紙を三枚ください。', hiragana: 'かみをさんまいください。', romaji: 'kami o sanmai kudasai.', english: 'Please give me three sheets of paper.' },
      tokens: [
        { id: 't1', line: { kanji: '紙を', hiragana: 'かみを', romaji: 'kami o', english: 'paper (obj)' } },
        { id: 't2', line: { kanji: '三枚', hiragana: 'さんまい', romaji: 'sanmai', english: 'three sheets' } },
        { id: 't3', line: { kanji: 'ください', hiragana: 'ください', romaji: 'kudasai', english: 'please give me' } },
        { id: 't4', line: { kanji: '。', hiragana: '。', romaji: '.', english: '.' } },
      ],
      solutionTokenIds: ['t1', 't2', 't3', 't4'],
    },
  ],
};
