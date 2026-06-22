import type { Lesson } from '@/types/learning'

export const N4_01_Lesson: Lesson = {
  "id": "N4-01",
  "level": "N4",
  "title": "Table Reservations & Group Dining (居酒屋の予約)",
  "scenario": "A group reservation where the learner confirms time, headcount, smoking preference, and all-you-can-drink options.",
  "canDoStatements": [
    "Confirm a restaurant reservation after arriving.",
    "Answer group size and seating questions politely."
  ],
  "culturalNotes": [
    "何名様 is a service phrase for asking group size."
  ],
  "grammarDetails": [
    {
      "pattern": "～てから",
      "meaning": "After doing one action, another action follows.",
      "example": {
        "kanji": "六時に着いてから予約を確認します。",
        "hiragana": "ろくじについてからよやくをかくにんします。",
        "romaji": "rokuji ni tsuite kara yoyaku o kakunin shimasu.",
        "english": "After arriving at six, I will confirm the reservation."
      }
    },
    {
      "pattern": "～のとき",
      "meaning": "When a situation is true.",
      "example": {
        "kanji": "禁煙席のときは入口に近いです。",
        "hiragana": "きんえんせきのときはいりぐちにちかいです。",
        "romaji": "kinen seki no toki wa iriguchi ni chikai desu.",
        "english": "When it is a non-smoking seat, it is near the entrance."
      }
    }
  ],
  "grammarPoints": [
    "～てから",
    "～のとき"
  ],
  "vocabulary": [
    {
      "kanji": "予約",
      "hiragana": "よやく",
      "romaji": "yoyaku",
      "english": "reservation"
    },
    {
      "kanji": "席",
      "hiragana": "せき",
      "romaji": "seki",
      "english": "seat"
    },
    {
      "kanji": "飲み放題",
      "hiragana": "のみほうだい",
      "romaji": "nomihodai",
      "english": "all-you-can-drink"
    },
    {
      "kanji": "禁煙",
      "hiragana": "きんえん",
      "romaji": "kinen",
      "english": "non-smoking"
    },
    {
      "kanji": "喫煙",
      "hiragana": "きつえん",
      "romaji": "kitsuen",
      "english": "smoking"
    },
    {
      "kanji": "何名様",
      "hiragana": "なんめいさま",
      "romaji": "nanmei-sama",
      "english": "how many people"
    }
  ],
  "practiceLines": [
    {
      "kanji": "六時に着いてから予約を確認します。",
      "hiragana": "ろくじについてからよやくをかくにんします。",
      "romaji": "rokuji ni tsuite kara yoyaku o kakunin shimasu.",
      "english": "After arriving at six, I will confirm the reservation."
    },
    {
      "kanji": "禁煙席のときは入口に近いです。",
      "hiragana": "きんえんせきのときはいりぐちにちかいです。",
      "romaji": "kinen seki no toki wa iriguchi ni chikai desu.",
      "english": "When it is a non-smoking seat, it is near the entrance."
    }
  ],
  "activities": [
    {
      "id": "n4-reservation-after-builder",
      "type": "sentence_builder",
      "prompt": "Build: After arriving at six, I will confirm the reservation.",
      "target": {
        "kanji": "六時に着いてから予約を確認します。",
        "hiragana": "ろくじについてからよやくをかくにんします。",
        "romaji": "rokuji ni tsuite kara yoyaku o kakunin shimasu.",
        "english": "After arriving at six, I will confirm the reservation."
      },
      "tokens": [
        {
          "id": "n4-reservation-after-1",
          "line": {
            "kanji": "六時に着いてから",
            "hiragana": "ろくじについてから",
            "romaji": "rokuji ni tsuite kara",
            "english": "after arriving at six"
          }
        },
        {
          "id": "n4-reservation-after-2",
          "line": {
            "kanji": "予約を",
            "hiragana": "よやくを",
            "romaji": "yoyaku o",
            "english": "the reservation"
          }
        },
        {
          "id": "n4-reservation-after-3",
          "line": {
            "kanji": "確認します。",
            "hiragana": "かくにんします。",
            "romaji": "kakunin shimasu.",
            "english": "confirm"
          }
        },
        {
          "id": "n4-reservation-after-x",
          "line": {
            "kanji": "予約に",
            "hiragana": "よやくに",
            "romaji": "yoyaku ni",
            "english": "to the reservation"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-reservation-after-1",
        "n4-reservation-after-2",
        "n4-reservation-after-3"
      ]
    },
    {
      "id": "n4-seat-when-builder",
      "type": "sentence_builder",
      "prompt": "Build: When it is a non-smoking seat, it is near the entrance.",
      "target": {
        "kanji": "禁煙席のときは入口に近いです。",
        "hiragana": "きんえんせきのときはいりぐちにちかいです。",
        "romaji": "kinen seki no toki wa iriguchi ni chikai desu.",
        "english": "When it is a non-smoking seat, it is near the entrance."
      },
      "tokens": [
        {
          "id": "n4-seat-when-1",
          "line": {
            "kanji": "禁煙席のときは",
            "hiragana": "きんえんせきのときは",
            "romaji": "kinen seki no toki wa",
            "english": "when it is a non-smoking seat"
          }
        },
        {
          "id": "n4-seat-when-2",
          "line": {
            "kanji": "入口に",
            "hiragana": "いりぐちに",
            "romaji": "iriguchi ni",
            "english": "near the entrance"
          }
        },
        {
          "id": "n4-seat-when-3",
          "line": {
            "kanji": "近いです。",
            "hiragana": "ちかいです。",
            "romaji": "chikai desu.",
            "english": "is close"
          }
        },
        {
          "id": "n4-seat-when-x",
          "line": {
            "kanji": "入口で",
            "hiragana": "いりぐちで",
            "romaji": "iriguchi de",
            "english": "at the entrance"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-seat-when-1",
        "n4-seat-when-2",
        "n4-seat-when-3"
      ]
    },
    {
      "id": "n4-reservation-o-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for confirming a reservation.",
      "target": {
        "kanji": "予約を確認します。",
        "hiragana": "よやくをかくにんします。",
        "romaji": "yoyaku o kakunin shimasu.",
        "english": "I confirm the reservation."
      },
      "beforeGap": {
        "kanji": "予約",
        "hiragana": "よやく",
        "romaji": "yoyaku",
        "english": "reservation"
      },
      "afterGap": {
        "kanji": "確認します。",
        "hiragana": "かくにんします。",
        "romaji": "kakunin shimasu.",
        "english": "confirm"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "を marks the reservation as the thing being confirmed."
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "に would point toward a destination, not the object of confirming."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で marks a place or means, not the reservation itself."
        }
      ]
    },
    {
      "id": "n4-seat-ni-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for sitting at a table.",
      "target": {
        "kanji": "席に座ります。",
        "hiragana": "せきにすわります。",
        "romaji": "seki ni suwarimasu.",
        "english": "I sit at the seat."
      },
      "beforeGap": {
        "kanji": "席",
        "hiragana": "せき",
        "romaji": "seki",
        "english": "seat"
      },
      "afterGap": {
        "kanji": "座ります。",
        "hiragana": "すわります。",
        "romaji": "suwarimasu.",
        "english": "sit"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "に marks the place where the person settles or sits."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "を would make the seat sound like the direct object being acted on."
        },
        {
          "particle": "から",
          "romaji": "kara",
          "isCorrect": false,
          "explanation": "から marks a starting point, not the sitting location."
        }
      ]
    },
    {
      "id": "n4-reservation-headcount-choice",
      "type": "multiple_choice",
      "prompt": "Choose the natural answer to the clerk asking 何名様ですか。",
      "listeningCue": {
        "kanji": "何名様ですか。",
        "hiragana": "なんめいさまですか。",
        "romaji": "nanmei-sama desu ka.",
        "english": "For how many people?"
      },
      "options": [
        {
          "id": "n4-reservation-headcount-choice-correct",
          "choice": {
            "kanji": "四人です。",
            "hiragana": "よにんです。",
            "romaji": "yonin desu.",
            "english": "Four people."
          },
          "isCorrect": true,
          "feedback": "Correct. 人 counts people naturally here."
        },
        {
          "id": "n4-reservation-headcount-choice-distractor-1",
          "choice": {
            "kanji": "四つです。",
            "hiragana": "よっつです。",
            "romaji": "yottsu desu.",
            "english": "Four items."
          },
          "isCorrect": false,
          "feedback": "This uses a generic item counter, not a people counter."
        },
        {
          "id": "n4-reservation-headcount-choice-distractor-2",
          "choice": {
            "kanji": "四時です。",
            "hiragana": "よじです。",
            "romaji": "yoji desu.",
            "english": "It is four o’clock."
          },
          "isCorrect": false,
          "feedback": "This answers time, not group size."
        }
      ]
    },
    {
      "id": "n4-smoking-seat-choice",
      "type": "multiple_choice",
      "prompt": "Choose the request for a non-smoking seat.",
      "listeningCue": {
        "kanji": "お席は禁煙と喫煙、どちらがよろしいですか。",
        "hiragana": "おせきはきんえんときつえん、どちらがよろしいですか。",
        "romaji": "oseki wa kinen to kitsuen, dochira ga yoroshii desu ka.",
        "english": "Would you prefer non-smoking or smoking seats?"
      },
      "options": [
        {
          "id": "n4-smoking-seat-choice-correct",
          "choice": {
            "kanji": "禁煙席をお願いします。",
            "hiragana": "きんえんせきをおねがいします。",
            "romaji": "kinen seki o onegai shimasu.",
            "english": "A non-smoking seat, please."
          },
          "isCorrect": true,
          "feedback": "Correct. This directly chooses the non-smoking seat."
        },
        {
          "id": "n4-smoking-seat-choice-distractor-1",
          "choice": {
            "kanji": "喫煙席をお願いします。",
            "hiragana": "きつえんせきをおねがいします。",
            "romaji": "kitsuen seki o onegai shimasu.",
            "english": "A smoking seat, please."
          },
          "isCorrect": false,
          "feedback": "This is grammatical but chooses the opposite seat type."
        },
        {
          "id": "n4-smoking-seat-choice-distractor-2",
          "choice": {
            "kanji": "飲み放題をお願いします。",
            "hiragana": "のみほうだいをおねがいします。",
            "romaji": "nomihodai o onegai shimasu.",
            "english": "All-you-can-drink, please."
          },
          "isCorrect": false,
          "feedback": "This answers a different restaurant option."
        }
      ]
    }
  ]
}
