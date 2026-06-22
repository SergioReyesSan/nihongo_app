import type { Lesson } from '@/types/learning'

export const N4_02_Lesson: Lesson = {
  "id": "N4-02",
  "level": "N4",
  "title": "Checking Into a Hotel/Ryokan (ホテルの受付)",
  "scenario": "A hotel check-in conversation about keys, breakfast, luggage, and bath rules.",
  "canDoStatements": [
    "Ask permission with ～てもいいですか.",
    "Understand simple hotel prohibitions."
  ],
  "culturalNotes": [
    "Many hotels can hold luggage before check-in."
  ],
  "grammarDetails": [
    {
      "pattern": "～てもいいですか",
      "meaning": "Asks permission to do something.",
      "example": {
        "kanji": "チェックインの前に荷物を預けてもいいですか。",
        "hiragana": "ちぇっくいんのまえににもつをあずけてもいいですか。",
        "romaji": "chekkuin no mae ni nimotsu o azuketemo ii desu ka.",
        "english": "May I leave my luggage before check-in?"
      }
    },
    {
      "pattern": "～てはいけません",
      "meaning": "States that something must not be done.",
      "example": {
        "kanji": "大浴場で走ってはいけません。",
        "hiragana": "だいよくじょうではしってはいけません。",
        "romaji": "daiyokujo de hashitte wa ikemasen.",
        "english": "You must not run in the public bath."
      }
    }
  ],
  "grammarPoints": [
    "～てもいいですか",
    "～てはいけません"
  ],
  "vocabulary": [
    {
      "kanji": "鍵",
      "hiragana": "かぎ",
      "romaji": "kagi",
      "english": "key"
    },
    {
      "kanji": "朝食",
      "hiragana": "ちょうしょく",
      "romaji": "choshoku",
      "english": "breakfast"
    },
    {
      "kanji": "チェックイン",
      "hiragana": "ちぇっくいん",
      "romaji": "chekkuin",
      "english": "check-in"
    },
    {
      "kanji": "荷物",
      "hiragana": "にもつ",
      "romaji": "nimotsu",
      "english": "luggage"
    },
    {
      "kanji": "預ける",
      "hiragana": "あずける",
      "romaji": "azukeru",
      "english": "leave in someone’s care"
    },
    {
      "kanji": "大浴場",
      "hiragana": "だいよくじょう",
      "romaji": "daiyokujo",
      "english": "large public bath"
    }
  ],
  "practiceLines": [
    {
      "kanji": "チェックインの前に荷物を預けてもいいですか。",
      "hiragana": "ちぇっくいんのまえににもつをあずけてもいいですか。",
      "romaji": "chekkuin no mae ni nimotsu o azuketemo ii desu ka.",
      "english": "May I leave my luggage before check-in?"
    },
    {
      "kanji": "朝食のときは鍵を持ってください。",
      "hiragana": "ちょうしょくのときはかぎをもってください。",
      "romaji": "choshoku no toki wa kagi o motte kudasai.",
      "english": "When it is breakfast time, please bring your key."
    }
  ],
  "activities": [
    {
      "id": "n4-luggage-permission-builder",
      "type": "sentence_builder",
      "prompt": "Build: May I leave my luggage before check-in?",
      "target": {
        "kanji": "チェックインの前に荷物を預けてもいいですか。",
        "hiragana": "ちぇっくいんのまえににもつをあずけてもいいですか。",
        "romaji": "chekkuin no mae ni nimotsu o azuketemo ii desu ka.",
        "english": "May I leave my luggage before check-in?"
      },
      "tokens": [
        {
          "id": "n4-luggage-permission-1",
          "line": {
            "kanji": "チェックインの前に",
            "hiragana": "ちぇっくいんのまえに",
            "romaji": "chekkuin no mae ni",
            "english": "before check-in"
          }
        },
        {
          "id": "n4-luggage-permission-2",
          "line": {
            "kanji": "荷物を",
            "hiragana": "にもつを",
            "romaji": "nimotsu o",
            "english": "luggage"
          }
        },
        {
          "id": "n4-luggage-permission-3",
          "line": {
            "kanji": "預けてもいいですか。",
            "hiragana": "あずけてもいいですか。",
            "romaji": "azuketemo ii desu ka.",
            "english": "may I leave it"
          }
        },
        {
          "id": "n4-luggage-permission-x",
          "line": {
            "kanji": "預けてはいけませんか。",
            "hiragana": "あずけてはいけませんか。",
            "romaji": "azukete wa ikemasen ka.",
            "english": "must I not leave it"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-luggage-permission-1",
        "n4-luggage-permission-2",
        "n4-luggage-permission-3"
      ]
    },
    {
      "id": "n4-luggage-o-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for leaving luggage.",
      "target": {
        "kanji": "荷物を預けます。",
        "hiragana": "にもつをあずけます。",
        "romaji": "nimotsu o azukemasu.",
        "english": "I leave my luggage."
      },
      "beforeGap": {
        "kanji": "荷物",
        "hiragana": "にもつ",
        "romaji": "nimotsu",
        "english": "luggage"
      },
      "afterGap": {
        "kanji": "預けます。",
        "hiragana": "あずけます。",
        "romaji": "azukemasu.",
        "english": "leave with someone"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "を marks luggage as what you leave at the desk."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で would mark a tool or location, not the item being left."
        },
        {
          "particle": "へ",
          "romaji": "e",
          "isCorrect": false,
          "explanation": "へ marks direction and does not fit this transitive verb."
        }
      ]
    },
    {
      "id": "n4-hotel-luggage-choice",
      "type": "multiple_choice",
      "prompt": "Choose the phrase that asks permission to leave luggage.",
      "listeningCue": {
        "kanji": "チェックインは三時からです。",
        "hiragana": "ちぇっくいんはさんじからです。",
        "romaji": "chekkuin wa sanji kara desu.",
        "english": "Check-in starts at three."
      },
      "options": [
        {
          "id": "n4-hotel-luggage-choice-correct",
          "choice": {
            "kanji": "荷物を預けてもいいですか。",
            "hiragana": "にもつをあずけてもいいですか。",
            "romaji": "nimotsu o azuketemo ii desu ka.",
            "english": "May I leave my luggage?"
          },
          "isCorrect": true,
          "feedback": "Correct. ～てもいいですか asks permission politely."
        },
        {
          "id": "n4-hotel-luggage-choice-distractor-1",
          "choice": {
            "kanji": "荷物を預けてはいけません。",
            "hiragana": "にもつをあずけてはいけません。",
            "romaji": "nimotsu o azukete wa ikemasen.",
            "english": "You must not leave luggage."
          },
          "isCorrect": false,
          "feedback": "This states a prohibition instead of asking permission."
        },
        {
          "id": "n4-hotel-luggage-choice-distractor-2",
          "choice": {
            "kanji": "朝食を預けてもいいですか。",
            "hiragana": "ちょうしょくをあずけてもいいですか。",
            "romaji": "choshoku o azuketemo ii desu ka.",
            "english": "May I leave breakfast?"
          },
          "isCorrect": false,
          "feedback": "This keeps the grammar but swaps in the wrong noun."
        }
      ]
    },
    {
      "id": "n4-hotel-luggage-dialogue",
      "type": "dialogue_branch",
      "prompt": "Dialogue: Ask to leave your luggage before check-in.",
      "openingNodeId": "n4-dialogue-node-1",
      "nodes": [
        {
          "id": "n4-dialogue-node-1",
          "speaker": "Receptionist",
          "line": {
            "kanji": "いらっしゃいませ。チェックインですか？",
            "hiragana": "いらっしゃいませ。ちぇっくいんですか？",
            "romaji": "irasshaimase. chekkuin desu ka?",
            "english": "Welcome. Are you checking in?"
          },
          "choices": [
            {
              "id": "n4-dialogue-choice-correct",
              "response": {
                "kanji": "はい。チェックインの前に荷物を預けてもいいですか。",
                "hiragana": "はい。ちぇっくいんのまえににもつをあずけてもいいですか。",
                "romaji": "hai. chekkuin no mae ni nimotsu o azuketemo ii desu ka.",
                "english": "Yes. May I leave my luggage before check-in?"
              },
              "nextNodeId": "n4-dialogue-node-2",
              "feedback": "Perfectly polite!",
              "scoreModifier": {
                "xp": 15,
                "hearts": 0
              }
            },
            {
              "id": "n4-dialogue-choice-wrong",
              "response": {
                "kanji": "荷物を預けてはいけませんか。",
                "hiragana": "にもつをあずけてはいけませんか。",
                "romaji": "nimotsu o azukete wa ikemasen ka.",
                "english": "Must I not leave my luggage?"
              },
              "nextNodeId": "n4-dialogue-node-3",
              "feedback": "That sounds a bit strange in this context.",
              "scoreModifier": {
                "xp": 0,
                "hearts": -1
              }
            }
          ]
        },
        {
          "id": "n4-dialogue-node-2",
          "speaker": "Receptionist",
          "line": {
            "kanji": "はい、かしこまりました。お預かりします。",
            "hiragana": "はい、かしこまりました。おあずかりします。",
            "romaji": "hai, kashikomarimashita. oazukari shimasu.",
            "english": "Yes, certainly. We will hold it for you."
          },
          "choices": []
        },
        {
          "id": "n4-dialogue-node-3",
          "speaker": "Receptionist",
          "line": {
            "kanji": "すみません、よくわかりません。",
            "hiragana": "すみません、よくわかりません。",
            "romaji": "sumimasen, yoku wakarimasen.",
            "english": "I'm sorry, I don't quite understand."
          },
          "choices": []
        }
      ]
    }
  ]
}
