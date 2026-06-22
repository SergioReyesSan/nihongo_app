import type { Lesson } from '@/types/learning';

export const N5_07_Lesson: Lesson = {
  id: 'N5-07',
  level: 'N5',
  title: 'Daily Routine & Time (日常の習慣と時間)',
  scenario: 'Learning how to talk about daily schedules, telling time, and using time particles.',
  canDoStatements: [
    'Tell the time.',
    'Describe your daily routine using time and particles.',
  ],
  culturalNotes: [
    'Japanese time uses "ji" for hours and "fun/pun" for minutes.',
  ],
  grammarDetails: [
    {
      pattern: '～に',
      meaning: 'Particle used to indicate a specific point in time.',
      example: {
        kanji: '七時に起きます。',
        hiragana: 'しちじにおきます。',
        romaji: 'shichiji ni okimasu.',
        english: 'I wake up at seven o’clock.',
      },
    },
    {
      pattern: '～から ～まで',
      meaning: 'Indicates a range from a starting point to an ending point.',
      example: {
        kanji: '九時から十一時まで勉強します。',
        hiragana: 'くじからじゅういちじまでべんきょうします。',
        romaji: 'kuji kara juuichiji made benkyou shimasu.',
        english: 'I study from 9:00 to 11:00.',
      },
    },
  ],
  grammarPoints: ['～に', '～から ～まで'],
  vocabulary: [
    {
      kanji: '起きる',
      hiragana: 'おきる',
      romaji: 'okiru',
      english: 'to wake up',
    },
    {
      kanji: '寝る',
      hiragana: 'ねる',
      romaji: 'neru',
      english: 'to sleep',
    },
    {
      kanji: '行く',
      hiragana: 'いく',
      romaji: 'iku',
      english: 'to go',
    },
    {
      kanji: '学校',
      hiragana: 'がっこう',
      romaji: 'gakkou',
      english: 'school',
    },
    {
      kanji: '毎日',
      hiragana: 'まいにち',
      romaji: 'mainichi',
      english: 'every day',
    },
    {
      kanji: '何時',
      hiragana: 'なんじ',
      romaji: 'nanji',
      english: 'what time',
    },
    {
      kanji: '七時',
      hiragana: 'しちじ',
      romaji: 'shichiji',
      english: '7 o’clock',
    },
    {
      kanji: '九時',
      hiragana: 'くじ',
      romaji: 'kuji',
      english: '9 o’clock',
    },
    {
      kanji: '十一時',
      hiragana: 'じゅういちじ',
      romaji: 'juuichiji',
      english: '11 o’clock',
    },
    {
      kanji: '勉強する',
      hiragana: 'べんきょうする',
      romaji: 'benkyou suru',
      english: 'to study',
    },
  ],
  practiceLines: [
    {
      kanji: '毎日、七時に起きます。',
      hiragana: 'まいにち、しちじにおきます。',
      romaji: 'mainichi, shichiji ni okimasu.',
      english: 'I wake up at 7 o’clock every day.',
    },
    {
      kanji: '九時から十一時まで勉強します。',
      hiragana: 'くじからじゅういちじまでべんきょうします。',
      romaji: 'kuji kara juuichiji made benkyou shimasu.',
      english: 'I study from 9:00 to 11:00.',
    },
  ],
  activities: [
    {
      id: 'n5-07-routine-builder',
      type: 'sentence_builder',
      prompt: 'Build: I wake up at 7 o’clock every day.',
      target: {
        kanji: '毎日、七時に起きます。',
        hiragana: 'まいにち、しちじにおきます。',
        romaji: 'mainichi, shichiji ni okimasu.',
        english: 'I wake up at 7 o’clock every day.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: '毎日、',
            hiragana: 'まいにち、',
            romaji: 'mainichi,',
            english: 'every day,',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '七時に',
            hiragana: 'しちじに',
            romaji: 'shichiji ni',
            english: 'at 7 o’clock',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '起きます。',
            hiragana: 'おきます。',
            romaji: 'okimasu.',
            english: 'wake up.',
          },
        },
        {
          id: 't4',
          line: {
            kanji: '寝ます。',
            hiragana: 'ねます。',
            romaji: 'nemasu.',
            english: 'sleep.',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2', 't3'],
    },
    {
      id: 'n5-07-time-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "It is 9 o’clock"?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '九時です。',
            hiragana: 'くじです。',
            romaji: 'kuji desu.',
            english: 'It is 9 o’clock.',
          },
          isCorrect: true,
          feedback: 'Correct! 九時 (kuji) is 9 o’clock.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '九分です。',
            hiragana: 'きゅうふんです。',
            romaji: 'kyuufun desu.',
            english: 'It is 9 minutes.',
          },
          isCorrect: false,
          feedback: 'Incorrect. 分 (fun) means minutes.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '九人です。',
            hiragana: 'きゅうにんです。',
            romaji: 'kyuunin desu.',
            english: 'It is 9 people.',
          },
          isCorrect: false,
          feedback: 'Incorrect. 人 (nin) is for counting people.',
        },
      ],
    },
    {
      id: 'n5-07-time-particle',
      type: 'particle_sniper',
      prompt: 'Choose the particle for a specific time.',
      target: {
        kanji: '八時に学校へ行きます。',
        hiragana: 'はちじにがっこうへいきます。',
        romaji: 'hachiji ni gakkou e ikimasu.',
        english: 'I go to school at 8 o’clock.',
      },
      beforeGap: {
        kanji: '八時',
        hiragana: 'はちじ',
        romaji: 'hachiji',
        english: '8 o’clock',
      },
      afterGap: {
        kanji: '学校へ行きます。',
        hiragana: 'がっこうへいきます。',
        romaji: 'gakkou e ikimasu.',
        english: 'go to school',
      },
      choices: [
        {
          particle: 'に',
          romaji: 'ni',
          isCorrect: true,
          explanation: 'に marks the specific time.',
        },
        {
          particle: 'を',
          romaji: 'o',
          isCorrect: false,
          explanation: 'を is for direct objects.',
        },
        {
          particle: 'で',
          romaji: 'de',
          isCorrect: false,
          explanation: 'で marks a place or means.',
        },
      ],
    },
    {
      id: 'n5-07-study-range',
      type: 'sentence_builder',
      prompt: 'Build: I study from 9:00 to 11:00.',
      target: {
        kanji: '九時から十一時まで勉強します。',
        hiragana: 'くじからじゅういちじまでべんきょうします。',
        romaji: 'kuji kara juuichiji made benkyou shimasu.',
        english: 'I study from 9:00 to 11:00.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: '九時から',
            hiragana: 'くじから',
            romaji: 'kuji kara',
            english: 'from 9:00',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '十一時まで',
            hiragana: 'じゅういちじまで',
            romaji: 'juuichiji made',
            english: 'until 11:00',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '勉強します。',
            hiragana: 'べんきょうします。',
            romaji: 'benkyou shimasu.',
            english: 'study.',
          },
        },
        {
          id: 't4',
          line: {
            kanji: '寝ます。',
            hiragana: 'ねます。',
            romaji: 'nemasu.',
            english: 'sleep.',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2', 't3'],
    },
  ],
};
