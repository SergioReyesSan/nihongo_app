import type { Lesson } from '@/types/learning'

export const N3_01_Lesson: Lesson = {
  "id": "N3-01",
  "level": "N3",
  "title": "Real Estate Selection & Renting (不動産屋での部屋探し)",
  "scenario": "Comparing apartments by rent, station distance, layout, and sunlight.",
  "canDoStatements": [
    "Use はずです for expected fit.",
    "Discuss apartment conditions with に関する."
  ],
  "culturalNotes": [
    "敷金 and 礼金 are separate move-in costs that matter in rental comparisons."
  ],
  "grammarDetails": [
    {
      "pattern": "～はずです",
      "meaning": "Expected to be true.",
      "example": {
        "kanji": "家賃は予算内のはずです。",
        "hiragana": "やちんはよさんないのはずです。",
        "romaji": "yachin wa yosannai no hazu desu.",
        "english": "The rent should be within budget."
      }
    },
    {
      "pattern": "～に関する",
      "meaning": "Regarding a topic.",
      "example": {
        "kanji": "家賃に関する資料です。",
        "hiragana": "やちんにかんするしりょうです。",
        "romaji": "yachin ni kansuru shiryo desu.",
        "english": "These are documents regarding rent."
      }
    }
  ],
  "grammarPoints": [
    "～はずです",
    "～に関する"
  ],
  "vocabulary": [
    {
      "kanji": "家賃",
      "hiragana": "やちん",
      "romaji": "yachin",
      "english": "rent"
    },
    {
      "kanji": "敷金",
      "hiragana": "しききん",
      "romaji": "shikikin",
      "english": "deposit"
    },
    {
      "kanji": "礼金",
      "hiragana": "れいきん",
      "romaji": "reikin",
      "english": "key money"
    },
    {
      "kanji": "間取り",
      "hiragana": "まどり",
      "romaji": "madori",
      "english": "floor plan"
    },
    {
      "kanji": "徒歩",
      "hiragana": "とほ",
      "romaji": "toho",
      "english": "on foot"
    },
    {
      "kanji": "日当たり",
      "hiragana": "ひあたり",
      "romaji": "hiatari",
      "english": "sunlight"
    }
  ],
  "practiceLines": [
    {
      "kanji": "この部屋は駅から徒歩五分です。",
      "hiragana": "このへやはえきからとほごふんです。",
      "romaji": "kono heya wa eki kara toho gofun desu.",
      "english": "This apartment is five minutes on foot from the station."
    }
  ],
  "activities": [
    {
      "id": "n3-rent-budget-builder",
      "type": "sentence_builder",
      "prompt": "Build: The rent should be within the budget.",
      "target": {
        "kanji": "家賃は予算内のはずです。",
        "hiragana": "やちんはよさんないのはずです。",
        "romaji": "yachin wa yosannai no hazu desu.",
        "english": "The rent should be within the budget."
      },
      "tokens": [
        {
          "id": "n3-rent-budget-1",
          "line": {
            "kanji": "家賃は",
            "hiragana": "やちんは",
            "romaji": "yachin wa",
            "english": "rent"
          }
        },
        {
          "id": "n3-rent-budget-2",
          "line": {
            "kanji": "予算内の",
            "hiragana": "よさんないの",
            "romaji": "yosannai no",
            "english": "within budget"
          }
        },
        {
          "id": "n3-rent-budget-3",
          "line": {
            "kanji": "はずです。",
            "hiragana": "はずです。",
            "romaji": "hazu desu.",
            "english": "should be"
          }
        },
        {
          "id": "n3-rent-budget-x",
          "line": {
            "kanji": "予算外の",
            "hiragana": "よさんがいの",
            "romaji": "yosangai no",
            "english": "over budget"
          }
        }
      ],
      "solutionTokenIds": [
        "n3-rent-budget-1",
        "n3-rent-budget-2",
        "n3-rent-budget-3"
      ]
    },
    {
      "id": "n3-walk-station-builder",
      "type": "sentence_builder",
      "prompt": "Build: This apartment is five minutes on foot from the station.",
      "target": {
        "kanji": "この部屋は駅から徒歩五分です。",
        "hiragana": "このへやはえきからとほごふんです。",
        "romaji": "kono heya wa eki kara toho gofun desu.",
        "english": "This apartment is five minutes on foot from the station."
      },
      "tokens": [
        {
          "id": "n3-walk-station-1",
          "line": {
            "kanji": "この部屋は",
            "hiragana": "このへやは",
            "romaji": "kono heya wa",
            "english": "this apartment"
          }
        },
        {
          "id": "n3-walk-station-2",
          "line": {
            "kanji": "駅から",
            "hiragana": "えきから",
            "romaji": "eki kara",
            "english": "from the station"
          }
        },
        {
          "id": "n3-walk-station-3",
          "line": {
            "kanji": "徒歩五分です。",
            "hiragana": "とほごふんです。",
            "romaji": "toho gofun desu.",
            "english": "is five minutes on foot"
          }
        },
        {
          "id": "n3-walk-station-x",
          "line": {
            "kanji": "駅まで",
            "hiragana": "えきまで",
            "romaji": "eki made",
            "english": "until the station"
          }
        }
      ],
      "solutionTokenIds": [
        "n3-walk-station-1",
        "n3-walk-station-2",
        "n3-walk-station-3"
      ]
    },
    {
      "id": "n3-rent-ni-kansuru-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle in に関する.",
      "target": {
        "kanji": "家賃に関する資料です。",
        "hiragana": "やちんにかんするしりょうです。",
        "romaji": "yachin ni kansuru shiryo desu.",
        "english": "These are documents regarding rent."
      },
      "beforeGap": {
        "kanji": "家賃",
        "hiragana": "やちん",
        "romaji": "yachin",
        "english": "rent"
      },
      "afterGap": {
        "kanji": "関する資料です。",
        "hiragana": "かんするしりょうです。",
        "romaji": "kansuru shiryo desu.",
        "english": "documents regarding"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "に関する is the fixed pattern for “regarding.”"
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "を関する is not the standard pattern."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で does not form に関する."
        }
      ]
    },
    {
      "id": "n3-apartment-ga-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for a feature existing.",
      "target": {
        "kanji": "日当たりがいいです。",
        "hiragana": "ひあたりがいいです。",
        "romaji": "hiatari ga ii desu.",
        "english": "The sunlight is good."
      },
      "beforeGap": {
        "kanji": "日当たり",
        "hiragana": "ひあたり",
        "romaji": "hiatari",
        "english": "sunlight"
      },
      "afterGap": {
        "kanji": "いいです。",
        "hiragana": "いいです。",
        "romaji": "ii desu.",
        "english": "is good"
      },
      "choices": [
        {
          "particle": "が",
          "romaji": "ga",
          "isCorrect": true,
          "explanation": "が marks the feature being evaluated."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "いいです does not take the feature with を."
        },
        {
          "particle": "へ",
          "romaji": "e",
          "isCorrect": false,
          "explanation": "へ marks direction, not a property."
        }
      ]
    },
    {
      "id": "n3-apartment-budget-dialogue",
      "type": "dialogue_branch",
      "prompt": "Respond to an agent about budget limits.",
      "openingNodeId": "n3-apartment-budget-dialogue-opening",
      "nodes": [
        {
          "id": "n3-apartment-budget-dialogue-opening",
          "speaker": "Agent",
          "line": {
            "kanji": "この部屋は家賃八万円です。予算に合いますか。",
            "hiragana": "このへやはやちんはちまんえんです。よさんにあいますか。",
            "romaji": "kono heya wa yachin hachiman-en desu. yosan ni aimasu ka.",
            "english": "This apartment is 80,000 yen in rent. Does it fit your budget?"
          },
          "choices": [
            {
              "id": "n3-apartment-budget-dialogue-response-1",
              "response": {
                "kanji": "はい、予算内のはずです。",
                "hiragana": "はい、よさんないのはずです。",
                "romaji": "hai, yosannai no hazu desu.",
                "english": "Yes, it should be within my budget."
              },
              "feedback": "Good N3 use of はずです for expectation.",
              "nextNodeId": "n3-apartment-budget-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-apartment-budget-dialogue-response-2",
              "response": {
                "kanji": "家賃を歩きます。",
                "hiragana": "やちんをあるきます。",
                "romaji": "yachin o arukimasu.",
                "english": "I walk the rent."
              },
              "feedback": "This confuses vocabulary and verb choice.",
              "nextNodeId": "n3-apartment-budget-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-apartment-budget-dialogue-closing",
          "speaker": "Agent",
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
      "id": "n3-sunlight-dialogue",
      "type": "dialogue_branch",
      "prompt": "Ask about apartment sunlight.",
      "openingNodeId": "n3-sunlight-dialogue-opening",
      "nodes": [
        {
          "id": "n3-sunlight-dialogue-opening",
          "speaker": "Agent",
          "line": {
            "kanji": "日当たりを気にしますか。",
            "hiragana": "ひあたりをきにしますか。",
            "romaji": "hiatari o ki ni shimasu ka.",
            "english": "Do you care about sunlight?"
          },
          "choices": [
            {
              "id": "n3-sunlight-dialogue-response-1",
              "response": {
                "kanji": "はい、日当たりがいい部屋を探しています。",
                "hiragana": "はい、ひあたりがいいへやをさがしています。",
                "romaji": "hai, hiatari ga ii heya o sagashite imasu.",
                "english": "Yes, I am looking for a room with good sunlight."
              },
              "feedback": "Natural and specific.",
              "nextNodeId": "n3-sunlight-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-sunlight-dialogue-response-2",
              "response": {
                "kanji": "はい、日当たりを故障しています。",
                "hiragana": "はい、ひあたりをこしょうしています。",
                "romaji": "hai, hiatari o kosho shite imasu.",
                "english": "Yes, I am breaking the sunlight."
              },
              "feedback": "故障する applies to equipment, not sunlight.",
              "nextNodeId": "n3-sunlight-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-sunlight-dialogue-closing",
          "speaker": "Agent",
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
