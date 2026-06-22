import type { Lesson } from '@/types/learning';

export const N5_11_Lesson: Lesson = {
  id: 'N5-11',
  level: 'N5',
  title: 'Family and People (家族と人々)',
  scenario: 'Learning how to introduce family members and talk about people using appropriate terms.',
  canDoStatements: [
    'Introduce family members.',
    'Use "ga imasu" to say someone exists.',
  ],
  culturalNotes: [
    'When talking about your own family to others, use humble terms like "chichi" or "haha".',
  ],
  grammarDetails: [
    {
      pattern: '～の',
      meaning: 'Possessive particle, similar to "of" or "’s" in English.',
      example: {
        kanji: '私の父です。',
        hiragana: 'わたしのちちです。',
        romaji: 'watashi no chichi desu.',
        english: 'He is my father.',
      },
    },
    {
      pattern: '～がいます',
      meaning: 'Used to express the existence of people or animals.',
      example: {
        kanji: '弟がいます。',
        hiragana: 'おとうとがいます。',
        romaji: 'otouto ga imasu.',
        english: 'I have a younger brother.',
      },
    },
  ],
  grammarPoints: ['～の', '～がいます'],
  vocabulary: [
    {
      kanji: '家族',
      hiragana: 'かぞく',
      romaji: 'kazoku',
      english: 'family',
    },
    {
      kanji: '両親',
      hiragana: 'りょうしん',
      romaji: 'ryoushin',
      english: 'parents',
    },
    {
      kanji: '父',
      hiragana: 'ちち',
      romaji: 'chichi',
      english: 'father',
    },
    {
      kanji: '母',
      hiragana: 'はは',
      romaji: 'haha',
      english: 'mother',
    },
    {
      kanji: '兄',
      hiragana: 'あに',
      romaji: 'ani',
      english: 'older brother',
    },
    {
      kanji: '姉',
      hiragana: 'あね',
      romaji: 'ane',
      english: 'older sister',
    },
    {
      kanji: '弟',
      hiragana: 'おとうと',
      romaji: 'otouto',
      english: 'younger brother',
    },
    {
      kanji: '妹',
      hiragana: 'いもうと',
      romaji: 'imouto',
      english: 'younger sister',
    },
  ],
  practiceLines: [
    {
      kanji: '私の家族は五人です。',
      hiragana: 'わたしのかぞくはごにんです。',
      romaji: 'watashi no kazoku wa gonin desu.',
      english: 'There are five people in my family.',
    },
    {
      kanji: '兄は学生です。',
      hiragana: 'あにはがくせいです。',
      romaji: 'ani wa gakusei desu.',
      english: 'My older brother is a student.',
    },
  ],
  activities: [
    {
      id: 'n5-11-brother-builder',
      type: 'sentence_builder',
      prompt: 'Build: My older brother is a student.',
      target: {
        kanji: '兄は学生です。',
        hiragana: 'あにはがくせいです。',
        romaji: 'ani wa gakusei desu.',
        english: 'My older brother is a student.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: '兄は',
            hiragana: 'あには',
            romaji: 'ani wa',
            english: 'older brother',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '学生です。',
            hiragana: 'がくせいです。',
            romaji: 'gakusei desu.',
            english: 'is a student.',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '弟は',
            hiragana: 'おとうとは',
            romaji: 'otouto wa',
            english: 'younger brother',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2'],
    },
    {
      id: 'n5-11-parents-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "parents" in Japanese?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '両親',
            hiragana: 'りょうしん',
            romaji: 'ryoushin',
            english: 'parents',
          },
          isCorrect: true,
          feedback: 'Correct! 両親 (ryoushin) means parents.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '家族',
            hiragana: 'かぞく',
            romaji: 'kazoku',
            english: 'family',
          },
          isCorrect: false,
          feedback: 'Incorrect. 家族 (kazoku) means family.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '友達',
            hiragana: 'ともだち',
            romaji: 'tomodachi',
            english: 'friend',
          },
          isCorrect: false,
          feedback: 'Incorrect. 友達 (tomodachi) means friend.',
        },
      ],
    },
    {
      id: 'n5-11-sister-particle',
      type: 'particle_sniper',
      prompt: 'Choose the particle for existence of a person.',
      target: {
        kanji: '妹がいます。',
        hiragana: 'いもうとがいます。',
        romaji: 'imouto ga imasu.',
        english: 'I have a younger sister.',
      },
      beforeGap: {
        kanji: '妹',
        hiragana: 'いもうと',
        romaji: 'imouto',
        english: 'younger sister',
      },
      afterGap: {
        kanji: 'います。',
        hiragana: 'います。',
        romaji: 'imasu.',
        english: 'exists',
      },
      choices: [
        {
          particle: 'が',
          romaji: 'ga',
          isCorrect: true,
          explanation: 'が marks the subject in existence sentences (います/あります).',
        },
        {
          particle: 'を',
          romaji: 'o',
          isCorrect: false,
          explanation: 'を is for direct objects.',
        },
        {
          particle: 'に',
          romaji: 'ni',
          isCorrect: false,
          explanation: 'に marks location or time.',
        },
      ],
    },
    {
      id: 'n5-11-mother-builder',
      type: 'sentence_builder',
      prompt: 'Build: My mother is a teacher.',
      target: {
        kanji: '母は先生です。',
        hiragana: 'はははせんせいです。',
        romaji: 'haha wa sensei desu.',
        english: 'My mother is a teacher.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: '母は',
            hiragana: 'ははは',
            romaji: 'haha wa',
            english: 'mother',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '先生です。',
            hiragana: 'せんせいです。',
            romaji: 'sensei desu.',
            english: 'is a teacher.',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '父は',
            hiragana: 'ちちは',
            romaji: 'chichi wa',
            english: 'father',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2'],
    },
  ],
};
