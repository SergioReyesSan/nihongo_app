import type { Lesson } from '@/types/learning';

export const N5_07_Lesson: Lesson = {
  id: 'N5-07',
  level: 'N5',
  title: 'Basic Polite Requests (丁寧な頼み方)',
  scenario: 'Learning how to make polite requests and ask for help in common situations.',
  canDoStatements: [
    'Make a polite request using ください.',
    'Ask for help using てください.',
  ],
  culturalNotes: [
    '"Kudasai" is used for objects, while "te kudasai" is used for actions.',
  ],
  grammarDetails: [
    {
      pattern: '～をください',
      meaning: 'Please give me [object].',
      example: {
        kanji: '水をください。',
        hiragana: 'みずをください。',
        romaji: 'mizu o kudasai.',
        english: 'Please give me water.',
      },
    },
    {
      pattern: '～てください',
      meaning: 'Please do [action].',
      example: {
        kanji: '手伝ってください。',
        hiragana: 'てつだってください。',
        romaji: 'tetsudatte kudasai.',
        english: 'Please help me.',
      },
    },
  ],
  grammarPoints: ['～をください', '～てください'],
  vocabulary: [
    {
      kanji: 'ください',
      hiragana: 'ください',
      romaji: 'kudasai',
      english: 'please give me',
    },
    {
      kanji: 'お願いします',
      hiragana: 'おねがいします',
      romaji: 'onegaishimasu',
      english: 'please (more formal)',
    },
    {
      kanji: 'すみません',
      hiragana: 'すみません',
      romaji: 'sumimasen',
      english: 'excuse me / sorry',
    },
    {
      kanji: '手伝う',
      hiragana: 'てつだう',
      romaji: 'tetsudau',
      english: 'to help',
    },
    {
      kanji: '静か',
      hiragana: 'しずか',
      romaji: 'shizuka',
      english: 'quiet',
    },
  ],
  practiceLines: [
    {
      kanji: '水をください。',
      hiragana: 'みずをください。',
      romaji: 'mizu o kudasai.',
      english: 'Please give me water.',
    },
    {
      kanji: '手伝ってください。',
      hiragana: 'てつだってください。',
      romaji: 'tetsudatte kudasai.',
      english: 'Please help me.',
    },
  ],
  activities: [
    {
      id: 'n5-07-help-builder',
      type: 'sentence_builder',
      prompt: 'Build: Please help me.',
      target: {
        kanji: '手伝ってください。',
        hiragana: 'てつだってください。',
        romaji: 'tetsudatte kudasai.',
        english: 'Please help me.',
      },
      tokens: [
        { id: 't1', line: { kanji: '手伝って', hiragana: 'てつだって', romaji: 'tetsudatte', english: 'help' } },
        { id: 't2', line: { kanji: 'ください', hiragana: 'ください', romaji: 'kudasai', english: 'please' } },
        { id: 't3', line: { kanji: '。', hiragana: '。', romaji: '.', english: '.' } },
      ],
      solutionTokenIds: ['t1', 't2', 't3'],
    },
    {
      id: 'n5-07-water-builder',
      type: 'sentence_builder',
      prompt: 'Build: Please give me water.',
      target: {
        kanji: '水をください。',
        hiragana: 'みずをください。',
        romaji: 'mizu o kudasai.',
        english: 'Please give me water.',
      },
      tokens: [
        { id: 't1', line: { kanji: '水', hiragana: 'みず', romaji: 'mizu', english: 'water' } },
        { id: 't2', line: { kanji: 'を', hiragana: 'を', romaji: 'o', english: 'particle' } },
        { id: 't3', line: { kanji: 'ください', hiragana: 'ください', romaji: 'kudasai', english: 'please' } },
        { id: 't4', line: { kanji: '。', hiragana: '。', romaji: '.', english: '.' } },
      ],
      solutionTokenIds: ['t1', 't2', 't3', 't4'],
    },
    {
      id: 'n5-07-excuse-me-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "Excuse me" to get someone\'s attention?',
      options: [
        {
          id: 'opt-1',
          choice: { kanji: 'すみません。', hiragana: 'すみません。', romaji: 'sumimasen.', english: 'Excuse me.' },
          isCorrect: true,
          feedback: 'Correct! すみません (sumimasen) is a standard way to say excuse me.',
        },
        {
          id: 'opt-2',
          choice: { kanji: 'ありがとう。', hiragana: 'ありがとう。', romaji: 'arigatou.', english: 'Thank you.' },
          isCorrect: false,
          feedback: 'Incorrect. ありがとう (arigatou) means thank you.',
        },
      ],
    },
  ],
};
