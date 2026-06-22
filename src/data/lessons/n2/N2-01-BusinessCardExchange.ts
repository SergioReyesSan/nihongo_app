import type { Lesson } from '@/types/learning'

export const N2_01_Lesson: Lesson = {
  "id": "N2-01",
  "level": "N2",
  "title": "Corporate Introductions & Exchanging Business Cards (名刺交換)",
  "scenario": "Business-card exchange and first client greeting with honorific and humble transitions.",
  "canDoStatements": [
    "Use humble forms for your own receiving and guiding.",
    "Detect incorrect humble-honorific combinations."
  ],
  "culturalNotes": [
    "Business cards are treated as a representation of the person and company."
  ],
  "grammarDetails": [
    {
      "pattern": "Keigo Core",
      "meaning": "Switches between humble self-actions and honorific client actions.",
      "example": {
        "kanji": "名刺を頂戴いたします。",
        "hiragana": "めいしをちょうだいいたします。",
        "romaji": "meishi o chodai itashimasu.",
        "english": "I humbly receive your business card."
      }
    },
    {
      "pattern": "～ております",
      "meaning": "Humble ongoing state or action.",
      "example": {
        "kanji": "営業を担当しております。",
        "hiragana": "えいぎょうをたんとうしております。",
        "romaji": "eigyo o tanto shite orimasu.",
        "english": "I am in charge of sales."
      }
    }
  ],
  "grammarPoints": [
    "Keigo Core",
    "～ております",
    "～ていらっしゃる"
  ],
  "vocabulary": [
    {
      "kanji": "頂戴いたします",
      "hiragana": "ちょうだいいたします",
      "romaji": "chodai itashimasu",
      "english": "humbly receive"
    },
    {
      "kanji": "弊社",
      "hiragana": "へいしゃ",
      "romaji": "heisha",
      "english": "our company"
    },
    {
      "kanji": "貴社",
      "hiragana": "きしゃ",
      "romaji": "kisha",
      "english": "your company"
    },
    {
      "kanji": "担当",
      "hiragana": "たんとう",
      "romaji": "tanto",
      "english": "person in charge"
    },
    {
      "kanji": "拝見する",
      "hiragana": "はいけんする",
      "romaji": "haiken suru",
      "english": "humbly look"
    },
    {
      "kanji": "お世話",
      "hiragana": "おせわ",
      "romaji": "osewa",
      "english": "support; care"
    }
  ],
  "practiceLines": [
    {
      "kanji": "田中様がいらっしゃいました。",
      "hiragana": "たなかさまがいらっしゃいました。",
      "romaji": "Tanaka-sama ga irasshaimashita.",
      "english": "Mr. Tanaka has arrived."
    }
  ],
  "activities": [
    {
      "id": "n2-card-exchange-dialogue",
      "type": "dialogue_branch",
      "prompt": "Choose a humble phrase during business-card exchange.",
      "openingNodeId": "n2-card-exchange-dialogue-opening",
      "nodes": [
        {
          "id": "n2-card-exchange-dialogue-opening",
          "speaker": "Client",
          "line": {
            "kanji": "こちらが私の名刺です。",
            "hiragana": "こちらがわたしのめいしです。",
            "romaji": "kochira ga watashi no meishi desu.",
            "english": "Here is my business card."
          },
          "choices": [
            {
              "id": "n2-card-exchange-dialogue-response-1",
              "response": {
                "kanji": "頂戴いたします。",
                "hiragana": "ちょうだいいたします。",
                "romaji": "chodai itashimasu.",
                "english": "I humbly receive it."
              },
              "feedback": "Correct humble phrasing for receiving a card.",
              "nextNodeId": "n2-card-exchange-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-card-exchange-dialogue-response-2",
              "response": {
                "kanji": "拝見されます。",
                "hiragana": "はいけんされます。",
                "romaji": "haiken saremasu.",
                "english": "It is humbly looked by honorific passive."
              },
              "feedback": "This improperly combines humble 拝見 with honorific/passive されます.",
              "nextNodeId": "n2-card-exchange-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-card-exchange-dialogue-closing",
          "speaker": "Client",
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
      "id": "n2-client-arrival-dialogue",
      "type": "dialogue_branch",
      "prompt": "Respond to a client arrival with honorific language.",
      "openingNodeId": "n2-client-arrival-dialogue-opening",
      "nodes": [
        {
          "id": "n2-client-arrival-dialogue-opening",
          "speaker": "Receptionist",
          "line": {
            "kanji": "田中様がいらっしゃいました。",
            "hiragana": "たなかさまがいらっしゃいました。",
            "romaji": "Tanaka-sama ga irasshaimashita.",
            "english": "Mr. Tanaka has arrived."
          },
          "choices": [
            {
              "id": "n2-client-arrival-dialogue-response-1",
              "response": {
                "kanji": "会議室へご案内いたします。",
                "hiragana": "かいぎしつへごあんないいたします。",
                "romaji": "kaigishitsu e goannai itashimasu.",
                "english": "I will humbly guide him to the meeting room."
              },
              "feedback": "Good humble service phrasing.",
              "nextNodeId": "n2-client-arrival-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-client-arrival-dialogue-response-2",
              "response": {
                "kanji": "会議室へ参られます。",
                "hiragana": "かいぎしつへまいられます。",
                "romaji": "kaigishitsu e mairaremasu.",
                "english": "He humbly-honorifically goes to the meeting room."
              },
              "feedback": "参る is humble and should not be attached to honorific れます for the client.",
              "nextNodeId": "n2-client-arrival-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-client-arrival-dialogue-closing",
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
      "id": "n2-business-role-dialogue",
      "type": "dialogue_branch",
      "prompt": "Introduce your company role.",
      "openingNodeId": "n2-business-role-dialogue-opening",
      "nodes": [
        {
          "id": "n2-business-role-dialogue-opening",
          "speaker": "Client",
          "line": {
            "kanji": "ご担当はどなたですか。",
            "hiragana": "ごたんとうはどなたですか。",
            "romaji": "gotanto wa donata desu ka.",
            "english": "Who is the person in charge?"
          },
          "choices": [
            {
              "id": "n2-business-role-dialogue-response-1",
              "response": {
                "kanji": "弊社の営業を担当しております。",
                "hiragana": "へいしゃのえいぎょうをたんとうしております。",
                "romaji": "heisha no eigyo o tanto shite orimasu.",
                "english": "I am in charge of sales at our company."
              },
              "feedback": "Appropriate humble ongoing form.",
              "nextNodeId": "n2-business-role-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-business-role-dialogue-response-2",
              "response": {
                "kanji": "弊社の営業を担当していらっしゃいます。",
                "hiragana": "へいしゃのえいぎょうをたんとうしていらっしゃいます。",
                "romaji": "heisha no eigyo o tanto shite irasshaimasu.",
                "english": "I honorifically am in charge of sales at our company."
              },
              "feedback": "Do not use honorific いらっしゃいます for your own action.",
              "nextNodeId": "n2-business-role-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-business-role-dialogue-closing",
          "speaker": "Client",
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
      "id": "n2-card-o-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for receiving a business card.",
      "target": {
        "kanji": "名刺を頂戴いたします。",
        "hiragana": "めいしをちょうだいいたします。",
        "romaji": "meishi o chodai itashimasu.",
        "english": "I humbly receive your business card."
      },
      "beforeGap": {
        "kanji": "名刺",
        "hiragana": "めいし",
        "romaji": "meishi",
        "english": "business card"
      },
      "afterGap": {
        "kanji": "頂戴いたします。",
        "hiragana": "ちょうだいいたします。",
        "romaji": "chodai itashimasu.",
        "english": "humbly receive"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "を marks the card being received."
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "に would not mark the item received."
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
      "id": "n2-company-no-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle connecting company and representative.",
      "target": {
        "kanji": "弊社の担当です。",
        "hiragana": "へいしゃのたんとうです。",
        "romaji": "heisha no tanto desu.",
        "english": "I am the person in charge from our company."
      },
      "beforeGap": {
        "kanji": "弊社",
        "hiragana": "へいしゃ",
        "romaji": "heisha",
        "english": "our company"
      },
      "afterGap": {
        "kanji": "担当です。",
        "hiragana": "たんとうです。",
        "romaji": "tanto desu.",
        "english": "person in charge"
      },
      "choices": [
        {
          "particle": "の",
          "romaji": "no",
          "isCorrect": true,
          "explanation": "の links the company to the role."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "を would incorrectly mark 弊社 as an object."
        },
        {
          "particle": "へ",
          "romaji": "e",
          "isCorrect": false,
          "explanation": "へ marks direction, not possession or affiliation."
        }
      ]
    },
    {
      "id": "n2-card-position-reading",
      "type": "reading_matrix",
      "prompt": "Identify the correct business-card action.",
      "passage": [
        {
          "kanji": "名刺は両手で受け取り、すぐにしまわないでください。",
          "hiragana": "めいしはりょうてでうけとり、すぐにしまわないでください。",
          "romaji": "meishi wa ryote de uketori, sugu ni shimawanaide kudasai.",
          "english": "Receive the business card with both hands and do not put it away immediately."
        }
      ],
      "questions": [
        {
          "id": "n2-card-position-reading-question",
          "line": {
            "kanji": "名刺をどう扱いますか。",
            "hiragana": "めいしをどうあつかいますか。",
            "romaji": "meishi o do atsukaimasu ka.",
            "english": "How should you handle the business card?"
          },
          "prompt": "Identify the correct business-card action.",
          "options": [
            {
              "id": "n2-card-position-reading-correct",
              "choice": {
                "kanji": "両手で受け取ります。",
                "hiragana": "りょうてでうけとります。",
                "romaji": "ryote de uketorimasu.",
                "english": "Receive it with both hands."
              },
              "isCorrect": true,
              "feedback": "Correct reading of 両手で."
            },
            {
              "id": "n2-card-position-reading-distractor-1",
              "choice": {
                "kanji": "すぐにしまいます。",
                "hiragana": "すぐにしまいます。",
                "romaji": "sugu ni shimaimasu.",
                "english": "Put it away immediately."
              },
              "isCorrect": false,
              "feedback": "The passage says not to do this."
            },
            {
              "id": "n2-card-position-reading-distractor-2",
              "choice": {
                "kanji": "片手で渡します。",
                "hiragana": "かたてでわたします。",
                "romaji": "katate de watashimasu.",
                "english": "Hand it with one hand."
              },
              "isCorrect": false,
              "feedback": "片手 is not stated and conflicts with etiquette."
            }
          ]
        }
      ]
    }
  ]
}
