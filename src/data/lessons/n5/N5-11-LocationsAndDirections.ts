import type { Lesson } from '@/types/learning';

export const N5_11_Lesson: Lesson = {
  id: 'N5-11',
  level: 'N5',
  title: 'Locations and Directions (場所と方向)',
  scenario: 'Asking for and understanding directions to various places.',
  canDoStatements: [
    'Ask where something is.',
    'Understand basic directions like left, right, and straight.',
  ],
  culturalNotes: [
    'In Japan, being able to ask for directions is crucial, especially in complex train stations.',
  ],
  grammarDetails: [
    {
      pattern: '～にあります',
      meaning: 'Used to express the existence of inanimate objects.',
      example: {
        kanji: 'トイレはあそこにあります。',
        hiragana: 'といれはあそこにあります。',
        romaji: 'toire wa asoko ni arimasu.',
        english: 'The restroom is over there.',
      },
    },
    {
      pattern: '～へ行きます',
      meaning: 'To go to a destination.',
      example: {
        kanji: '駅へ行きます。',
        hiragana: 'えきへいきます。',
        romaji: 'eki e ikimasu.',
        english: 'I go to the station.',
      },
    },
  ],
  grammarPoints: ['～にあります', '～へ行きます'],
  vocabulary: [
    {
      kanji: 'ここ',
      hiragana: 'ここ',
      romaji: 'koko',
      english: 'here',
    },
    {
      kanji: 'そこ',
      hiragana: 'そこ',
      romaji: 'soko',
      english: 'there',
    },
    {
      kanji: 'あそこ',
      hiragana: 'あそこ',
      romaji: 'asoko',
      english: 'over there',
    },
    {
      kanji: 'どこ',
      hiragana: 'どこ',
      romaji: 'doko',
      english: 'where',
    },
    {
      kanji: '右',
      hiragana: 'みぎ',
      romaji: 'migi',
      english: 'right',
    },
    {
      kanji: '左',
      hiragana: 'ひだり',
      romaji: 'hidari',
      english: 'left',
    },
    {
      kanji: 'まっすぐ',
      hiragana: 'まっすぐ',
      romaji: 'massugu',
      english: 'straight',
    },
    {
      kanji: '前',
      hiragana: 'まえ',
      romaji: 'mae',
      english: 'front',
    },
    {
      kanji: '後ろ',
      hiragana: 'うしろ',
      romaji: 'ushiro',
      english: 'behind',
    },
  ],
  practiceLines: [
    {
      kanji: 'コンビニはあそこにあります。',
      hiragana: 'こんびにはあそこにあります。',
      romaji: 'konbini wa asoko ni arimasu.',
      english: 'The convenience store is over there.',
    },
    {
      kanji: '駅へまっすぐ行きます。',
      hiragana: 'えきへまっすぐいきます。',
      romaji: 'eki e massugu ikimasu.',
      english: 'Go straight to the station.',
    },
  ],
  activities: [
    {
      id: 'n5-11-direction-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "right" in Japanese?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '右',
            hiragana: 'みぎ',
            romaji: 'migi',
            english: 'right',
          },
          isCorrect: true,
          feedback: 'Correct! 右 (migi) is right.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '左',
            hiragana: 'ひだり',
            romaji: 'hidari',
            english: 'left',
          },
          isCorrect: false,
          feedback: 'Incorrect. 左 (hidari) is left.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '前',
            hiragana: 'まえ',
            romaji: 'mae',
            english: 'front',
          },
          isCorrect: false,
          feedback: 'Incorrect. 前 (mae) is front.',
        },
      ],
    },
    {
      id: 'n5-11-location-builder',
      type: 'sentence_builder',
      prompt: 'Build: The restroom is over there.',
      target: {
        kanji: 'トイレはあそこにあります。',
        hiragana: 'といれはあそこにあります。',
        romaji: 'toire wa asoko ni arimasu.',
        english: 'The restroom is over there.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: 'トイレは',
            hiragana: 'といれは',
            romaji: 'toire wa',
            english: 'the restroom is',
          },
        },
        {
          id: 't2',
          line: {
            kanji: 'あそこに',
            hiragana: 'あそこに',
            romaji: 'asoko ni',
            english: 'over there',
          },
        },
        {
          id: 't3',
          line: {
            kanji: 'あります。',
            hiragana: 'あります。',
            romaji: 'arimasu.',
            english: 'exists.',
          },
        },
        {
          id: 't4',
          line: {
            kanji: 'います。',
            hiragana: 'います。',
            romaji: 'imasu.',
            english: 'exists (living).',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2', 't3'],
    },
    {
      id: 'n5-11-direction-particle',
      type: 'particle_sniper',
      prompt: 'Choose the particle for direction.',
      target: {
        kanji: '学校へ行きます。',
        hiragana: 'がっこうへいきます。',
        romaji: 'gakkou e ikimasu.',
        english: 'I go to school.',
      },
      beforeGap: {
        kanji: '学校',
        hiragana: 'がっこう',
        romaji: 'gakkou',
        english: 'school',
      },
      afterGap: {
        kanji: '行きます。',
        hiragana: 'いきます。',
        romaji: 'ikimasu.',
        english: 'go.',
      },
      choices: [
        {
          particle: 'へ',
          romaji: 'e',
          isCorrect: true,
          explanation: 'へ (e) marks direction.',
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
          explanation: 'が marks a subject.',
        },
      ],
    },
    {
      id: 'n5-11-where-choice',
      type: 'multiple_choice',
      prompt: 'How do you ask "Where is it?"',
      listeningCue: {
        kanji: 'それはどこですか。',
        hiragana: 'それはどこですか。',
        romaji: 'sore wa doko desu ka.',
        english: 'Where is that?',
      },
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: 'どこですか。',
            hiragana: 'どこですか。',
            romaji: 'doko desu ka.',
            english: 'Where is it?',
          },
          isCorrect: true,
          feedback: 'Correct!',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: 'これですか。',
            hiragana: 'これですか。',
            romaji: 'kore desu ka.',
            english: 'Is it this?',
          },
          isCorrect: false,
          feedback: 'Incorrect. This asks if it is this object.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: 'いつですか。',
            hiragana: 'いつですか。',
            romaji: 'itsu desu ka.',
            english: 'When is it?',
          },
          isCorrect: false,
          feedback: 'Incorrect. This asks for time.',
        },
      ],
    },
  ],
};
