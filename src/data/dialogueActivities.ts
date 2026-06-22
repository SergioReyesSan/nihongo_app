import type { DialogueSimulatorActivity } from '@/types/learning'

export const dashboardDialogueActivity: DialogueSimulatorActivity = {
  id: 'n5-convenience-store-dialogue',
  type: 'dialogue_branch',
  prompt: 'Answer naturally at the convenience store register.',
  openingNodeId: 'warm-bento-question',
  nodes: [
    {
      id: 'warm-bento-question',
      speaker: 'Clerk',
      line: {
        kanji: 'お弁当を温めますか。',
        hiragana: 'おべんとうをあたためますか。',
        romaji: 'obento o atatamemasu ka.',
        english: 'Would you like me to heat the bento?',
      },
      choices: [
        {
          id: 'please-heat-it',
          response: {
            kanji: 'はい、お願いします。',
            hiragana: 'はい、おねがいします。',
            romaji: 'hai, onegai shimasu.',
            english: 'Yes, please.',
          },
          feedback: 'Polite and natural. The clerk can continue smoothly.',
          nextNodeId: 'bag-question',
          scoreModifier: {
            hearts: 0,
            xp: 10,
          },
        },
        {
          id: 'no-thanks',
          response: {
            kanji: 'いいえ、大丈夫です。',
            hiragana: 'いいえ、だいじょうぶです。',
            romaji: 'iie, daijobu desu.',
            english: 'No, it is fine.',
          },
          feedback: 'Also polite and common. 大丈夫です is useful for declining service.',
          nextNodeId: 'bag-question',
          scoreModifier: {
            hearts: 0,
            xp: 8,
          },
        },
        {
          id: 'too-blunt',
          response: {
            kanji: 'いらない。',
            hiragana: 'いらない。',
            romaji: 'iranai.',
            english: 'Do not need it.',
          },
          feedback: 'This is understandable, but too blunt at a register. Use 大丈夫です to soften the refusal.',
          nextNodeId: 'bag-question',
          scoreModifier: {
            hearts: -1,
            xp: 0,
          },
        },
      ],
    },
    {
      id: 'bag-question',
      speaker: 'Clerk',
      line: {
        kanji: '袋はご利用ですか。',
        hiragana: 'ふくろはごりようですか。',
        romaji: 'fukuro wa goriyo desu ka.',
        english: 'Will you use a bag?',
      },
      choices: [
        {
          id: 'bag-please',
          response: {
            kanji: '袋をお願いします。',
            hiragana: 'ふくろをおねがいします。',
            romaji: 'fukuro o onegai shimasu.',
            english: 'A bag, please.',
          },
          feedback: 'Clear request. をお願いします is a strong checkout pattern.',
          nextNodeId: 'checkout-complete',
          scoreModifier: {
            hearts: 0,
            xp: 10,
          },
        },
        {
          id: 'no-bag',
          response: {
            kanji: '袋は大丈夫です。',
            hiragana: 'ふくろはだいじょうぶです。',
            romaji: 'fukuro wa daijobu desu.',
            english: 'No bag is fine.',
          },
          feedback: 'Natural refusal. は大丈夫です works well for declining an offered item.',
          nextNodeId: 'checkout-complete',
          scoreModifier: {
            hearts: 0,
            xp: 10,
          },
        },
        {
          id: 'bag-confused',
          response: {
            kanji: '袋に行きます。',
            hiragana: 'ふくろにいきます。',
            romaji: 'fukuro ni ikimasu.',
            english: 'I go to the bag.',
          },
          feedback: 'This mixes a destination pattern with a checkout item. Choose をお願いします or は大丈夫です.',
          nextNodeId: 'checkout-complete',
          scoreModifier: {
            hearts: -1,
            xp: 0,
          },
        },
      ],
    },
    {
      id: 'checkout-complete',
      speaker: 'Clerk',
      line: {
        kanji: 'ありがとうございます。',
        hiragana: 'ありがとうございます。',
        romaji: 'arigato gozaimasu.',
        english: 'Thank you very much.',
      },
      choices: [],
    },
  ],
}