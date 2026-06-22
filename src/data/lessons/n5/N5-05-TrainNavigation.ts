import type { Lesson } from '@/types/learning'

export const N5_05_Lesson: Lesson = {
  "id": "N5-05",
  "level": "N5",
  "title": "Navigating Train Infrastructure (駅と電車)",
  "scenario": "A learner buys a ticket, finds the gate, checks the platform, and confirms whether a train goes to the destination.",
  "canDoStatements": [
    "Ask where station facilities are using ～はどこですか.",
    "Ask whether a train goes to a destination using ～に行きますか."
  ],
  "culturalNotes": [
    "行き after a place name means “bound for.”"
  ],
  "grammarDetails": [
    {
      "pattern": "～はどこですか",
      "meaning": "Asks where a place or facility is.",
      "example": {
        "kanji": "改札口はどこですか。",
        "hiragana": "かいさつぐちはどこですか。",
        "romaji": "kaisatsuguchi wa doko desu ka.",
        "english": "Where is the ticket gate?"
      }
    },
    {
      "pattern": "～に行きますか",
      "meaning": "Asks whether something goes to a destination.",
      "example": {
        "kanji": "この電車は新宿に行きますか。",
        "hiragana": "このでんしゃはしんじゅくにいきますか。",
        "romaji": "kono densha wa Shinjuku ni ikimasu ka.",
        "english": "Does this train go to Shinjuku?"
      }
    }
  ],
  "grammarPoints": [
    "～はどこですか",
    "～に行きますか"
  ],
  "vocabulary": [
    {
      "kanji": "切符",
      "hiragana": "きっぷ",
      "romaji": "kippu",
      "english": "ticket"
    },
    {
      "kanji": "改札口",
      "hiragana": "かいさつぐち",
      "romaji": "kaisatsuguchi",
      "english": "ticket gate"
    },
    {
      "kanji": "何番線",
      "hiragana": "なんばんせん",
      "romaji": "nan-bansen",
      "english": "which platform"
    },
    {
      "kanji": "行き",
      "hiragana": "いき",
      "romaji": "iki",
      "english": "bound for"
    },
    {
      "kanji": "各駅停車",
      "hiragana": "かくえきていしゃ",
      "romaji": "kakueki-teisha",
      "english": "local train"
    },
    {
      "kanji": "快速",
      "hiragana": "かいそく",
      "romaji": "kaisoku",
      "english": "rapid train"
    }
  ],
  "practiceLines": [
    {
      "kanji": "切符を買います。",
      "hiragana": "きっぷをかいます。",
      "romaji": "kippu o kaimasu.",
      "english": "I buy a ticket."
    },
    {
      "kanji": "快速は新宿に行きますか。",
      "hiragana": "かいそくはしんじゅくにいきますか。",
      "romaji": "kaisoku wa Shinjuku ni ikimasu ka.",
      "english": "Does the rapid train go to Shinjuku?"
    }
  ],
  "activities": [
    {
      "id": "n5-05-train-platform-sign",
      "type": "multiple_choice",
      "prompt": "Choose the sign that matches a train going to Shinjuku on platform three.",
      "listeningCue": {
        "kanji": "新宿行きは三番線です。",
        "hiragana": "しんじゅくいきはさんばんせんです。",
        "romaji": "Shinjuku iki wa san-bansen desu.",
        "english": "The train bound for Shinjuku is on platform three."
      },
      "options": [
        {
          "id": "platform-three-shinjuku",
          "choice": {
            "kanji": "三番線 新宿行き",
            "hiragana": "さんばんせん しんじゅくいき",
            "romaji": "san-bansen Shinjuku iki",
            "english": "Platform three, bound for Shinjuku"
          },
          "isCorrect": true,
          "feedback": "Correct. 三番線 gives the platform and 新宿行き gives the destination."
        },
        {
          "id": "platform-two-rapid",
          "choice": {
            "kanji": "二番線 快速",
            "hiragana": "にばんせん かいそく",
            "romaji": "ni-bansen kaisoku",
            "english": "Platform two, rapid train"
          },
          "isCorrect": false,
          "feedback": "This shows a platform and train type, but not platform three or the Shinjuku destination."
        },
        {
          "id": "gate-only",
          "choice": {
            "kanji": "改札口はこちらです。",
            "hiragana": "かいさつぐちはこちらです。",
            "romaji": "kaisatsuguchi wa kochira desu.",
            "english": "The ticket gate is this way."
          },
          "isCorrect": false,
          "feedback": "This helps you find the gate, but it does not answer which platform the train uses."
        }
      ]
    },
    {
      "id": "n5-05-ticket-gate-choice",
      "type": "multiple_choice",
      "prompt": "Choose the question for asking where the ticket gate is.",
      "listeningCue": {
        "kanji": "改札口はどこですか。",
        "hiragana": "かいさつぐちはどこですか。",
        "romaji": "kaisatsuguchi wa doko desu ka.",
        "english": "Where is the ticket gate?"
      },
      "options": [
        {
          "id": "n5-05-ticket-gate-choice-correct",
          "choice": {
            "kanji": "改札口はどこですか。",
            "hiragana": "かいさつぐちはどこですか。",
            "romaji": "kaisatsuguchi wa doko desu ka.",
            "english": "Where is the ticket gate?"
          },
          "isCorrect": true,
          "feedback": "Correct. はどこですか asks where a place or facility is."
        },
        {
          "id": "n5-05-ticket-gate-choice-distractor-1",
          "choice": {
            "kanji": "切符を買います。",
            "hiragana": "きっぷをかいます。",
            "romaji": "kippu o kaimasu.",
            "english": "I buy a ticket."
          },
          "isCorrect": false,
          "feedback": "This is a statement about buying a ticket, not a location question."
        },
        {
          "id": "n5-05-ticket-gate-choice-distractor-2",
          "choice": {
            "kanji": "快速は新宿に行きますか。",
            "hiragana": "かいそくはしんじゅくにいきますか。",
            "romaji": "kaisoku wa Shinjuku ni ikimasu ka.",
            "english": "Does the rapid train go to Shinjuku?"
          },
          "isCorrect": false,
          "feedback": "This asks about a train destination, not the ticket gate location."
        }
      ]
    },
    {
      "id": "n5-05-gate-location-builder",
      "type": "sentence_builder",
      "prompt": "Build “Where is the ticket gate?”",
      "target": {
        "kanji": "改札口はどこですか。",
        "hiragana": "かいさつぐちはどこですか。",
        "romaji": "kaisatsuguchi wa doko desu ka.",
        "english": "Where is the ticket gate?"
      },
      "tokens": [
        {
          "id": "n5-05-gate-topic",
          "line": {
            "kanji": "改札口は",
            "hiragana": "かいさつぐちは",
            "romaji": "kaisatsuguchi wa",
            "english": "the ticket gate"
          }
        },
        {
          "id": "n5-05-where",
          "line": {
            "kanji": "どこですか。",
            "hiragana": "どこですか。",
            "romaji": "doko desu ka.",
            "english": "where is it?"
          }
        },
        {
          "id": "n5-05-platform-distractor",
          "line": {
            "kanji": "何番線は",
            "hiragana": "なんばんせんは",
            "romaji": "nan-bansen wa",
            "english": "which platform"
          }
        }
      ],
      "solutionTokenIds": [
        "n5-05-gate-topic",
        "n5-05-where"
      ]
    },
    {
      "id": "n5-05-destination-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle that marks the destination.",
      "target": {
        "kanji": "快速は新宿に行きますか。",
        "hiragana": "かいそくはしんじゅくにいきますか。",
        "romaji": "kaisoku wa Shinjuku ni ikimasu ka.",
        "english": "Does the rapid train go to Shinjuku?"
      },
      "beforeGap": {
        "kanji": "快速は新宿",
        "hiragana": "かいそくはしんじゅく",
        "romaji": "kaisoku wa Shinjuku",
        "english": "the rapid train to Shinjuku"
      },
      "afterGap": {
        "kanji": "行きますか。",
        "hiragana": "いきますか。",
        "romaji": "ikimasu ka.",
        "english": "does it go?"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "に marks the destination of 行きます."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で marks where an action happens, but 新宿 is the destination here."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "を marks a direct object, not the destination of 行きます."
        }
      ]
    }
  ]
}
