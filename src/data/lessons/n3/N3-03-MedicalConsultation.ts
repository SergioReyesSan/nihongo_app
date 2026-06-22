import type { Lesson } from '@/types/learning'

export const N3_03_Lesson: Lesson = {
  "id": "N3-03",
  "level": "N3",
  "title": "Clinical Assessment & Medical Consultations (病院での診察)",
  "scenario": "Explaining symptoms, forms, prescriptions, side effects, and insurance cards.",
  "canDoStatements": [
    "Describe recurring symptoms with たびに.",
    "Ask about risk with おそれがある."
  ],
  "culturalNotes": [
    "Reception staff usually ask for 保険証 before the consultation."
  ],
  "grammarDetails": [
    {
      "pattern": "～たびにおこる",
      "meaning": "Happens every time something occurs.",
      "example": {
        "kanji": "食べるたびに腹痛がおこります。",
        "hiragana": "たべるたびにふくつうがおこります。",
        "romaji": "taberu tabi ni fukutsu ga okorimasu.",
        "english": "Stomach pain happens every time I eat."
      }
    },
    {
      "pattern": "～おそれがある",
      "meaning": "There is a risk or fear that something may happen.",
      "example": {
        "kanji": "薬には副作用のおそれがあります。",
        "hiragana": "くすりにはふくさようのおそれがあります。",
        "romaji": "kusuri ni wa fukusayo no osore ga arimasu.",
        "english": "There is a risk of side effects with the medicine."
      }
    }
  ],
  "grammarPoints": [
    "～たびにおこる",
    "～おそれがある"
  ],
  "vocabulary": [
    {
      "kanji": "症状",
      "hiragana": "しょうじょう",
      "romaji": "shojo",
      "english": "symptom"
    },
    {
      "kanji": "熱",
      "hiragana": "ねつ",
      "romaji": "netsu",
      "english": "fever"
    },
    {
      "kanji": "腹痛",
      "hiragana": "ふくつう",
      "romaji": "fukutsu",
      "english": "stomach pain"
    },
    {
      "kanji": "処方箋",
      "hiragana": "しょほうせん",
      "romaji": "shohosen",
      "english": "prescription"
    },
    {
      "kanji": "副作用",
      "hiragana": "ふくさよう",
      "romaji": "fukusayo",
      "english": "side effect"
    },
    {
      "kanji": "保険証",
      "hiragana": "ほけんしょう",
      "romaji": "hokensho",
      "english": "insurance card"
    }
  ],
  "practiceLines": [
    {
      "kanji": "保険証を見せます。",
      "hiragana": "ほけんしょうをみせます。",
      "romaji": "hokensho o misemasu.",
      "english": "I show my insurance card."
    }
  ],
  "activities": [
    {
      "id": "n3-symptom-builder",
      "type": "sentence_builder",
      "prompt": "Build: The pain happens every time I eat.",
      "target": {
        "kanji": "食べるたびに腹痛がおこります。",
        "hiragana": "たべるたびにふくつうがおこります。",
        "romaji": "taberu tabi ni fukutsu ga okorimasu.",
        "english": "The stomach pain happens every time I eat."
      },
      "tokens": [
        {
          "id": "n3-symptom-1",
          "line": {
            "kanji": "食べるたびに",
            "hiragana": "たべるたびに",
            "romaji": "taberu tabi ni",
            "english": "every time I eat"
          }
        },
        {
          "id": "n3-symptom-2",
          "line": {
            "kanji": "腹痛が",
            "hiragana": "ふくつうが",
            "romaji": "fukutsu ga",
            "english": "stomach pain"
          }
        },
        {
          "id": "n3-symptom-3",
          "line": {
            "kanji": "おこります。",
            "hiragana": "おこります。",
            "romaji": "okorimasu.",
            "english": "happens"
          }
        },
        {
          "id": "n3-symptom-x",
          "line": {
            "kanji": "腹痛を",
            "hiragana": "ふくつうを",
            "romaji": "fukutsu o",
            "english": "stomach pain as object"
          }
        }
      ],
      "solutionTokenIds": [
        "n3-symptom-1",
        "n3-symptom-2",
        "n3-symptom-3"
      ]
    },
    {
      "id": "n3-prescription-builder",
      "type": "sentence_builder",
      "prompt": "Build: There is a risk of side effects.",
      "target": {
        "kanji": "薬には副作用のおそれがあります。",
        "hiragana": "くすりにはふくさようのおそれがあります。",
        "romaji": "kusuri ni wa fukusayo no osore ga arimasu.",
        "english": "There is a risk of side effects with the medicine."
      },
      "tokens": [
        {
          "id": "n3-prescription-1",
          "line": {
            "kanji": "薬には",
            "hiragana": "くすりには",
            "romaji": "kusuri ni wa",
            "english": "with medicine"
          }
        },
        {
          "id": "n3-prescription-2",
          "line": {
            "kanji": "副作用のおそれが",
            "hiragana": "ふくさようのおそれが",
            "romaji": "fukusayo no osore ga",
            "english": "risk of side effects"
          }
        },
        {
          "id": "n3-prescription-3",
          "line": {
            "kanji": "あります。",
            "hiragana": "あります。",
            "romaji": "arimasu.",
            "english": "exists"
          }
        },
        {
          "id": "n3-prescription-x",
          "line": {
            "kanji": "副作用を",
            "hiragana": "ふくさようを",
            "romaji": "fukusayo o",
            "english": "side effects as object"
          }
        }
      ],
      "solutionTokenIds": [
        "n3-prescription-1",
        "n3-prescription-2",
        "n3-prescription-3"
      ]
    },
    {
      "id": "n3-symptom-tabini-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle in たびに.",
      "target": {
        "kanji": "動くたびに痛みます。",
        "hiragana": "うごくたびにいたみます。",
        "romaji": "ugoku tabi ni itamimasu.",
        "english": "It hurts every time I move."
      },
      "beforeGap": {
        "kanji": "動くたび",
        "hiragana": "うごくたび",
        "romaji": "ugoku tabi",
        "english": "every time I move"
      },
      "afterGap": {
        "kanji": "痛みます。",
        "hiragana": "いたみます。",
        "romaji": "itamimasu.",
        "english": "hurts"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "たびに is the pattern for “every time.”"
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "たびを does not express recurring timing."
        },
        {
          "particle": "から",
          "romaji": "kara",
          "isCorrect": false,
          "explanation": "から marks a starting point, not each occurrence."
        }
      ]
    },
    {
      "id": "n3-insurance-o-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for showing an insurance card.",
      "target": {
        "kanji": "保険証を見せます。",
        "hiragana": "ほけんしょうをみせます。",
        "romaji": "hokensho o misemasu.",
        "english": "I show my insurance card."
      },
      "beforeGap": {
        "kanji": "保険証",
        "hiragana": "ほけんしょう",
        "romaji": "hokensho",
        "english": "insurance card"
      },
      "afterGap": {
        "kanji": "見せます。",
        "hiragana": "みせます。",
        "romaji": "misemasu.",
        "english": "show"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "を marks the thing being shown."
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "に can mark the recipient, but not the card itself."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で marks a means or place."
        }
      ]
    },
    {
      "id": "n3-clinic-symptom-dialogue",
      "type": "dialogue_branch",
      "prompt": "Describe symptoms at a clinic.",
      "openingNodeId": "n3-clinic-symptom-dialogue-opening",
      "nodes": [
        {
          "id": "n3-clinic-symptom-dialogue-opening",
          "speaker": "Doctor",
          "line": {
            "kanji": "どんな症状がありますか。",
            "hiragana": "どんなしょうじょうがありますか。",
            "romaji": "donna shojo ga arimasu ka.",
            "english": "What symptoms do you have?"
          },
          "choices": [
            {
              "id": "n3-clinic-symptom-dialogue-response-1",
              "response": {
                "kanji": "食べるたびに腹痛があります。",
                "hiragana": "たべるたびにふくつうがあります。",
                "romaji": "taberu tabi ni fukutsu ga arimasu.",
                "english": "I have stomach pain every time I eat."
              },
              "feedback": "Specific and medically useful.",
              "nextNodeId": "n3-clinic-symptom-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-clinic-symptom-dialogue-response-2",
              "response": {
                "kanji": "腹痛を食べます。",
                "hiragana": "ふくつうをたべます。",
                "romaji": "fukutsu o tabemasu.",
                "english": "I eat stomach pain."
              },
              "feedback": "This confuses the symptom with an object of eating.",
              "nextNodeId": "n3-clinic-symptom-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-clinic-symptom-dialogue-closing",
          "speaker": "Doctor",
          "line": {
            "kanji": "確認しました。ありがとうございます。",
            "hiragana": "かくにんしました。ありがとうございます。",
            "romaji": "kakunin shimashita. arigato gozaimasu.",
            "english": "I confirmed it. Thank you very much."
          },
          "choices": []
        }
      ]
    },
    {
      "id": "n3-prescription-dialogue",
      "type": "dialogue_branch",
      "prompt": "Ask about medicine side effects.",
      "openingNodeId": "n3-prescription-dialogue-opening",
      "nodes": [
        {
          "id": "n3-prescription-dialogue-opening",
          "speaker": "Pharmacist",
          "line": {
            "kanji": "この薬について質問はありますか。",
            "hiragana": "このくすりについてしつもんはありますか。",
            "romaji": "kono kusuri ni tsuite shitsumon wa arimasu ka.",
            "english": "Do you have questions about this medicine?"
          },
          "choices": [
            {
              "id": "n3-prescription-dialogue-response-1",
              "response": {
                "kanji": "副作用のおそれはありますか。",
                "hiragana": "ふくさようのおそれはありますか。",
                "romaji": "fukusayo no osore wa arimasu ka.",
                "english": "Is there a risk of side effects?"
              },
              "feedback": "Good use of おそれ for risk.",
              "nextNodeId": "n3-prescription-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-prescription-dialogue-response-2",
              "response": {
                "kanji": "処方箋を痛みますか。",
                "hiragana": "しょほうせんをいたみますか。",
                "romaji": "shohosen o itamimasu ka.",
                "english": "Does the prescription hurt?"
              },
              "feedback": "The grammar and subject choice are wrong.",
              "nextNodeId": "n3-prescription-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-prescription-dialogue-closing",
          "speaker": "Pharmacist",
          "line": {
            "kanji": "確認しました。ありがとうございます。",
            "hiragana": "かくにんしました。ありがとうございます。",
            "romaji": "kakunin shimashita. arigato gozaimasu.",
            "english": "I confirmed it. Thank you very much."
          },
          "choices": []
        }
      ]
    },
    {
      "id": "n3-insurance-dialogue",
      "type": "dialogue_branch",
      "prompt": "Respond when asked for an insurance card.",
      "openingNodeId": "n3-insurance-dialogue-opening",
      "nodes": [
        {
          "id": "n3-insurance-dialogue-opening",
          "speaker": "Receptionist",
          "line": {
            "kanji": "保険証をお持ちですか。",
            "hiragana": "ほけんしょうをおもちですか。",
            "romaji": "hokensho o omochi desu ka.",
            "english": "Do you have your insurance card?"
          },
          "choices": [
            {
              "id": "n3-insurance-dialogue-response-1",
              "response": {
                "kanji": "はい、こちらです。",
                "hiragana": "はい、こちらです。",
                "romaji": "hai, kochira desu.",
                "english": "Yes, here it is."
              },
              "feedback": "Short, polite, and natural.",
              "nextNodeId": "n3-insurance-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-insurance-dialogue-response-2",
              "response": {
                "kanji": "いいえ、熱を見せます。",
                "hiragana": "いいえ、ねつをみせます。",
                "romaji": "iie, netsu o misemasu.",
                "english": "No, I will show a fever."
              },
              "feedback": "This swaps in the wrong medical word.",
              "nextNodeId": "n3-insurance-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-insurance-dialogue-closing",
          "speaker": "Receptionist",
          "line": {
            "kanji": "確認しました。ありがとうございます。",
            "hiragana": "かくにんしました。ありがとうございます。",
            "romaji": "kakunin shimashita. arigato gozaimasu.",
            "english": "I confirmed it. Thank you very much."
          },
          "choices": []
        }
      ]
    },
    {
      "id": "n3-intake-dialogue",
      "type": "dialogue_branch",
      "prompt": "Clarify an intake questionnaire answer.",
      "openingNodeId": "n3-intake-dialogue-opening",
      "nodes": [
        {
          "id": "n3-intake-dialogue-opening",
          "speaker": "Nurse",
          "line": {
            "kanji": "副作用が出たことはありますか。",
            "hiragana": "ふくさようがでたことはありますか。",
            "romaji": "fukusayo ga deta koto wa arimasu ka.",
            "english": "Have you ever had side effects?"
          },
          "choices": [
            {
              "id": "n3-intake-dialogue-response-1",
              "response": {
                "kanji": "いいえ、ありません。",
                "hiragana": "いいえ、ありません。",
                "romaji": "iie, arimasen.",
                "english": "No, I have not."
              },
              "feedback": "Clear answer to medical history.",
              "nextNodeId": "n3-intake-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-intake-dialogue-response-2",
              "response": {
                "kanji": "いいえ、処方箋です。",
                "hiragana": "いいえ、しょほうせんです。",
                "romaji": "iie, shohosen desu.",
                "english": "No, it is a prescription."
              },
              "feedback": "This does not answer the experience question.",
              "nextNodeId": "n3-intake-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-intake-dialogue-closing",
          "speaker": "Nurse",
          "line": {
            "kanji": "確認しました。ありがとうございます。",
            "hiragana": "かくにんしました。ありがとうございます。",
            "romaji": "kakunin shimashita. arigato gozaimasu.",
            "english": "I confirmed it. Thank you very much."
          },
          "choices": []
        }
      ]
    }
  ]
}
