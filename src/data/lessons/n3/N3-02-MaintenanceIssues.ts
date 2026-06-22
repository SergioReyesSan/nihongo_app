import type { Lesson } from '@/types/learning'

export const N3_02_Lesson: Lesson = {
  "id": "N3-02",
  "level": "N3",
  "title": "Filing Maintenance Complaints to Landlords (管理会社への連絡)",
  "scenario": "Reporting leaks, broken air conditioning, repair timing, and technician visits.",
  "canDoStatements": [
    "Explain repair conditions with によって.",
    "Describe regular intervals with おきに."
  ],
  "culturalNotes": [
    "Scheduling a 立ち会い is common when a repair worker enters the apartment."
  ],
  "grammarDetails": [
    {
      "pattern": "～によって",
      "meaning": "Depending on or by means of.",
      "example": {
        "kanji": "水漏れによって業者が来ます。",
        "hiragana": "みずもれによってぎょうしゃがきます。",
        "romaji": "mizumore ni yotte gyosha ga kimasu.",
        "english": "Depending on the leak, a technician will come."
      }
    },
    {
      "pattern": "～おきに",
      "meaning": "At regular intervals.",
      "example": {
        "kanji": "エアコンは二時間おきに止まります。",
        "hiragana": "えあこんはにじかんおきにとまります。",
        "romaji": "eakon wa nijikan oki ni tomarimasu.",
        "english": "The air conditioner stops every two hours."
      }
    }
  ],
  "grammarPoints": [
    "～によって",
    "～おきに"
  ],
  "vocabulary": [
    {
      "kanji": "水漏れ",
      "hiragana": "みずもれ",
      "romaji": "mizumore",
      "english": "water leak"
    },
    {
      "kanji": "エアコン",
      "hiragana": "えあこん",
      "romaji": "eakon",
      "english": "air conditioner"
    },
    {
      "kanji": "故障",
      "hiragana": "こしょう",
      "romaji": "kosho",
      "english": "breakdown"
    },
    {
      "kanji": "水道修理",
      "hiragana": "すいどうしゅうり",
      "romaji": "suido shuri",
      "english": "plumbing repair"
    },
    {
      "kanji": "立ち会い",
      "hiragana": "たちあい",
      "romaji": "tachiai",
      "english": "being present"
    },
    {
      "kanji": "業者",
      "hiragana": "ぎょうしゃ",
      "romaji": "gyosha",
      "english": "contractor"
    }
  ],
  "practiceLines": [
    {
      "kanji": "明日の午後なら可能です。",
      "hiragana": "あしたのごごならかのうです。",
      "romaji": "ashita no gogo nara kano desu.",
      "english": "Tomorrow afternoon would be possible."
    }
  ],
  "activities": [
    {
      "id": "n3-maintenance-builder",
      "type": "sentence_builder",
      "prompt": "Build: Depending on the leak, a technician will come.",
      "target": {
        "kanji": "水漏れによって業者が来ます。",
        "hiragana": "みずもれによってぎょうしゃがきます。",
        "romaji": "mizumore ni yotte gyosha ga kimasu.",
        "english": "Depending on the leak, a technician will come."
      },
      "tokens": [
        {
          "id": "n3-maintenance-1",
          "line": {
            "kanji": "水漏れによって",
            "hiragana": "みずもれによって",
            "romaji": "mizumore ni yotte",
            "english": "depending on the leak"
          }
        },
        {
          "id": "n3-maintenance-2",
          "line": {
            "kanji": "業者が",
            "hiragana": "ぎょうしゃが",
            "romaji": "gyosha ga",
            "english": "the technician"
          }
        },
        {
          "id": "n3-maintenance-3",
          "line": {
            "kanji": "来ます。",
            "hiragana": "きます。",
            "romaji": "kimasu.",
            "english": "will come"
          }
        },
        {
          "id": "n3-maintenance-x",
          "line": {
            "kanji": "業者を",
            "hiragana": "ぎょうしゃを",
            "romaji": "gyosha o",
            "english": "technician as object"
          }
        }
      ],
      "solutionTokenIds": [
        "n3-maintenance-1",
        "n3-maintenance-2",
        "n3-maintenance-3"
      ]
    },
    {
      "id": "n3-ac-interval-builder",
      "type": "sentence_builder",
      "prompt": "Build: The air conditioner stops every two hours.",
      "target": {
        "kanji": "エアコンは二時間おきに止まります。",
        "hiragana": "えあこんはにじかんおきにとまります。",
        "romaji": "eakon wa nijikan oki ni tomarimasu.",
        "english": "The air conditioner stops every two hours."
      },
      "tokens": [
        {
          "id": "n3-ac-interval-1",
          "line": {
            "kanji": "エアコンは",
            "hiragana": "えあこんは",
            "romaji": "eakon wa",
            "english": "the air conditioner"
          }
        },
        {
          "id": "n3-ac-interval-2",
          "line": {
            "kanji": "二時間おきに",
            "hiragana": "にじかんおきに",
            "romaji": "nijikan oki ni",
            "english": "every two hours"
          }
        },
        {
          "id": "n3-ac-interval-3",
          "line": {
            "kanji": "止まります。",
            "hiragana": "とまります。",
            "romaji": "tomarimasu.",
            "english": "stops"
          }
        },
        {
          "id": "n3-ac-interval-x",
          "line": {
            "kanji": "二時間だけ",
            "hiragana": "にじかんだけ",
            "romaji": "nijikan dake",
            "english": "only two hours"
          }
        }
      ],
      "solutionTokenIds": [
        "n3-ac-interval-1",
        "n3-ac-interval-2",
        "n3-ac-interval-3"
      ]
    },
    {
      "id": "n3-leak-depending-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for によって.",
      "target": {
        "kanji": "原因によって修理時間が変わります。",
        "hiragana": "げんいんによってしゅうりじかんがかわります。",
        "romaji": "genin ni yotte shuri jikan ga kawarimasu.",
        "english": "The repair time changes depending on the cause."
      },
      "beforeGap": {
        "kanji": "原因",
        "hiragana": "げんいん",
        "romaji": "genin",
        "english": "cause"
      },
      "afterGap": {
        "kanji": "よって修理時間が変わります。",
        "hiragana": "よってしゅうりじかんがかわります。",
        "romaji": "yotte shuri jikan ga kawarimasu.",
        "english": "depending on it, repair time changes"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "によって is the pattern for “depending on.”"
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "をよって does not form the pattern."
        },
        {
          "particle": "が",
          "romaji": "ga",
          "isCorrect": false,
          "explanation": "が marks a subject and does not combine with よって here."
        }
      ]
    },
    {
      "id": "n3-technician-ga-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for the technician arriving.",
      "target": {
        "kanji": "業者が来ます。",
        "hiragana": "ぎょうしゃがきます。",
        "romaji": "gyosha ga kimasu.",
        "english": "A technician will come."
      },
      "beforeGap": {
        "kanji": "業者",
        "hiragana": "ぎょうしゃ",
        "romaji": "gyosha",
        "english": "technician"
      },
      "afterGap": {
        "kanji": "来ます。",
        "hiragana": "きます。",
        "romaji": "kimasu.",
        "english": "comes"
      },
      "choices": [
        {
          "particle": "が",
          "romaji": "ga",
          "isCorrect": true,
          "explanation": "が marks who will come."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "来ます is not taking 業者 as a direct object."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で would mark a place or means."
        }
      ]
    },
    {
      "id": "n3-leak-schedule-dialogue",
      "type": "dialogue_branch",
      "prompt": "Schedule a repair visit without sounding aggressive.",
      "openingNodeId": "n3-leak-schedule-dialogue-opening",
      "nodes": [
        {
          "id": "n3-leak-schedule-dialogue-opening",
          "speaker": "Manager",
          "line": {
            "kanji": "水道修理の立ち会いはいつ可能ですか。",
            "hiragana": "すいどうしゅうりのたちあいはいつかのうですか。",
            "romaji": "suido shuri no tachiai wa itsu kano desu ka.",
            "english": "When can you be present for the plumbing repair?"
          },
          "choices": [
            {
              "id": "n3-leak-schedule-dialogue-response-1",
              "response": {
                "kanji": "明日の午後なら可能です。",
                "hiragana": "あしたのごごならかのうです。",
                "romaji": "ashita no gogo nara kano desu.",
                "english": "Tomorrow afternoon would be possible."
              },
              "feedback": "Polite and clear scheduling language.",
              "nextNodeId": "n3-leak-schedule-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-leak-schedule-dialogue-response-2",
              "response": {
                "kanji": "今すぐ来ないと困らせます。",
                "hiragana": "いますぐこないとこまらせます。",
                "romaji": "ima sugu konai to komarasemasu.",
                "english": "If you do not come now, I will trouble you."
              },
              "feedback": "This sounds aggressive and unnatural.",
              "nextNodeId": "n3-leak-schedule-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-leak-schedule-dialogue-closing",
          "speaker": "Manager",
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
      "id": "n3-ac-complaint-dialogue",
      "type": "dialogue_branch",
      "prompt": "Explain an air conditioner issue.",
      "openingNodeId": "n3-ac-complaint-dialogue-opening",
      "nodes": [
        {
          "id": "n3-ac-complaint-dialogue-opening",
          "speaker": "Manager",
          "line": {
            "kanji": "エアコンはどのように故障していますか。",
            "hiragana": "えあこんはどのようにこしょうしていますか。",
            "romaji": "eakon wa dono yo ni kosho shite imasu ka.",
            "english": "How is the air conditioner malfunctioning?"
          },
          "choices": [
            {
              "id": "n3-ac-complaint-dialogue-response-1",
              "response": {
                "kanji": "二時間おきに止まります。",
                "hiragana": "にじかんおきにとまります。",
                "romaji": "nijikan oki ni tomarimasu.",
                "english": "It stops every two hours."
              },
              "feedback": "Good use of おきに for intervals.",
              "nextNodeId": "n3-ac-complaint-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 12
              }
            },
            {
              "id": "n3-ac-complaint-dialogue-response-2",
              "response": {
                "kanji": "二時間たびに止まります。",
                "hiragana": "にじかんたびにとまります。",
                "romaji": "nijikan tabi ni tomarimasu.",
                "english": "It stops each two hours."
              },
              "feedback": "たびに needs an event or verb phrase, not this time interval.",
              "nextNodeId": "n3-ac-complaint-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n3-ac-complaint-dialogue-closing",
          "speaker": "Manager",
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
