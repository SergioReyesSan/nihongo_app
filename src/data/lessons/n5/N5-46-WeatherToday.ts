import type { Lesson } from '@/types/learning';

export const N5_46_Lesson: Lesson = {
  id: 'N5-46',
  level: 'N5',
  title: 'Weather and Seasons (天気と季節)',
  scenario: 'Learning to describe the weather and the four seasons in Japan.',
  canDoStatements: [
    'Describe the weather.',
    'Name the four seasons.',
  ],
  culturalNotes: [
    'Japan has four very distinct seasons: spring, summer, autumn, and winter.',
  ],
  grammarDetails: [
    {
      pattern: '～です',
      meaning: 'The standard polite way to say "is/am/are".',
      example: {
        kanji: '今日は暑いです。',
        hiragana: 'きょうはあついです。',
        romaji: 'kyou wa atsui desu.',
        english: 'It is hot today.',
      },
    },
    {
      pattern: '～が降ります',
      meaning: 'Used for precipitation like rain or snow.',
      example: {
        kanji: '雨が降ります。',
        hiragana: 'あめがふります。',
        romaji: 'ame ga furimasu.',
        english: 'It rains.',
      },
    },
  ],
  grammarPoints: ['～です', '～が降ります'],
  vocabulary: [
    {
      kanji: '天気',
      hiragana: 'てんき',
      romaji: 'tenki',
      english: 'weather',
    },
    {
      kanji: '暑い',
      hiragana: 'あつい',
      romaji: 'atsui',
      english: 'hot',
    },
    {
      kanji: '寒い',
      hiragana: 'さむい',
      romaji: 'samui',
      english: 'cold',
    },
    {
      kanji: '雨',
      hiragana: 'あめ',
      romaji: 'ame',
      english: 'rain',
    },
    {
      kanji: '雪',
      hiragana: 'ゆき',
      romaji: 'yuki',
      english: 'snow',
    },
    {
      kanji: '春',
      hiragana: 'はる',
      romaji: 'haru',
      english: 'spring',
    },
    {
      kanji: '夏',
      hiragana: 'なつ',
      romaji: 'natsu',
      english: 'summer',
    },
    {
      kanji: '秋',
      hiragana: 'あき',
      romaji: 'aki',
      english: 'autumn',
    },
    {
      kanji: '冬',
      hiragana: 'ふゆ',
      romaji: 'fuyu',
      english: 'winter',
    },
  ],
  practiceLines: [
    {
      kanji: '今日はとても暑いです。',
      hiragana: 'きょうはとてもあついです。',
      romaji: 'kyou wa totemo atsui desu.',
      english: 'It is very hot today.',
    },
    {
      kanji: '今日は雪が降っています。',
      hiragana: 'きょうはゆきがふっています。',
      romaji: 'kyou wa yuki ga futte imasu.',
      english: 'It is snowing today.',
    },
  ],
  activities: [
    {
      id: 'n5-46-season-choice',
      type: 'multiple_choice',
      prompt: 'Which season is "Spring"?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '春',
            hiragana: 'はる',
            romaji: 'haru',
            english: 'spring',
          },
          isCorrect: true,
          feedback: 'Correct! 春 (haru) is spring.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '夏',
            hiragana: 'なつ',
            romaji: 'natsu',
            english: 'summer',
          },
          isCorrect: false,
          feedback: 'Incorrect. 夏 (natsu) is summer.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '冬',
            hiragana: 'ふゆ',
            romaji: 'fuyu',
            english: 'winter',
          },
          isCorrect: false,
          feedback: 'Incorrect. 冬 (fuyu) is winter.',
        },
      ],
    },
    {
      id: 'n5-46-weather-builder',
      type: 'sentence_builder',
      prompt: 'Build: It is hot today.',
      target: {
        kanji: '今日は暑いです。',
        hiragana: 'きょうはあついです。',
        romaji: 'kyou wa atsui desu.',
        english: 'It is hot today.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: '今日は',
            hiragana: 'きょうは',
            romaji: 'kyou wa',
            english: 'today is',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '暑いです。',
            hiragana: 'あついです。',
            romaji: 'atsui desu.',
            english: 'is hot.',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '寒いです。',
            hiragana: 'さむいです。',
            romaji: 'samui desu.',
            english: 'is cold.',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2'],
    },
    {
      id: 'n5-46-rain-particle',
      type: 'particle_sniper',
      prompt: 'Choose the particle for precipitation.',
      target: {
        kanji: '雨が降ります。',
        hiragana: 'あめがふります。',
        romaji: 'ame ga furimasu.',
        english: 'It rains.',
      },
      beforeGap: {
        kanji: '雨',
        hiragana: 'あめ',
        romaji: 'ame',
        english: 'rain',
      },
      afterGap: {
        kanji: '降ります。',
        hiragana: 'ふります。',
        romaji: 'furimasu.',
        english: 'falls',
      },
      choices: [
        {
          particle: 'が',
          romaji: 'ga',
          isCorrect: true,
          explanation: 'が marks the subject of the natural phenomenon.',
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
          explanation: 'に marks time or location.',
        },
      ],
    },
    {
      id: 'n5-46-snow-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "It is snowing"?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '雪が降っています。',
            hiragana: 'ゆきがふっています。',
            romaji: 'yuki ga futte imasu.',
            english: 'It is snowing.',
          },
          isCorrect: true,
          feedback: 'Correct! 雪 (yuki) is snow.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '雨が降っています。',
            hiragana: 'あめがふっています。',
            romaji: 'ame ga futte imasu.',
            english: 'It is raining.',
          },
          isCorrect: false,
          feedback: 'Incorrect. 雨 (ame) is rain.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '暑いです。',
            hiragana: 'あついです。',
            romaji: 'atsui desu.',
            english: 'It is hot.',
          },
          isCorrect: false,
          feedback: 'Incorrect. This describes temperature, not precipitation.',
        },
      ],
    },
  ],
};
