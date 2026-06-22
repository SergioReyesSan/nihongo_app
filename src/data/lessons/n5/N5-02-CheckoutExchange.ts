import type { Lesson } from '@/types/learning'

export const N5_02_Lesson: Lesson = {
  "id": "N5-02",
  "level": "N5",
  "title": "Checkout at the Convenience Store (コンビニのレジ)",
  "scenario": "A busy convenience store checkout with predictable service questions about bags, warming food, point cards, and payment.",
  "canDoStatements": [
    "Accept or decline checkout services.",
    "Recognize common register prompts."
  ],
  "culturalNotes": [
    "大丈夫です often means “No, thank you” when declining a service."
  ],
  "grammarDetails": [
    {
      "pattern": "～をお願いします",
      "meaning": "Politely asks for a specific item or service.",
      "example": {
        "kanji": "袋をお願いします。",
        "hiragana": "ふくろをおねがいします。",
        "romaji": "fukuro o onegai shimasu.",
        "english": "A bag, please."
      }
    },
    {
      "pattern": "～は大丈夫です",
      "meaning": "Politely declines an offered item or service.",
      "example": {
        "kanji": "袋は大丈夫です。",
        "hiragana": "ふくろはだいじょうぶです。",
        "romaji": "fukuro wa daijobu desu.",
        "english": "No bag is fine."
      }
    }
  ],
  "grammarPoints": [
    "～をお願いします",
    "～は大丈夫です"
  ],
  "vocabulary": [
    {
      "kanji": "袋",
      "hiragana": "ふくろ",
      "romaji": "fukuro",
      "english": "bag"
    },
    {
      "kanji": "温め",
      "hiragana": "あたため",
      "romaji": "atatame",
      "english": "warming up"
    },
    {
      "kanji": "ポイントカード",
      "hiragana": "ぽいんとかーど",
      "romaji": "pointo kado",
      "english": "point card"
    },
    {
      "kanji": "お会計",
      "hiragana": "おかいけい",
      "romaji": "okaikei",
      "english": "checkout; bill"
    },
    {
      "kanji": "電子マネー",
      "hiragana": "でんしまねー",
      "romaji": "denshi mane",
      "english": "electronic money"
    },
    {
      "kanji": "お弁当",
      "hiragana": "おべんとう",
      "romaji": "obento",
      "english": "boxed lunch"
    }
  ],
  "practiceLines": [
    {
      "kanji": "袋をお願いします。",
      "hiragana": "ふくろをおねがいします。",
      "romaji": "fukuro o onegai shimasu.",
      "english": "A bag, please."
    },
    {
      "kanji": "電子マネーでお願いします。",
      "hiragana": "でんしまねーでおねがいします。",
      "romaji": "denshi mane de onegai shimasu.",
      "english": "Electronic money, please."
    }
  ],
  "activities": [
    {
      "id": "n5-02-bento-warming-response",
      "type": "multiple_choice",
      "prompt": "Choose the natural response when the clerk asks whether to heat your bento.",
      "listeningCue": {
        "kanji": "お弁当を温めますか。",
        "hiragana": "おべんとうをあたためますか。",
        "romaji": "obento o atatamemasu ka.",
        "english": "Would you like me to heat the bento?"
      },
      "options": [
        {
          "id": "please-warm",
          "choice": {
            "kanji": "はい、お願いします。",
            "hiragana": "はい、おねがいします。",
            "romaji": "hai, onegai shimasu.",
            "english": "Yes, please."
          },
          "isCorrect": true,
          "feedback": "Natural and polite. お願いします confirms the offered service clearly."
        },
        {
          "id": "bag-please-wrong-context",
          "choice": {
            "kanji": "袋をお願いします。",
            "hiragana": "ふくろをおねがいします。",
            "romaji": "fukuro o onegai shimasu.",
            "english": "A bag, please."
          },
          "isCorrect": false,
          "feedback": "This is useful at checkout, but it answers a bag question, not a warming question."
        },
        {
          "id": "points-card-wrong-context",
          "choice": {
            "kanji": "ポイントカードはありません。",
            "hiragana": "ぽいんとかーどはありません。",
            "romaji": "pointo kado wa arimasen.",
            "english": "I do not have a point card."
          },
          "isCorrect": false,
          "feedback": "This answers a different common register question. Listen for 温めますか before choosing."
        }
      ]
    },
    {
      "id": "n5-02-bag-decline-choice",
      "type": "multiple_choice",
      "prompt": "Choose the natural way to decline a bag at checkout.",
      "listeningCue": {
        "kanji": "袋は大丈夫です。",
        "hiragana": "ふくろはだいじょうぶです。",
        "romaji": "fukuro wa daijobu desu.",
        "english": "No bag is fine."
      },
      "options": [
        {
          "id": "n5-02-bag-decline-choice-correct",
          "choice": {
            "kanji": "袋は大丈夫です。",
            "hiragana": "ふくろはだいじょうぶです。",
            "romaji": "fukuro wa daijobu desu.",
            "english": "No bag is fine."
          },
          "isCorrect": true,
          "feedback": "Correct. は大丈夫です softly declines an offered item."
        },
        {
          "id": "n5-02-bag-decline-choice-distractor-1",
          "choice": {
            "kanji": "袋をお願いします。",
            "hiragana": "ふくろをおねがいします。",
            "romaji": "fukuro o onegai shimasu.",
            "english": "A bag, please."
          },
          "isCorrect": false,
          "feedback": "This accepts the bag, so it is the opposite response."
        },
        {
          "id": "n5-02-bag-decline-choice-distractor-2",
          "choice": {
            "kanji": "お会計をお願いします。",
            "hiragana": "おかいけいをおねがいします。",
            "romaji": "okaikei o onegai shimasu.",
            "english": "Checkout, please."
          },
          "isCorrect": false,
          "feedback": "This asks to pay but does not answer the bag question."
        }
      ]
    },
    {
      "id": "n5-02-electronic-money-choice",
      "type": "multiple_choice",
      "prompt": "Choose the phrase for paying with electronic money.",
      "listeningCue": {
        "kanji": "電子マネーでお願いします。",
        "hiragana": "でんしまねーでおねがいします。",
        "romaji": "denshi mane de onegai shimasu.",
        "english": "Electronic money, please."
      },
      "options": [
        {
          "id": "n5-02-electronic-money-choice-correct",
          "choice": {
            "kanji": "電子マネーでお願いします。",
            "hiragana": "でんしまねーでおねがいします。",
            "romaji": "denshi mane de onegai shimasu.",
            "english": "Electronic money, please."
          },
          "isCorrect": true,
          "feedback": "Correct. で marks the payment method here."
        },
        {
          "id": "n5-02-electronic-money-choice-distractor-1",
          "choice": {
            "kanji": "電子マネーを温めます。",
            "hiragana": "でんしまねーをあたためます。",
            "romaji": "denshi mane o atatamemasu.",
            "english": "I heat electronic money."
          },
          "isCorrect": false,
          "feedback": "This borrows the warming verb from bento service and creates the wrong meaning."
        },
        {
          "id": "n5-02-electronic-money-choice-distractor-2",
          "choice": {
            "kanji": "ポイントカードはありません。",
            "hiragana": "ぽいんとかーどはありません。",
            "romaji": "pointo kado wa arimasen.",
            "english": "I do not have a point card."
          },
          "isCorrect": false,
          "feedback": "This answers the point-card question, not the payment method."
        }
      ]
    },
    {
      "id": "n5-02-payment-method-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for the payment method.",
      "target": {
        "kanji": "電子マネーでお願いします。",
        "hiragana": "でんしまねーでおねがいします。",
        "romaji": "denshi mane de onegai shimasu.",
        "english": "Electronic money, please."
      },
      "beforeGap": {
        "kanji": "電子マネー",
        "hiragana": "でんしまねー",
        "romaji": "denshi mane",
        "english": "electronic money"
      },
      "afterGap": {
        "kanji": "お願いします。",
        "hiragana": "おねがいします。",
        "romaji": "onegai shimasu.",
        "english": "please"
      },
      "choices": [
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": true,
          "explanation": "で marks a method, including how you pay."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "を marks a direct object, but the payment method needs で."
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "に often marks a destination or time, not the payment method in this phrase."
        }
      ]
    }
  ]
}
