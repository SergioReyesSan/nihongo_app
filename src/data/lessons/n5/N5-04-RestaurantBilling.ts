import type { Lesson } from '@/types/learning'

export const N5_04_Lesson: Lesson = {
  "id": "N5-04",
  "level": "N5",
  "title": "Dining at a Restaurant (飲食店での注文)",
  "scenario": "A casual restaurant flow where the learner asks for items, orders quantities, and requests the bill.",
  "canDoStatements": [
    "Ask for common restaurant items using ～をください.",
    "Use ひとつ and ふたつ for simple quantities."
  ],
  "culturalNotes": [
    "お会計をお願いします is enough to signal that you are ready to pay."
  ],
  "grammarDetails": [
    {
      "pattern": "～をください",
      "meaning": "Politely asks for an item.",
      "example": {
        "kanji": "メニューをください。",
        "hiragana": "めにゅーをください。",
        "romaji": "menyu o kudasai.",
        "english": "A menu, please."
      }
    },
    {
      "pattern": "ひとつ / ふたつ",
      "meaning": "General counters for one item and two items.",
      "example": {
        "kanji": "これを二つください。",
        "hiragana": "これをふたつください。",
        "romaji": "kore o futatsu kudasai.",
        "english": "Two of these, please."
      }
    }
  ],
  "grammarPoints": [
    "～をください",
    "ひとつ / ふたつ"
  ],
  "vocabulary": [
    {
      "kanji": "メニュー",
      "hiragana": "めにゅー",
      "romaji": "menyu",
      "english": "menu"
    },
    {
      "kanji": "水",
      "hiragana": "みず",
      "romaji": "mizu",
      "english": "water"
    },
    {
      "kanji": "お会計",
      "hiragana": "おかいけい",
      "romaji": "okaikei",
      "english": "bill; checkout"
    },
    {
      "kanji": "これ",
      "hiragana": "これ",
      "romaji": "kore",
      "english": "this"
    },
    {
      "kanji": "一つ",
      "hiragana": "ひとつ",
      "romaji": "hitotsu",
      "english": "one item"
    },
    {
      "kanji": "二つ",
      "hiragana": "ふたつ",
      "romaji": "futatsu",
      "english": "two items"
    }
  ],
  "practiceLines": [
    {
      "kanji": "メニューをください。",
      "hiragana": "めにゅーをください。",
      "romaji": "menyu o kudasai.",
      "english": "A menu, please."
    },
    {
      "kanji": "お会計をお願いします。",
      "hiragana": "おかいけいをおねがいします。",
      "romaji": "okaikei o onegai shimasu.",
      "english": "The bill, please."
    }
  ],
  "activities": [
    {
      "id": "n5-04-restaurant-bill-request",
      "type": "multiple_choice",
      "prompt": "Choose the polite phrase to ask the server for the bill.",
      "listeningCue": {
        "kanji": "お会計をお願いします。",
        "hiragana": "おかいけいをおねがいします。",
        "romaji": "okaikei o onegai shimasu.",
        "english": "The bill, please."
      },
      "options": [
        {
          "id": "bill-please",
          "choice": {
            "kanji": "お会計をお願いします。",
            "hiragana": "おかいけいをおねがいします。",
            "romaji": "okaikei o onegai shimasu.",
            "english": "The bill, please."
          },
          "isCorrect": true,
          "feedback": "Correct. This is a natural restaurant phrase for asking to pay."
        },
        {
          "id": "water-please",
          "choice": {
            "kanji": "水をください。",
            "hiragana": "みずをください。",
            "romaji": "mizu o kudasai.",
            "english": "Water, please."
          },
          "isCorrect": false,
          "feedback": "This is polite, but it asks for water rather than the bill."
        },
        {
          "id": "two-please",
          "choice": {
            "kanji": "二つください。",
            "hiragana": "ふたつください。",
            "romaji": "futatsu kudasai.",
            "english": "Two, please."
          },
          "isCorrect": false,
          "feedback": "This uses a useful counter pattern, but it does not request checkout."
        }
      ]
    },
    {
      "id": "n5-04-menu-request-choice",
      "type": "multiple_choice",
      "prompt": "Choose the phrase for asking for a menu.",
      "listeningCue": {
        "kanji": "メニューをください。",
        "hiragana": "めにゅーをください。",
        "romaji": "menyu o kudasai.",
        "english": "A menu, please."
      },
      "options": [
        {
          "id": "n5-04-menu-request-choice-correct",
          "choice": {
            "kanji": "メニューをください。",
            "hiragana": "めにゅーをください。",
            "romaji": "menyu o kudasai.",
            "english": "A menu, please."
          },
          "isCorrect": true,
          "feedback": "Correct. をください is a direct polite request for an item."
        },
        {
          "id": "n5-04-menu-request-choice-distractor-1",
          "choice": {
            "kanji": "水を一つください。",
            "hiragana": "みずをひとつください。",
            "romaji": "mizu o hitotsu kudasai.",
            "english": "One water, please."
          },
          "isCorrect": false,
          "feedback": "This is a good restaurant phrase, but it asks for water."
        },
        {
          "id": "n5-04-menu-request-choice-distractor-2",
          "choice": {
            "kanji": "お会計をお願いします。",
            "hiragana": "おかいけいをおねがいします。",
            "romaji": "okaikei o onegai shimasu.",
            "english": "The bill, please."
          },
          "isCorrect": false,
          "feedback": "This is for paying at the end of the meal."
        }
      ]
    },
    {
      "id": "n5-04-two-water-builder",
      "type": "sentence_builder",
      "prompt": "Build “Two waters, please.”",
      "target": {
        "kanji": "水を二つください。",
        "hiragana": "みずをふたつください。",
        "romaji": "mizu o futatsu kudasai.",
        "english": "Two waters, please."
      },
      "tokens": [
        {
          "id": "n5-04-water-object",
          "line": {
            "kanji": "水を",
            "hiragana": "みずを",
            "romaji": "mizu o",
            "english": "water"
          }
        },
        {
          "id": "n5-04-two-counter",
          "line": {
            "kanji": "二つ",
            "hiragana": "ふたつ",
            "romaji": "futatsu",
            "english": "two items"
          }
        },
        {
          "id": "n5-04-kudasai",
          "line": {
            "kanji": "ください。",
            "hiragana": "ください。",
            "romaji": "kudasai.",
            "english": "please"
          }
        },
        {
          "id": "n5-04-one-counter-distractor",
          "line": {
            "kanji": "一つ",
            "hiragana": "ひとつ",
            "romaji": "hitotsu",
            "english": "one item"
          }
        }
      ],
      "solutionTokenIds": [
        "n5-04-water-object",
        "n5-04-two-counter",
        "n5-04-kudasai"
      ]
    },
    {
      "id": "n5-04-bill-builder",
      "type": "sentence_builder",
      "prompt": "Build “The bill, please.”",
      "target": {
        "kanji": "お会計をお願いします。",
        "hiragana": "おかいけいをおねがいします。",
        "romaji": "okaikei o onegai shimasu.",
        "english": "The bill, please."
      },
      "tokens": [
        {
          "id": "n5-04-bill-object",
          "line": {
            "kanji": "お会計を",
            "hiragana": "おかいけいを",
            "romaji": "okaikei o",
            "english": "the bill"
          }
        },
        {
          "id": "n5-04-bill-please",
          "line": {
            "kanji": "お願いします。",
            "hiragana": "おねがいします。",
            "romaji": "onegai shimasu.",
            "english": "please"
          }
        },
        {
          "id": "n5-04-menu-distractor",
          "line": {
            "kanji": "メニューを",
            "hiragana": "めにゅーを",
            "romaji": "menyu o",
            "english": "menu"
          }
        }
      ],
      "solutionTokenIds": [
        "n5-04-bill-object",
        "n5-04-bill-please"
      ]
    }
  ]
}
