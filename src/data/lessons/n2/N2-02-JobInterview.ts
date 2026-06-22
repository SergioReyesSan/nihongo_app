import type { Lesson } from '@/types/learning'

export const N2_02_Lesson: Lesson = {
  "id": "N2-02",
  "level": "N2",
  "title": "Corporate Job Interviews (面接対応)",
  "scenario": "Formal interview answers about motivation, strengths, weaknesses, and contribution.",
  "canDoStatements": [
    "Use formal interview self-reference.",
    "Avoid applying honorific forms to yourself."
  ],
  "culturalNotes": [
    "御社 is typically used for the company in spoken interview contexts."
  ],
  "grammarDetails": [
    {
      "pattern": "～に際して",
      "meaning": "On the occasion of.",
      "example": {
        "kanji": "面接に際して資料を準備しました。",
        "hiragana": "めんせつにさいしてしりょうをじゅんびしました。",
        "romaji": "mensetsu ni saishite shiryo o junbi shimashita.",
        "english": "I prepared materials for the occasion of the interview."
      }
    },
    {
      "pattern": "～つつも",
      "meaning": "While or although.",
      "example": {
        "kanji": "緊張しつつも、丁寧に答えました。",
        "hiragana": "きんちょうしつつも、ていねいにこたえました。",
        "romaji": "kincho shitsutsu mo, teinei ni kotaemashita.",
        "english": "Although nervous, I answered politely."
      }
    }
  ],
  "grammarPoints": [
    "～に際して",
    "～つつも"
  ],
  "vocabulary": [
    {
      "kanji": "志望動機",
      "hiragana": "しぼうどうき",
      "romaji": "shibo doki",
      "english": "motivation for applying"
    },
    {
      "kanji": "自己PR",
      "hiragana": "じこぴーあーる",
      "romaji": "jiko piaru",
      "english": "self-promotion"
    },
    {
      "kanji": "強み",
      "hiragana": "つよみ",
      "romaji": "tsuyomi",
      "english": "strength"
    },
    {
      "kanji": "弱み",
      "hiragana": "よわみ",
      "romaji": "yowami",
      "english": "weakness"
    },
    {
      "kanji": "貢献する",
      "hiragana": "こうけんする",
      "romaji": "koken suru",
      "english": "contribute"
    },
    {
      "kanji": "経歴",
      "hiragana": "けいれき",
      "romaji": "keireki",
      "english": "career history"
    }
  ],
  "practiceLines": [
    {
      "kanji": "御社の海外事業に貢献したいと考えております。",
      "hiragana": "おんしゃのかいがいじぎょうにこうけんしたいとかんがえております。",
      "romaji": "onsha no kaigai jigyo ni koken shitai to kangaete orimasu.",
      "english": "I hope to contribute to your overseas business."
    }
  ],
  "activities": [
    {
      "id": "n2-interview-motivation-dialogue",
      "type": "dialogue_branch",
      "prompt": "Answer an interview motivation question.",
      "openingNodeId": "n2-interview-motivation-dialogue-opening",
      "nodes": [
        {
          "id": "n2-interview-motivation-dialogue-opening",
          "speaker": "Interviewer",
          "line": {
            "kanji": "志望動機をお聞かせください。",
            "hiragana": "しぼうどうきをおきかせください。",
            "romaji": "shibo doki o okikase kudasai.",
            "english": "Please tell me your motivation for applying."
          },
          "choices": [
            {
              "id": "n2-interview-motivation-dialogue-response-1",
              "response": {
                "kanji": "御社の海外事業に貢献したいと考えております。",
                "hiragana": "おんしゃのかいがいじぎょうにこうけんしたいとかんがえております。",
                "romaji": "onsha no kaigai jigyo ni koken shitai to kangaete orimasu.",
                "english": "I hope to contribute to your overseas business."
              },
              "feedback": "Strong interview formality with 御社 and おります.",
              "nextNodeId": "n2-interview-motivation-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-interview-motivation-dialogue-response-2",
              "response": {
                "kanji": "貴社に参られたいです。",
                "hiragana": "きしゃにまいられたいです。",
                "romaji": "kisha ni mairaretai desu.",
                "english": "I want to humbly-honorifically go to your company."
              },
              "feedback": "参る is humble and should not become honorific with れたい.",
              "nextNodeId": "n2-interview-motivation-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-interview-motivation-dialogue-closing",
          "speaker": "Interviewer",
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
      "id": "n2-weakness-dialogue",
      "type": "dialogue_branch",
      "prompt": "Frame a weakness in an interview.",
      "openingNodeId": "n2-weakness-dialogue-opening",
      "nodes": [
        {
          "id": "n2-weakness-dialogue-opening",
          "speaker": "Interviewer",
          "line": {
            "kanji": "弱みについて教えてください。",
            "hiragana": "よわみについておしえてください。",
            "romaji": "yowami ni tsuite oshiete kudasai.",
            "english": "Please tell me about a weakness."
          },
          "choices": [
            {
              "id": "n2-weakness-dialogue-response-1",
              "response": {
                "kanji": "慎重すぎる点を改善しております。",
                "hiragana": "しんちょうすぎるてんをかいぜんしております。",
                "romaji": "shincho sugiru ten o kaizen shite orimasu.",
                "english": "I am improving the point that I can be too cautious."
              },
              "feedback": "Polite, concrete, and professionally framed.",
              "nextNodeId": "n2-weakness-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-weakness-dialogue-response-2",
              "response": {
                "kanji": "弱みはございませんでした。",
                "hiragana": "よわみはございませんでした。",
                "romaji": "yowami wa gozaimasen deshita.",
                "english": "I did not have weaknesses."
              },
              "feedback": "This avoids the question and sounds unrealistic.",
              "nextNodeId": "n2-weakness-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-weakness-dialogue-closing",
          "speaker": "Interviewer",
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
      "id": "n2-interview-ni-saishite-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle in に際して.",
      "target": {
        "kanji": "面接に際して資料を準備しました。",
        "hiragana": "めんせつにさいしてしりょうをじゅんびしました。",
        "romaji": "mensetsu ni saishite shiryo o junbi shimashita.",
        "english": "I prepared materials for the occasion of the interview."
      },
      "beforeGap": {
        "kanji": "面接",
        "hiragana": "めんせつ",
        "romaji": "mensetsu",
        "english": "interview"
      },
      "afterGap": {
        "kanji": "際して資料を準備しました。",
        "hiragana": "さいしてしりょうをじゅんびしました。",
        "romaji": "saishite shiryo o junbi shimashita.",
        "english": "on the occasion, prepared materials"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "に際して is the set phrase for “on the occasion of.”"
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "を際して is not the pattern."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で does not form this expression."
        }
      ]
    },
    {
      "id": "n2-strength-de-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for contributing by a strength.",
      "target": {
        "kanji": "強みで貢献します。",
        "hiragana": "つよみでこうけんします。",
        "romaji": "tsuyomi de koken shimasu.",
        "english": "I will contribute with my strength."
      },
      "beforeGap": {
        "kanji": "強み",
        "hiragana": "つよみ",
        "romaji": "tsuyomi",
        "english": "strength"
      },
      "afterGap": {
        "kanji": "貢献します。",
        "hiragana": "こうけんします。",
        "romaji": "koken shimasu.",
        "english": "contribute"
      },
      "choices": [
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": true,
          "explanation": "で can mark the means used to contribute."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "貢献する does not take 強み as a direct object here."
        },
        {
          "particle": "へ",
          "romaji": "e",
          "isCorrect": false,
          "explanation": "へ marks direction, not the means."
        }
      ]
    },
    {
      "id": "n2-interview-reading",
      "type": "reading_matrix",
      "prompt": "Identify the interview preparation action.",
      "passage": [
        {
          "kanji": "面接に際して、自己PRと志望動機を整理しておきましょう。",
          "hiragana": "めんせつにさいして、じこぴーあーるとしぼうどうきをせいりしておきましょう。",
          "romaji": "mensetsu ni saishite, jiko piaru to shibo doki o seiri shite okimasho.",
          "english": "For the interview, organize your self-promotion and motivation in advance."
        }
      ],
      "questions": [
        {
          "id": "n2-interview-reading-question",
          "line": {
            "kanji": "何を整理しますか。",
            "hiragana": "なにをせいりしますか。",
            "romaji": "nani o seiri shimasu ka.",
            "english": "What should be organized?"
          },
          "prompt": "Identify the interview preparation action.",
          "options": [
            {
              "id": "n2-interview-reading-correct",
              "choice": {
                "kanji": "自己PRと志望動機です。",
                "hiragana": "じこぴーあーるとしぼうどうきです。",
                "romaji": "jiko piaru to shibo doki desu.",
                "english": "Self-promotion and motivation."
              },
              "isCorrect": true,
              "feedback": "Correct; both are named in the passage."
            },
            {
              "id": "n2-interview-reading-distractor-1",
              "choice": {
                "kanji": "印鑑と住民票です。",
                "hiragana": "いんかんとじゅうみんひょうです。",
                "romaji": "inkan to juminhyo desu.",
                "english": "A seal and residence certificate."
              },
              "isCorrect": false,
              "feedback": "These belong to city hall, not interview preparation."
            },
            {
              "id": "n2-interview-reading-distractor-2",
              "choice": {
                "kanji": "名刺と契約書です。",
                "hiragana": "めいしとけいやくしょです。",
                "romaji": "meishi to keiyakusho desu.",
                "english": "Business cards and contracts."
              },
              "isCorrect": false,
              "feedback": "These are business words but not the listed preparation."
            }
          ]
        }
      ]
    }
  ]
}
