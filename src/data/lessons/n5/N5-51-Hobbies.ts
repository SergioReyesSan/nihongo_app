import type { Lesson } from '@/types/learning';

export const N5_51_Lesson: Lesson = {
  id: 'N5-51',
  level: 'N5',
  title: 'Hobbies and Interests (趣味と興味)',
  scenario: 'Talking about what you like to do in your free time and your hobbies.',
  canDoStatements: [
    'Talk about your hobbies.',
    'Use "suki desu" to express likes.',
  ],
  culturalNotes: [
    'In Japan, talking about hobbies is a common way to start a conversation and get to know someone.',
  ],
  grammarDetails: [
    {
      pattern: '～が好きです',
      meaning: 'To like something.',
      example: {
        kanji: '音楽が好きです。',
        hiragana: 'おんがくがすきです。',
        romaji: 'ongaku ga suki desu.',
        english: 'I like music.',
      },
    },
    {
      pattern: '～をします',
      meaning: 'To do an activity.',
      example: {
        kanji: 'テニスをします。',
        hiragana: 'てにすをします。',
        romaji: 'tenisu o shimasu.',
        english: 'I play tennis.',
      },
    },
  ],
  grammarPoints: ['～が好きです', '～をします'],
  vocabulary: [
    {
      kanji: '趣味',
      hiragana: 'しゅみ',
      romaji: 'shumi',
      english: 'hobby',
    },
    {
      kanji: '好き',
      hiragana: 'すき',
      romaji: 'suki',
      english: 'like',
    },
    {
      kanji: '音楽',
      hiragana: 'おんがく',
      romaji: 'ongaku',
      english: 'music',
    },
    {
      kanji: '映画',
      hiragana: 'えいが',
      romaji: 'eiga',
      english: 'movie',
    },
    {
      kanji: '読書',
      hiragana: 'どくしょ',
      romaji: 'dokusho',
      english: 'reading',
    },
    {
      kanji: '旅行',
      hiragana: 'りょこう',
      romaji: 'ryokou',
      english: 'travel',
    },
    {
      kanji: 'スポーツ',
      hiragana: 'すぽーつ',
      romaji: 'supootsu',
      english: 'sports',
    },
    {
      kanji: '料理',
      hiragana: 'りょうり',
      romaji: 'ryouri',
      english: 'cooking',
    },
  ],
  practiceLines: [
    {
      kanji: '私の趣味は読書です。',
      hiragana: 'わたしのしゅみはどくしょです。',
      romaji: 'watashi no shumi wa dokusho desu.',
      english: 'My hobby is reading.',
    },
    {
      kanji: '私は映画が好きです。',
      hiragana: 'わたしはえいががすきです。',
      romaji: 'watashi wa eiga ga suki desu.',
      english: 'I like movies.',
    },
  ],
  activities: [
    {
      id: 'n5-51-hobby-choice',
      type: 'multiple_choice',
      prompt: 'How do you say "I like music"?',
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '音楽が好きです。',
            hiragana: 'おんがくがすきです。',
            romaji: 'ongaku ga suki desu.',
            english: 'I like music.',
          },
          isCorrect: true,
          feedback: 'Correct! 音楽 (ongaku) is music and 好き (suki) is like.',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '音楽をします。',
            hiragana: 'おんがくをします。',
            romaji: 'ongaku o shimasu.',
            english: 'I do music.',
          },
          isCorrect: false,
          feedback: 'Incorrect. While understandable, "ongaku ga suki desu" is the standard way to express liking music.',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: '音楽がです。',
            hiragana: 'おんがくがです。',
            romaji: 'ongaku ga desu.',
            english: 'Music is...',
          },
          isCorrect: false,
          feedback: 'Incorrect. This is grammatically incomplete.',
        },
      ],
    },
    {
      id: 'n5-51-hobby-builder',
      type: 'sentence_builder',
      prompt: 'Build: My hobby is travel.',
      target: {
        kanji: '私の趣味は旅行です。',
        hiragana: 'わたしのしゅみはりょこうです。',
        romaji: 'watashi no shumi wa ryokou desu.',
        english: 'My hobby is travel.',
      },
      tokens: [
        {
          id: 't1',
          line: {
            kanji: '私の',
            hiragana: 'わたしの',
            romaji: 'watashi no',
            english: 'my',
          },
        },
        {
          id: 't2',
          line: {
            kanji: '趣味は',
            hiragana: 'しゅみは',
            romaji: 'shumi wa',
            english: 'hobby is',
          },
        },
        {
          id: 't3',
          line: {
            kanji: '旅行です。',
            hiragana: 'りょこうです。',
            romaji: 'ryokou desu.',
            english: 'travel.',
          },
        },
        {
          id: 't4',
          line: {
            kanji: '料理です。',
            hiragana: 'りょうりです。',
            romaji: 'ryouri desu.',
            english: 'cooking.',
          },
        },
      ],
      solutionTokenIds: ['t1', 't2', 't3'],
    },
    {
      id: 'n5-51-like-particle',
      type: 'particle_sniper',
      prompt: 'Choose the particle for expressing likes.',
      target: {
        kanji: 'スポーツが好きです。',
        hiragana: 'すぽーつがすきです。',
        romaji: 'supootsu ga suki desu.',
        english: 'I like sports.',
      },
      beforeGap: {
        kanji: 'スポーツ',
        hiragana: 'すぽーつ',
        romaji: 'supootsu',
        english: 'sports',
      },
      afterGap: {
        kanji: 'が好きです。',
        hiragana: 'がすきです。',
        romaji: 'ga suki desu.',
        english: 'is liked.',
      },
      choices: [
        {
          particle: 'が',
          romaji: 'ga',
          isCorrect: true,
          explanation: 'が marks the object of interest with 好きです.',
        },
        {
          particle: 'を',
          romaji: 'o',
          isCorrect: false,
          explanation: 'を is for direct objects of transitive verbs, but 好き is an adjective.',
        },
        {
          particle: 'は',
          romaji: 'wa',
          isCorrect: false,
          explanation: 'は marks the topic, but が is used for the object of liking.',
        },
      ],
    },
    {
      id: 'n5-51-hobby-listening',
      type: 'multiple_choice',
      prompt: 'Choose the natural answer to "What is your hobby?".',
      listeningCue: {
        kanji: '趣味は何ですか。',
        hiragana: 'しゅみはなんですか。',
        romaji: 'shumi wa nan desu ka.',
        english: 'What is your hobby?',
      },
      options: [
        {
          id: 'opt-1',
          choice: {
            kanji: '読書です。',
            hiragana: 'どくしょです。',
            romaji: 'dokusho desu.',
            english: 'It is reading.',
          },
          isCorrect: true,
          feedback: 'Correct!',
        },
        {
          id: 'opt-2',
          choice: {
            kanji: '学生です。',
            hiragana: 'がくせいです。',
            romaji: 'gakusei desu.',
            english: 'I am a student.',
          },
          isCorrect: false,
          feedback: 'Incorrect. That answers "What are you?", not "What is your hobby?".',
        },
        {
          id: 'opt-3',
          choice: {
            kanji: 'はい、好きです。',
            hiragana: 'はい、すきです。',
            romaji: 'hai, suki desu.',
            english: 'Yes, I like it.',
          },
          isCorrect: false,
          feedback: 'Incorrect. This is a yes/no answer, but the question asks "What".',
        },
      ],
    },
  ],
};
