import type { Lesson, MultipleChoiceActivity, SentenceBuilderActivity } from '@/types/learning'

export const n5SelfIntroductionBuilder: SentenceBuilderActivity = {
  id: 'n5-01-international-student-builder',
  type: 'sentence_builder',
  prompt: 'I am an international student.',
  target: {
    kanji: '私は留学生です。',
    hiragana: 'わたしはりゅうがくせいです。',
    romaji: 'watashi wa ryugakusei desu.',
    english: 'I am an international student.',
  },
  tokens: [
    {
      id: 'topic-watashi-wa',
      line: {
        kanji: '私は',
        hiragana: 'わたしは',
        romaji: 'watashi wa',
        english: 'I am',
      },
    },
    {
      id: 'international-student',
      line: {
        kanji: '留学生',
        hiragana: 'りゅうがくせい',
        romaji: 'ryugakusei',
        english: 'international student',
      },
    },
    {
      id: 'polite-copula',
      line: {
        kanji: 'です。',
        hiragana: 'です。',
        romaji: 'desu.',
        english: 'am',
      },
    },
    {
      id: 'also-student',
      line: {
        kanji: '学生も',
        hiragana: 'がくせいも',
        romaji: 'gakusei mo',
        english: 'student also',
      },
    },
  ],
  solutionTokenIds: ['topic-watashi-wa', 'international-student', 'polite-copula'],
}

export const n5CheckoutListeningActivity: MultipleChoiceActivity = {
  id: 'n5-02-bento-warming-response',
  type: 'multiple_choice',
  prompt: 'Choose the natural response when the clerk asks whether to heat your bento.',
  listeningCue: {
    kanji: 'お弁当を温めますか。',
    hiragana: 'おべんとうをあたためますか。',
    romaji: 'obento o atatamemasu ka.',
    english: 'Would you like me to heat the bento?',
  },
  options: [
    {
      id: 'please-warm',
      choice: {
        kanji: 'はい、お願いします。',
        hiragana: 'はい、おねがいします。',
        romaji: 'hai, onegai shimasu.',
        english: 'Yes, please.',
      },
      isCorrect: true,
      feedback: 'Natural and polite. お願いします confirms the offered service clearly.',
    },
    {
      id: 'bag-please-wrong-context',
      choice: {
        kanji: '袋をお願いします。',
        hiragana: 'ふくろをおねがいします。',
        romaji: 'fukuro o onegai shimasu.',
        english: 'A bag, please.',
      },
      isCorrect: false,
      feedback: 'This is useful at checkout, but it answers a bag question, not a warming question.',
    },
    {
      id: 'points-card-wrong-context',
      choice: {
        kanji: 'ポイントカードはありません。',
        hiragana: 'ぽいんとかーどはありません。',
        romaji: 'pointo kado wa arimasen.',
        english: 'I do not have a point card.',
      },
      isCorrect: false,
      feedback: 'This answers a different common register question. Listen for 温めますか before choosing.',
    },
  ],
}

export const n5CoffeeShopMatrixActivity: MultipleChoiceActivity = {
  id: 'n5-03-dine-in-takeout-reading',
  type: 'multiple_choice',
  prompt: 'Choose the response that matches eating inside the coffee shop.',
  listeningCue: {
    kanji: '店内でお願いします。',
    hiragana: 'てんないでおねがいします。',
    romaji: 'tennai de onegai shimasu.',
    english: 'For here, please.',
  },
  options: [
    {
      id: 'dine-in',
      choice: {
        kanji: '店内でお願いします。',
        hiragana: 'てんないでおねがいします。',
        romaji: 'tennai de onegai shimasu.',
        english: 'For here, please.',
      },
      isCorrect: true,
      feedback: 'Correct. 店内で uses で to mark the place or mode for having the drink.',
    },
    {
      id: 'takeout',
      choice: {
        kanji: '持ち帰りでお願いします。',
        hiragana: 'もちかえりでおねがいします。',
        romaji: 'mochikaeri de onegai shimasu.',
        english: 'To go, please.',
      },
      isCorrect: false,
      feedback: 'This is natural, but it means takeout. Listen for 店内 when the customer stays inside.',
    },
    {
      id: 'wrong-particle',
      choice: {
        kanji: '店内にお願いします。',
        hiragana: 'てんないにおねがいします。',
        romaji: 'tennai ni onegai shimasu.',
        english: 'Inside the shop to please.',
      },
      isCorrect: false,
      feedback: 'に is a common mix-up here. Use で for the setting or manner of the order.',
    },
  ],
}

