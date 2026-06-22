import type { Lesson } from '@/types/learning'

export const N5_03_Lesson: Lesson = {
  "id": "N5-03",
  "level": "N5",
  "title": "Ordering at a Coffee Shop (喫茶店)",
  "scenario": "A learner orders a drink, chooses hot or iced, answers size questions, and says whether the order is for here or to go.",
  "canDoStatements": [
    "Order a drink with item, temperature, and size words.",
    "Use で to mark dine-in, takeout, or order style."
  ],
  "culturalNotes": [
    "店内 means staying inside the shop; 持ち帰り means taking the item away."
  ],
  "grammarDetails": [
    {
      "pattern": "～で",
      "meaning": "Marks the location, means, or style of an action.",
      "example": {
        "kanji": "店内で飲みます。",
        "hiragana": "てんないでのみます。",
        "romaji": "tennai de nomimasu.",
        "english": "I drink inside the shop."
      }
    },
    {
      "pattern": "～でお願いします",
      "meaning": "Politely selects an option, format, or method.",
      "example": {
        "kanji": "ホットでお願いします。",
        "hiragana": "ほっとでおねがいします。",
        "romaji": "hotto de onegai shimasu.",
        "english": "Hot, please."
      }
    }
  ],
  "grammarPoints": [
    "～で",
    "～でお願いします"
  ],
  "vocabulary": [
    {
      "kanji": "ホット",
      "hiragana": "ほっと",
      "romaji": "hotto",
      "english": "hot"
    },
    {
      "kanji": "アイス",
      "hiragana": "あいす",
      "romaji": "aisu",
      "english": "iced"
    },
    {
      "kanji": "サイズ",
      "hiragana": "さいず",
      "romaji": "saizu",
      "english": "size"
    },
    {
      "kanji": "店内",
      "hiragana": "てんない",
      "romaji": "tennai",
      "english": "inside the shop"
    },
    {
      "kanji": "持ち帰り",
      "hiragana": "もちかえり",
      "romaji": "mochikaeri",
      "english": "takeout"
    },
    {
      "kanji": "喫茶店",
      "hiragana": "きっさてん",
      "romaji": "kissaten",
      "english": "coffee shop"
    }
  ],
  "practiceLines": [
    {
      "kanji": "アイスコーヒーをお願いします。",
      "hiragana": "あいすこーひーをおねがいします。",
      "romaji": "aisu kohi o onegai shimasu.",
      "english": "Iced coffee, please."
    },
    {
      "kanji": "持ち帰りでお願いします。",
      "hiragana": "もちかえりでおねがいします。",
      "romaji": "mochikaeri de onegai shimasu.",
      "english": "To go, please."
    }
  ],
  "activities": [
    {
      "id": "n5-03-dine-in-takeout-reading",
      "type": "multiple_choice",
      "prompt": "Choose the response that matches eating inside the coffee shop.",
      "listeningCue": {
        "kanji": "店内でお願いします。",
        "hiragana": "てんないでおねがいします。",
        "romaji": "tennai de onegai shimasu.",
        "english": "For here, please."
      },
      "options": [
        {
          "id": "dine-in",
          "choice": {
            "kanji": "店内でお願いします。",
            "hiragana": "てんないでおねがいします。",
            "romaji": "tennai de onegai shimasu.",
            "english": "For here, please."
          },
          "isCorrect": true,
          "feedback": "Correct. 店内で uses で to mark the place or mode for having the drink."
        },
        {
          "id": "takeout",
          "choice": {
            "kanji": "持ち帰りでお願いします。",
            "hiragana": "もちかえりでおねがいします。",
            "romaji": "mochikaeri de onegai shimasu.",
            "english": "To go, please."
          },
          "isCorrect": false,
          "feedback": "This is natural, but it means takeout. Listen for 店内 when the customer stays inside."
        },
        {
          "id": "wrong-particle",
          "choice": {
            "kanji": "店内にお願いします。",
            "hiragana": "てんないにおねがいします。",
            "romaji": "tennai ni onegai shimasu.",
            "english": "Inside the shop to please."
          },
          "isCorrect": false,
          "feedback": "に is a common mix-up here. Use で for the setting or manner of the order."
        }
      ]
    },
    {
      "id": "n5-03-hot-size-choice",
      "type": "multiple_choice",
      "prompt": "Choose the order for a hot small coffee.",
      "listeningCue": {
        "kanji": "ホットの小さいサイズでお願いします。",
        "hiragana": "ほっとのちいさいさいずでおねがいします。",
        "romaji": "hotto no chiisai saizu de onegai shimasu.",
        "english": "A hot small size, please."
      },
      "options": [
        {
          "id": "n5-03-hot-size-choice-correct",
          "choice": {
            "kanji": "ホットの小さいサイズでお願いします。",
            "hiragana": "ほっとのちいさいさいずでおねがいします。",
            "romaji": "hotto no chiisai saizu de onegai shimasu.",
            "english": "A hot small size, please."
          },
          "isCorrect": true,
          "feedback": "Correct. The order combines temperature, size, and でお願いします."
        },
        {
          "id": "n5-03-hot-size-choice-distractor-1",
          "choice": {
            "kanji": "アイスの大きいサイズでお願いします。",
            "hiragana": "あいすのおおきいさいずでおねがいします。",
            "romaji": "aisu no okii saizu de onegai shimasu.",
            "english": "An iced large size, please."
          },
          "isCorrect": false,
          "feedback": "This changes both temperature and size."
        },
        {
          "id": "n5-03-hot-size-choice-distractor-2",
          "choice": {
            "kanji": "店内で飲みます。",
            "hiragana": "てんないでのみます。",
            "romaji": "tennai de nomimasu.",
            "english": "I drink inside the shop."
          },
          "isCorrect": false,
          "feedback": "This says where the drink is consumed, not the order details."
        }
      ]
    },
    {
      "id": "n5-03-takeout-choice",
      "type": "multiple_choice",
      "prompt": "Choose the response that means “to go.”",
      "listeningCue": {
        "kanji": "持ち帰りでお願いします。",
        "hiragana": "もちかえりでおねがいします。",
        "romaji": "mochikaeri de onegai shimasu.",
        "english": "To go, please."
      },
      "options": [
        {
          "id": "n5-03-takeout-choice-correct",
          "choice": {
            "kanji": "持ち帰りでお願いします。",
            "hiragana": "もちかえりでおねがいします。",
            "romaji": "mochikaeri de onegai shimasu.",
            "english": "To go, please."
          },
          "isCorrect": true,
          "feedback": "Correct. 持ち帰り means takeout."
        },
        {
          "id": "n5-03-takeout-choice-distractor-1",
          "choice": {
            "kanji": "店内でお願いします。",
            "hiragana": "てんないでおねがいします。",
            "romaji": "tennai de onegai shimasu.",
            "english": "For here, please."
          },
          "isCorrect": false,
          "feedback": "店内 is the opposite service choice: staying inside."
        },
        {
          "id": "n5-03-takeout-choice-distractor-2",
          "choice": {
            "kanji": "サイズは小さいです。",
            "hiragana": "さいずはちいさいです。",
            "romaji": "saizu wa chiisai desu.",
            "english": "The size is small."
          },
          "isCorrect": false,
          "feedback": "This answers a size question, not a dine-in/takeout question."
        }
      ]
    },
    {
      "id": "n5-03-iced-coffee-builder",
      "type": "sentence_builder",
      "prompt": "Build “Iced coffee, please.”",
      "target": {
        "kanji": "アイスコーヒーをお願いします。",
        "hiragana": "あいすこーひーをおねがいします。",
        "romaji": "aisu kohi o onegai shimasu.",
        "english": "Iced coffee, please."
      },
      "tokens": [
        {
          "id": "n5-03-iced-coffee-object",
          "line": {
            "kanji": "アイスコーヒーを",
            "hiragana": "あいすこーひーを",
            "romaji": "aisu kohi o",
            "english": "iced coffee"
          }
        },
        {
          "id": "n5-03-please",
          "line": {
            "kanji": "お願いします。",
            "hiragana": "おねがいします。",
            "romaji": "onegai shimasu.",
            "english": "please"
          }
        },
        {
          "id": "n5-03-hot-distractor",
          "line": {
            "kanji": "ホットを",
            "hiragana": "ほっとを",
            "romaji": "hotto o",
            "english": "hot"
          }
        }
      ],
      "solutionTokenIds": [
        "n5-03-iced-coffee-object",
        "n5-03-please"
      ]
    }
  ]
}
