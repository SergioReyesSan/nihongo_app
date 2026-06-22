import type { Lesson } from '@/types/learning';

export const N5_101_Lesson: Lesson = {
  id: 'N5-101',
  level: 'N5',
  title: 'Colors and Descriptions (色と形容詞)',
  scenario: 'Describing objects by their color and basic qualities.',
  canDoStatements: [
    'Describe colors.',
    'Use basic adjectives to describe objects.',
  ],
  culturalNotes: [
    'Colors are a fundamental part of describing the world around you.',
  ],
  grammarDetails: [
    {
      pattern: '～は～です',
      meaning: 'X is Y.',
      example: {
        kanji: '本は赤いです。',
        hiragana: 'ほんはあかいです。',
        romaji: 'hon wa akai desu.',
        english: 'The book is red.',
      },
    },
    {
      pattern: '～は～です',
      meaning: 'X is Y (adjective).',
      example: {
        kanji: '車は新しいです。',
        hiragana: 'くるまはあたらしいです。',
        romaji: 'kuruma wa atarashii desu.',
        english: 'The car is new.',
      },
    },
  ],
  grammarPoints: ['～は～です'],
  vocabulary: [
    {
      kanji: '赤',
      hiragana: 'あか',
      romaji: 'aka',
      english: 'red',
    },
    {
      kanji: '青',
      hiragana: 'あお',
      romaji: 'ao',
      english: 'blue',
    },
    {
      kanji: '白',
      hiragana: 'しろ',
      romaji: 'shiro',
      english: 'white',
    },
    {
      kanji: '黒',
      hiragana: 'くろ',
      romaji: 'kuro',
      english: 'black',
    },
    {
      kanji: '大きい',
      hiragana: 'おおきい',
      romaji: 'ookii',
      english: 'big',
    },
    {
      kanji: '小さい',
      hiragana: 'ちいさい',
      romaji: 'chiisai',
      english: 'small',
    },
    {
      kanji: '新しい',
      hiragana: 'あたらしい',
      romaji: 'atarashii',
      english: 'new',
    },
    {
      kanji: '古い',
      hiragana: 'ふるい',
      romaji: 'furui',
      english: 'old',
    },
  ],
  practiceLines: [
    {
      kanji: '空は青いです。',
      hiragana: 'そらはあおいです。',
      romaji: 'sora wa aoii desu.',
      english: 'The sky is blue.',
    },
    {
      kanji: '猫は白いです。',
      hiragana: 'ねこはしろいです。',
      romaji: 'neko wa shiroi desu.',
      english: 'The cat is white.',
    },
  ],
  activities: [
    {
      id: 'n5-101-color-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "blue" in Japanese?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '青',
            hiragana: 'あお',
            romaji: 'ao',
            english: 'blue',
          },
          isCorrect: true,
          feedback: 'Correct! 青 (ao) is blue.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '赤',
            hiragana: 'あか',
            romaji: 'aka',
            english: 'red',
          },
          isCorrect: false,
          feedback: 'Incorrect. 赤 (aka) is red.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '白',
            hiragana: 'しろ',
            romaji: 'shiro',
            english: 'white',
          },
          isCorrect: false,
          feedback: 'Incorrect. 白 (shiro) is white.',
        },
      ],
    },
    {
      id: 'n5-101-old-book-builder',
      type: 'sentence_builder',
      prompt: 'Build: This book is old.',
      target: {
        kanji: 'この本は古いです。',
        hiragana: 'このほんはふるいです。',
        romaji: 'kono hon wa furui desu.',
        english: 'This book is old.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: 'この本は',
            hiragana: 'このほんは',
            romaji: 'kono hon wa',
            english: 'this book is',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '古いです。',
            hiragana: 'ふるいです。',
            romaji: 'furui desu.',
            english: 'old.',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '新しいです。',
            hiragana: 'あたらしいです。',
            romaji: 'atarashii desu.',
            english: 'is new.',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2'],
    },
    {
      id: 'n5-101-car-color-particle',
      type: 'particle_sniper',
      prompt: 'Choose the particle for color description.',
      target: {
        kanji: '車は赤いです。',
        hiragana: 'くるまはあかいです。',
        romaji: 'kuruma wa akai desu.',
        english: 'The car is red.',
      },
      beforeGap: {
        kanji: '車',
        hiragana: 'くるま',
        romaji: 'kuruma',
        english: 'car',
      },
      afterGap: {
        kanji: '赤いです。',
        hiragana: 'あかいです。',
        romaji: 'akai desu.',
        english: 'is red.',
      },
      choices: [
        {
          particle: 'は',
          romaji: 'wa',
          isCorrect: true,
          explanation: 'は marks the topic (the car).',
        },
        {
          particle: 'を',
          romaji: 'o',
          isCorrect: false,
          explanation: 'を marks a direct object.',
        },
        {
          particle: 'が',
          romaji: 'ga',
          isCorrect: false,
          explanation: 'が marks the subject, but は is more natural for topic description here.',
        },
      ],
    },
    {
      id: 'n5-101-big-small-choice',
      type: 'multiple_choice',
      prompt: 'Choose the word for "big".',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '大きい',
            hiragana: 'おおきい',
            romaji: 'ookii',
            english: 'big',
          },
          isCorrect: true,
          feedback: 'Correct! 大きい (ookii) is big.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '小さい',
            hiragana: 'ちいさい',
            romaji: 'chiisai',
            english: 'small',
          },
          isCorrect: false,
          feedback: 'Incorrect. 小さい (chiisai) is small.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '新しい',
            hiragana: 'あたらしい',
            romaji: 'atarashii',
            english: 'new',
          },
          isCorrect: false,
          feedback: 'Incorrect. 新しい (atarashii) is new.',
        },
      ],
    },
  ],
};