export const n5RestaurantBillActivity: MultipleChoiceActivity = {
  id: 'n5-04-restaurant-bill-request',
  type: 'multiple_choice',
  prompt: 'Choose the polite phrase to ask the server for the bill.',
  listeningCue: {
    kanji: 'お会計をお願いします。',
    hiragana: 'おかいけいをおねがいします。',
    romaji: 'okaikei o onegai shimasu.',
    english: 'The bill, please.',
  },
  options: [
    {
      id: 'bill-please',
      choice: {
        kanji: 'お会計をお願いします。',
        hiragana: 'おかいけいをおねがいします。',
        romaji: 'okaikei o onegai shimasu.',
        english: 'The bill, please.',
      },
      isCorrect: true,
      feedback: 'Correct. This is a natural restaurant phrase for asking to pay.',
    },
    {
      id: 'water-please',
      choice: {
        kanji: '水をください。',
        hiragana: 'みずをください。',
        romaji: 'mizu o kudasai.',
        english: 'Water, please.',
      },
      isCorrect: false,
      feedback: 'This is polite, but it asks for water rather than the bill.',
    },
    {
      id: 'two-please',
      choice: {
        kanji: '二つください。',
        hiragana: 'ふたつください。',
        romaji: 'futatsu kudasai.',
        english: 'Two, please.',
      },
      isCorrect: false,
      feedback: 'This uses a useful counter pattern, but it does not request checkout.',
    },
  ],
}

export const n5TrainSignActivity: MultipleChoiceActivity = {
  id: 'n5-05-train-platform-sign',
  type: 'multiple_choice',
  prompt: 'Choose the sign that matches a train going to Shinjuku on platform three.',
  listeningCue: {
    kanji: '新宿行きは三番線です。',
    hiragana: 'しんじゅくいきはさんばんせんです。',
    romaji: 'Shinjuku iki wa san-bansen desu.',
    english: 'The train bound for Shinjuku is on platform three.',
  },
  options: [
    {
      id: 'platform-three-shinjuku',
      choice: {
        kanji: '三番線 新宿行き',
        hiragana: 'さんばんせん しんじゅくいき',
        romaji: 'san-bansen Shinjuku iki',
        english: 'Platform three, bound for Shinjuku',
      },
      isCorrect: true,
      feedback: 'Correct. 三番線 gives the platform and 新宿行き gives the destination.',
    },
    {
      id: 'platform-two-rapid',
      choice: {
        kanji: '二番線 快速',
        hiragana: 'にばんせん かいそく',
        romaji: 'ni-bansen kaisoku',
        english: 'Platform two, rapid train',
      },
      isCorrect: false,
      feedback: 'This shows a platform and train type, but not platform three or the Shinjuku destination.',
    },
    {
      id: 'gate-only',
      choice: {
        kanji: '改札口はこちらです。',
        hiragana: 'かいさつぐちはこちらです。',
        romaji: 'kaisatsuguchi wa kochira desu.',
        english: 'The ticket gate is this way.',
      },
      isCorrect: false,
      feedback: 'This helps you find the gate, but it does not answer which platform the train uses.',
    },
  ],
}

export const n5Lessons: Lesson[] = [
  {
    id: 'N5-01',
    level: 'N5',
    title: 'Self-Introductions (自己紹介)',
    scenario: 'A first classroom or workplace introduction where the learner gives a simple identity statement.',
    canDoStatements: ['Say your role using ～は～です.', 'Recognize ～も when another person shares the same role.'],
    culturalNotes: ['Short self-introductions often close with よろしく, even before learners know the longer phrase.'],
    grammarDetails: [
      {
        pattern: '～は～です',
        meaning: 'Marks the topic and identifies it politely.',
        example: {
          kanji: '私は学生です。',
          hiragana: 'わたしはがくせいです。',
          romaji: 'watashi wa gakusei desu.',
          english: 'I am a student.',
        },
      },
      {
        pattern: '～も',
        meaning: 'Adds “also” to show shared information.',
        example: {
          kanji: '私も学生です。',
          hiragana: 'わたしもがくせいです。',
          romaji: 'watashi mo gakusei desu.',
          english: 'I am also a student.',
        },
      },
    ],
    grammarPoints: ['～は～です', '～も'],
    vocabulary: [
      {
        kanji: '私',
        hiragana: 'わたし',
        romaji: 'watashi',
        english: 'I; me',
      },
      {
        kanji: '名前',
        hiragana: 'なまえ',
        romaji: 'namae',
        english: 'name',
      },
      {
        kanji: '出身',
        hiragana: 'しゅっしん',
        romaji: 'shusshin',
        english: 'hometown; origin',
      },
      {
        kanji: '会社員',
        hiragana: 'かいしゃいん',
        romaji: 'kaishain',
        english: 'company employee',
      },
      {
        kanji: '学生',
        hiragana: 'がくせい',
        romaji: 'gakusei',
        english: 'student',
      },
      {
        kanji: 'よろしく',
        hiragana: 'よろしく',
        romaji: 'yoroshiku',
        english: 'nice to meet you',
      },
    ],
    practiceLines: [
      {
        kanji: '私の名前はアナです。',
        hiragana: 'わたしのなまえはあなです。',
        romaji: 'watashi no namae wa Ana desu.',
        english: 'My name is Ana.',
      },
      {
        kanji: '出身はメキシコです。',
        hiragana: 'しゅっしんはめきしこです。',
        romaji: 'shusshin wa Mekishiko desu.',
        english: 'My hometown is Mexico.',
      },
    ],
    activities: [n5SelfIntroductionBuilder],
  },
  {
    id: 'N5-02',
    level: 'N5',
    title: 'Checkout at the Convenience Store (コンビニのレジ)',
    scenario:
      'A busy convenience store checkout where the learner responds to fast, predictable service questions about bags, warming food, point cards, and payment.',
    canDoStatements: [
      'Accept or decline a checkout service using お願いします and 大丈夫です.',
      'Recognize common register prompts for bags, warming food, point cards, and payment.',
      'Choose context-appropriate responses without over-answering.',
    ],
    culturalNotes: [
      '大丈夫です often means “No, thank you” at a register when declining a bag or service.',
      'Cashiers may ask several short questions quickly; learners should listen for the key noun before responding.',
      '電子マネー is common at convenience stores, but cash is still a safe default for beginner roleplay.',
    ],
    grammarDetails: [
      {
        pattern: '～をお願いします',
        meaning: 'Politely asks for a specific item or service.',
        example: {
          kanji: '袋をお願いします。',
          hiragana: 'ふくろをおねがいします。',
          romaji: 'fukuro o onegai shimasu.',
          english: 'A bag, please.',
        },
      },
      {
        pattern: '～は大丈夫です',
        meaning: 'Politely declines an offered item or service.',
        example: {
          kanji: '袋は大丈夫です。',
          hiragana: 'ふくろはだいじょうぶです。',
          romaji: 'fukuro wa daijobu desu.',
          english: 'No bag is fine.',
        },
      },
    ],
    grammarPoints: ['～をお願いします', '～は大丈夫です'],
    vocabulary: [
      {
        kanji: '袋',
        hiragana: 'ふくろ',
        romaji: 'fukuro',
        english: 'bag',
      },
      {
        kanji: '温め',
        hiragana: 'あたため',
        romaji: 'atatame',
        english: 'warming up',
      },
      {
        kanji: 'ポイントカード',
        hiragana: 'ぽいんとかーど',
        romaji: 'pointo kado',
        english: 'point card',
      },
      {
        kanji: 'お会計',
        hiragana: 'おかいけい',
        romaji: 'okaikei',
        english: 'checkout; bill',
      },
      {
        kanji: '電子マネー',
        hiragana: 'でんしまねー',
        romaji: 'denshi mane',
        english: 'electronic money',
      },
      {
        kanji: 'お弁当',
        hiragana: 'おべんとう',
        romaji: 'obento',
        english: 'boxed lunch',
      },
    ],
    practiceLines: [
      {
        kanji: '袋をお願いします。',
        hiragana: 'ふくろをおねがいします。',
        romaji: 'fukuro o onegai shimasu.',
        english: 'A bag, please.',
      },
      {
        kanji: 'ポイントカードはありません。',
        hiragana: 'ぽいんとかーどはありません。',
        romaji: 'pointo kado wa arimasen.',
        english: 'I do not have a point card.',
      },
      {
        kanji: '電子マネーでお願いします。',
        hiragana: 'でんしまねーでおねがいします。',
        romaji: 'denshi mane de onegai shimasu.',
        english: 'Electronic money, please.',
      },
    ],
    activities: [n5CheckoutListeningActivity],
  },
  {
    id: 'N5-03',
    level: 'N5',
    title: 'Ordering at a Coffee Shop (喫茶店)',
    scenario:
      'A learner orders a drink at a small coffee shop, chooses hot or iced, answers size questions, and says whether the order is for here or to go.',
    canDoStatements: [
      'Order a drink by combining item, temperature, and size words.',
      'Use で to mark dine-in, takeout, or the format of an order.',
      'Distinguish 店内 from 持ち帰り in fast service questions.',
    ],
    culturalNotes: [
      '店内 means staying inside the shop; 持ち帰り means taking the item away.',
      'ホット and アイス are common loanword choices for drink temperature.',
      'サイズ is often asked as a short service question, so learners should recognize it even without a full sentence.',
    ],
    grammarDetails: [
      {
        pattern: '～で',
        meaning: 'Marks the location of an action or the means/style of doing something.',
        example: {
          kanji: '店内で飲みます。',
          hiragana: 'てんないでのみます。',
          romaji: 'tennai de nomimasu.',
          english: 'I drink inside the shop.',
        },
      },
      {
        pattern: '～でお願いします',
        meaning: 'Politely selects an option, format, or method.',
        example: {
          kanji: 'ホットでお願いします。',
          hiragana: 'ほっとでおねがいします。',
          romaji: 'hotto de onegai shimasu.',
          english: 'Hot, please.',
        },
      },
    ],
    grammarPoints: ['～で', '～でお願いします'],
    vocabulary: [
      {
        kanji: 'ホット',
        hiragana: 'ほっと',
        romaji: 'hotto',
        english: 'hot',
      },
      {
        kanji: 'アイス',
        hiragana: 'あいす',
        romaji: 'aisu',
        english: 'iced',
      },
      {
        kanji: 'サイズ',
        hiragana: 'さいず',
        romaji: 'saizu',
        english: 'size',
      },
      {
        kanji: '店内',
        hiragana: 'てんない',
        romaji: 'tennai',
        english: 'inside the shop',
      },
      {
        kanji: '持ち帰り',
        hiragana: 'もちかえり',
        romaji: 'mochikaeri',
        english: 'takeout',
      },
      {
        kanji: '喫茶店',
        hiragana: 'きっさてん',
        romaji: 'kissaten',
        english: 'coffee shop',
      },
    ],
    practiceLines: [
      {
        kanji: 'アイスコーヒーをお願いします。',
        hiragana: 'あいすこーひーをおねがいします。',
        romaji: 'aisu kohi o onegai shimasu.',
        english: 'Iced coffee, please.',
      },
      {
        kanji: 'サイズは小さいです。',
        hiragana: 'さいずはちいさいです。',
        romaji: 'saizu wa chiisai desu.',
        english: 'The size is small.',
      },
      {
        kanji: '持ち帰りでお願いします。',
        hiragana: 'もちかえりでおねがいします。',
        romaji: 'mochikaeri de onegai shimasu.',
        english: 'To go, please.',
      },
    ],
    activities: [n5CoffeeShopMatrixActivity],
  },
  {
    id: 'N5-04',
    level: 'N5',
    title: 'Dining at a Restaurant (飲食店での注文)',
    scenario:
      'A learner sits down at a casual restaurant, asks for a menu or water, orders simple quantities, and politely requests the bill at the end.',
    canDoStatements: [
      'Ask for common restaurant items using ～をください.',
      'Use ひとつ and ふたつ to order one or two items without needing item-specific counters.',
      'Recognize お会計 as the keyword for paying at the end of a meal.',
    ],
    culturalNotes: [
      'At many casual restaurants, saying お会計をお願いします is enough to signal that you are ready to pay.',
      'ください is direct but polite for simple requests like water, menus, or small items.',
      'Generic counters ひとつ and ふたつ are beginner-friendly and widely understood for ordering food.',
    ],
    grammarDetails: [
      {
        pattern: '～をください',
        meaning: 'Politely asks for an item.',
        example: {
          kanji: 'メニューをください。',
          hiragana: 'めにゅーをください。',
          romaji: 'menyu o kudasai.',
          english: 'A menu, please.',
        },
      },
      {
        pattern: 'ひとつ / ふたつ',
        meaning: 'General counters for one item and two items.',
        example: {
          kanji: 'これを二つください。',
          hiragana: 'これをふたつください。',
          romaji: 'kore o futatsu kudasai.',
          english: 'Two of these, please.',
        },
      },
    ],
    grammarPoints: ['～をください', 'ひとつ / ふたつ'],
    vocabulary: [
      {
        kanji: 'メニュー',
        hiragana: 'めにゅー',
        romaji: 'menyu',
        english: 'menu',
      },
      {
        kanji: '水',
        hiragana: 'みず',
        romaji: 'mizu',
        english: 'water',
      },
      {
        kanji: 'お会計',
        hiragana: 'おかいけい',
        romaji: 'okaikei',
        english: 'bill; checkout',
      },
      {
        kanji: 'これ',
        hiragana: 'これ',
        romaji: 'kore',
        english: 'this',
      },
      {
        kanji: '一つ',
        hiragana: 'ひとつ',
        romaji: 'hitotsu',
        english: 'one item',
      },
      {
        kanji: '二つ',
        hiragana: 'ふたつ',
        romaji: 'futatsu',
        english: 'two items',
      },
    ],
    practiceLines: [
      {
        kanji: 'メニューをください。',
        hiragana: 'めにゅーをください。',
        romaji: 'menyu o kudasai.',
        english: 'A menu, please.',
      },
      {
        kanji: '水を一つください。',
        hiragana: 'みずをひとつください。',
        romaji: 'mizu o hitotsu kudasai.',
        english: 'One water, please.',
      },
      {
        kanji: 'お会計をお願いします。',
        hiragana: 'おかいけいをおねがいします。',
        romaji: 'okaikei o onegai shimasu.',
        english: 'The bill, please.',
      },
    ],
    activities: [n5RestaurantBillActivity],
  },
  {
    id: 'N5-05',
    level: 'N5',
    title: 'Navigating Train Infrastructure (駅と電車)',
    scenario:
      'A learner enters a station, buys a ticket, finds the ticket gate, checks the platform number, and confirms whether a train goes to the intended destination.',
    canDoStatements: [
      'Ask where station facilities are using ～はどこですか.',
      'Ask whether a train goes to a destination using ～に行きますか.',
      'Read simple platform, destination, local, and rapid train signs.',
    ],
    culturalNotes: [
      '行き after a place name means “bound for,” which is essential on train signs.',
      '各駅停車 stops at every station, while 快速 skips some stations and can surprise beginners.',
      '番線 identifies the platform track number; it is often announced quickly after the destination.',
    ],
    grammarDetails: [
      {
        pattern: '～はどこですか',
        meaning: 'Asks where a place or facility is.',
        example: {
          kanji: '改札口はどこですか。',
          hiragana: 'かいさつぐちはどこですか。',
          romaji: 'kaisatsuguchi wa doko desu ka.',
          english: 'Where is the ticket gate?',
        },
      },
      {
        pattern: '～に行きますか',
        meaning: 'Asks whether something goes to a destination.',
        example: {
          kanji: 'この電車は新宿に行きますか。',
          hiragana: 'このでんしゃはしんじゅくにいきますか。',
          romaji: 'kono densha wa Shinjuku ni ikimasu ka.',
          english: 'Does this train go to Shinjuku?',
        },
      },
    ],
    grammarPoints: ['～はどこですか', '～に行きますか'],
    vocabulary: [
      {
        kanji: '切符',
        hiragana: 'きっぷ',
        romaji: 'kippu',
        english: 'ticket',
      },
      {
        kanji: '改札口',
        hiragana: 'かいさつぐち',
        romaji: 'kaisatsuguchi',
        english: 'ticket gate',
      },
      {
        kanji: '何番線',
        hiragana: 'なんばんせん',
        romaji: 'nan-bansen',
        english: 'which platform',
      },
      {
        kanji: '行き',
        hiragana: 'いき',
        romaji: 'iki',
        english: 'bound for',
      },
      {
        kanji: '各駅停車',
        hiragana: 'かくえきていしゃ',
        romaji: 'kakueki-teisha',
        english: 'local train',
      },
      {
        kanji: '快速',
        hiragana: 'かいそく',
        romaji: 'kaisoku',
        english: 'rapid train',
      },
    ],
    practiceLines: [
      {
        kanji: '切符を買います。',
        hiragana: 'きっぷをかいます。',
        romaji: 'kippu o kaimasu.',
        english: 'I buy a ticket.',
      },
      {
        kanji: '改札口はどこですか。',
        hiragana: 'かいさつぐちはどこですか。',
        romaji: 'kaisatsuguchi wa doko desu ka.',
        english: 'Where is the ticket gate?',
      },
      {
        kanji: '快速は新宿に行きますか。',
        hiragana: 'かいそくはしんじゅくにいきますか。',
        romaji: 'kaisoku wa Shinjuku ni ikimasu ka.',
        english: 'Does the rapid train go to Shinjuku?',
      },
    ],
    activities: [n5TrainSignActivity],
  },
]