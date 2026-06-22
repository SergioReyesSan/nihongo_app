import type { Lesson } from '@/types/learning'

export const N2_03_Lesson: Lesson = {
  "id": "N2-03",
  "level": "N2",
  "title": "Municipal Registration at the City Hall (区役所の窓口)",
  "scenario": "City hall procedures for moving-in forms, certificates, seals, and document checks.",
  "canDoStatements": [
    "Parse official document requirements.",
    "Ask formal counter-service questions."
  ],
  "culturalNotes": [
    "Municipal procedures often require exact document names and patient confirmation."
  ],
  "grammarDetails": [
    {
      "pattern": "～をめぐって",
      "meaning": "Centering around a topic.",
      "example": {
        "kanji": "手続きをめぐって確認が必要です。",
        "hiragana": "てつづきをめぐってかくにんがひつようです。",
        "romaji": "tetsuzuki o megutte kakunin ga hitsuyo desu.",
        "english": "Confirmation is needed regarding the procedure."
      }
    },
    {
      "pattern": "～を契機に",
      "meaning": "Taking an event as a trigger.",
      "example": {
        "kanji": "転入を契機に住所を変更します。",
        "hiragana": "てんにゅうをけいきにじゅうしょをへんこうします。",
        "romaji": "tennyu o keiki ni jusho o henko shimasu.",
        "english": "I will change my address due to moving in."
      }
    }
  ],
  "grammarPoints": [
    "～をめぐって",
    "～を契機に"
  ],
  "vocabulary": [
    {
      "kanji": "住民票",
      "hiragana": "じゅうみんひょう",
      "romaji": "juminhyo",
      "english": "residence certificate"
    },
    {
      "kanji": "転入届",
      "hiragana": "てんにゅうとどけ",
      "romaji": "tennyu todoke",
      "english": "moving-in notification"
    },
    {
      "kanji": "マイナンバー",
      "hiragana": "まいなんばー",
      "romaji": "mainanba",
      "english": "My Number"
    },
    {
      "kanji": "手続き",
      "hiragana": "てつづき",
      "romaji": "tetsuzuki",
      "english": "procedure"
    },
    {
      "kanji": "印鑑",
      "hiragana": "いんかん",
      "romaji": "inkan",
      "english": "personal seal"
    },
    {
      "kanji": "発行",
      "hiragana": "はっこう",
      "romaji": "hakko",
      "english": "issuance"
    }
  ],
  "practiceLines": [
    {
      "kanji": "必要な書類を確認させていただけますか。",
      "hiragana": "ひつようなしょるいをかくにんさせていただけますか。",
      "romaji": "hitsuyo na shorui o kakunin sasete itadakemasu ka.",
      "english": "May I confirm the required documents?"
    }
  ],
  "activities": [
    {
      "id": "n2-transfer-form-dialogue",
      "type": "dialogue_branch",
      "prompt": "Ask about municipal registration documents.",
      "openingNodeId": "n2-transfer-form-dialogue-opening",
      "nodes": [
        {
          "id": "n2-transfer-form-dialogue-opening",
          "speaker": "Clerk",
          "line": {
            "kanji": "転入届の手続きですね。",
            "hiragana": "てんにゅうとどけのてつづきですね。",
            "romaji": "tennyu todoke no tetsuzuki desu ne.",
            "english": "This is for a moving-in notification procedure, correct?"
          },
          "choices": [
            {
              "id": "n2-transfer-form-dialogue-response-1",
              "response": {
                "kanji": "必要な書類を確認させていただけますか。",
                "hiragana": "ひつようなしょるいをかくにんさせていただけますか。",
                "romaji": "hitsuyo na shorui o kakunin sasete itadakemasu ka.",
                "english": "May I confirm the required documents?"
              },
              "feedback": "Appropriate humble request for administrative help.",
              "nextNodeId": "n2-transfer-form-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-transfer-form-dialogue-response-2",
              "response": {
                "kanji": "書類をご確認させられますか。",
                "hiragana": "しょるいをごかくにんさせられますか。",
                "romaji": "shorui o gokakunin saseraremasu ka.",
                "english": "Can I be made to honorifically confirm the documents?"
              },
              "feedback": "This stacks honorific/humble/causative forms incorrectly.",
              "nextNodeId": "n2-transfer-form-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-transfer-form-dialogue-closing",
          "speaker": "Clerk",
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
      "id": "n2-my-number-dialogue",
      "type": "dialogue_branch",
      "prompt": "Clarify a My Number card requirement.",
      "openingNodeId": "n2-my-number-dialogue-opening",
      "nodes": [
        {
          "id": "n2-my-number-dialogue-opening",
          "speaker": "Clerk",
          "line": {
            "kanji": "マイナンバーカードはお持ちですか。",
            "hiragana": "まいなんばーかーどはおもちですか。",
            "romaji": "mainanba kado wa omochi desu ka.",
            "english": "Do you have your My Number card?"
          },
          "choices": [
            {
              "id": "n2-my-number-dialogue-response-1",
              "response": {
                "kanji": "はい、こちらにございます。",
                "hiragana": "はい、こちらにございます。",
                "romaji": "hai, kochira ni gozaimasu.",
                "english": "Yes, I have it here."
              },
              "feedback": "Polite and appropriate for the counter.",
              "nextNodeId": "n2-my-number-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-my-number-dialogue-response-2",
              "response": {
                "kanji": "はい、お持ちしております。",
                "hiragana": "はい、おもちしております。",
                "romaji": "hai, omochi shite orimasu.",
                "english": "Yes, I honorifically-humbly have it."
              },
              "feedback": "お持ち is often honorific for others; this self-reference is awkwardly mixed.",
              "nextNodeId": "n2-my-number-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-my-number-dialogue-closing",
          "speaker": "Clerk",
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
      "id": "n2-certificate-dialogue",
      "type": "dialogue_branch",
      "prompt": "Request a residence certificate.",
      "openingNodeId": "n2-certificate-dialogue-opening",
      "nodes": [
        {
          "id": "n2-certificate-dialogue-opening",
          "speaker": "Clerk",
          "line": {
            "kanji": "どの証明書が必要ですか。",
            "hiragana": "どのしょうめいしょがひつようですか。",
            "romaji": "dono shomeisho ga hitsuyo desu ka.",
            "english": "Which certificate do you need?"
          },
          "choices": [
            {
              "id": "n2-certificate-dialogue-response-1",
              "response": {
                "kanji": "住民票を一通お願いいたします。",
                "hiragana": "じゅうみんひょうをいっつうおねがいいたします。",
                "romaji": "juminhyo o ittsu onegai itashimasu.",
                "english": "One copy of my residence certificate, please."
              },
              "feedback": "Clear and appropriately formal.",
              "nextNodeId": "n2-certificate-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-certificate-dialogue-response-2",
              "response": {
                "kanji": "住民票を拝見してください。",
                "hiragana": "じゅうみんひょうをはいけんしてください。",
                "romaji": "juminhyo o haiken shite kudasai.",
                "english": "Please humbly look at the residence certificate."
              },
              "feedback": "拝見 is humble for your own looking, not a command to staff.",
              "nextNodeId": "n2-certificate-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-certificate-dialogue-closing",
          "speaker": "Clerk",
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
      "id": "n2-address-change-dialogue",
      "type": "dialogue_branch",
      "prompt": "Explain the occasion for a procedure.",
      "openingNodeId": "n2-address-change-dialogue-opening",
      "nodes": [
        {
          "id": "n2-address-change-dialogue-opening",
          "speaker": "Clerk",
          "line": {
            "kanji": "住所変更のきっかけは転入ですか。",
            "hiragana": "じゅうしょへんこうのきっかけはてんにゅうですか。",
            "romaji": "jusho henko no kikkake wa tennyu desu ka.",
            "english": "Is the trigger for the address change a move-in?"
          },
          "choices": [
            {
              "id": "n2-address-change-dialogue-response-1",
              "response": {
                "kanji": "転入を契機に住所を変更します。",
                "hiragana": "てんにゅうをけいきにじゅうしょをへんこうします。",
                "romaji": "tennyu o keiki ni jusho o henko shimasu.",
                "english": "I will change my address due to moving in."
              },
              "feedback": "Good use of を契機に.",
              "nextNodeId": "n2-address-change-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-address-change-dialogue-response-2",
              "response": {
                "kanji": "転入にめぐって住所を変更します。",
                "hiragana": "てんにゅうにめぐってじゅうしょをへんこうします。",
                "romaji": "tennyu ni megutte jusho o henko shimasu.",
                "english": "I change my address around moving in."
              },
              "feedback": "をめぐって needs を and is not ideal for this trigger relationship.",
              "nextNodeId": "n2-address-change-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-address-change-dialogue-closing",
          "speaker": "Clerk",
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
      "id": "n2-document-check-dialogue",
      "type": "dialogue_branch",
      "prompt": "Politely ask staff to review a form.",
      "openingNodeId": "n2-document-check-dialogue-opening",
      "nodes": [
        {
          "id": "n2-document-check-dialogue-opening",
          "speaker": "Clerk",
          "line": {
            "kanji": "記入が終わりましたか。",
            "hiragana": "きにゅうがおわりましたか。",
            "romaji": "kinyu ga owarimashita ka.",
            "english": "Have you finished filling it in?"
          },
          "choices": [
            {
              "id": "n2-document-check-dialogue-response-1",
              "response": {
                "kanji": "はい、ご確認いただけますでしょうか。",
                "hiragana": "はい、ごかくにんいただけますでしょうか。",
                "romaji": "hai, gokakunin itadakemasu desho ka.",
                "english": "Yes, could you please check it?"
              },
              "feedback": "Formal request to the staff.",
              "nextNodeId": "n2-document-check-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 15
              }
            },
            {
              "id": "n2-document-check-dialogue-response-2",
              "response": {
                "kanji": "はい、拝見いただけますでしょうか。",
                "hiragana": "はい、はいけんいただけますでしょうか。",
                "romaji": "hai, haiken itadakemasu desho ka.",
                "english": "Yes, could you humbly look at it for me?"
              },
              "feedback": "拝見 is humble for the speaker’s looking, not the staff’s action.",
              "nextNodeId": "n2-document-check-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n2-document-check-dialogue-closing",
          "speaker": "Clerk",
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
      "id": "n2-city-doc-o-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for issuing a certificate.",
      "target": {
        "kanji": "住民票を発行します。",
        "hiragana": "じゅうみんひょうをはっこうします。",
        "romaji": "juminhyo o hakko shimasu.",
        "english": "I issue a residence certificate."
      },
      "beforeGap": {
        "kanji": "住民票",
        "hiragana": "じゅうみんひょう",
        "romaji": "juminhyo",
        "english": "residence certificate"
      },
      "afterGap": {
        "kanji": "発行します。",
        "hiragana": "はっこうします。",
        "romaji": "hakko shimasu.",
        "english": "issue"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "を marks the document being issued."
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "に would not mark the issued document."
        },
        {
          "particle": "から",
          "romaji": "kara",
          "isCorrect": false,
          "explanation": "から marks a source."
        }
      ]
    },
    {
      "id": "n2-process-o-megutte-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle in をめぐって.",
      "target": {
        "kanji": "手続きをめぐって確認が必要です。",
        "hiragana": "てつづきをめぐってかくにんがひつようです。",
        "romaji": "tetsuzuki o megutte kakunin ga hitsuyo desu.",
        "english": "Confirmation is needed regarding the procedure."
      },
      "beforeGap": {
        "kanji": "手続き",
        "hiragana": "てつづき",
        "romaji": "tetsuzuki",
        "english": "procedure"
      },
      "afterGap": {
        "kanji": "めぐって確認が必要です。",
        "hiragana": "めぐってかくにんがひつようです。",
        "romaji": "megutte kakunin ga hitsuyo desu.",
        "english": "regarding it, confirmation is needed"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "をめぐって is the pattern for “centering around.”"
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "にめぐって is not the standard expression."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で does not form をめぐって."
        }
      ]
    },
    {
      "id": "n2-city-hall-reading",
      "type": "reading_matrix",
      "prompt": "Identify documents needed for city hall.",
      "passage": [
        {
          "kanji": "転入届には、本人確認書類とマイナンバーカードが必要です。",
          "hiragana": "てんにゅうとどけには、ほんにんかくにんしょるいとまいなんばーかーどがひつようです。",
          "romaji": "tennyu todoke ni wa, honnin kakunin shorui to mainanba kado ga hitsuyo desu.",
          "english": "For a moving-in notification, identity documents and a My Number card are required."
        }
      ],
      "questions": [
        {
          "id": "n2-city-hall-reading-question",
          "line": {
            "kanji": "何が必要ですか。",
            "hiragana": "なにがひつようですか。",
            "romaji": "nani ga hitsuyo desu ka.",
            "english": "What is required?"
          },
          "prompt": "Identify documents needed for city hall.",
          "options": [
            {
              "id": "n2-city-hall-reading-correct",
              "choice": {
                "kanji": "本人確認書類とマイナンバーカードです。",
                "hiragana": "ほんにんかくにんしょるいとまいなんばーかーどです。",
                "romaji": "honnin kakunin shorui to mainanba kado desu.",
                "english": "Identity documents and a My Number card."
              },
              "isCorrect": true,
              "feedback": "Correct; both are required."
            },
            {
              "id": "n2-city-hall-reading-distractor-1",
              "choice": {
                "kanji": "名刺と自己PRです。",
                "hiragana": "めいしとじこぴーあーるです。",
                "romaji": "meishi to jiko piaru desu.",
                "english": "Business cards and self-promotion."
              },
              "isCorrect": false,
              "feedback": "These do not match the municipal form."
            },
            {
              "id": "n2-city-hall-reading-distractor-2",
              "choice": {
                "kanji": "朝食券と鍵です。",
                "hiragana": "ちょうしょくけんとかぎです。",
                "romaji": "choshokuken to kagi desu.",
                "english": "A breakfast ticket and key."
              },
              "isCorrect": false,
              "feedback": "These are hotel items."
            }
          ]
        }
      ]
    },
    {
      "id": "n2-seal-reading",
      "type": "reading_matrix",
      "prompt": "Identify when a seal is needed.",
      "passage": [
        {
          "kanji": "印鑑が必要な手続きもあるため、窓口で確認してください。",
          "hiragana": "いんかんがひつようなてつづきもあるため、まどぐちでかくにんしてください。",
          "romaji": "inkan ga hitsuyo na tetsuzuki mo aru tame, madoguchi de kakunin shite kudasai.",
          "english": "Some procedures require a seal, so please confirm at the counter."
        }
      ],
      "questions": [
        {
          "id": "n2-seal-reading-question",
          "line": {
            "kanji": "どこで確認しますか。",
            "hiragana": "どこでかくにんしますか。",
            "romaji": "doko de kakunin shimasu ka.",
            "english": "Where should you confirm?"
          },
          "prompt": "Identify when a seal is needed.",
          "options": [
            {
              "id": "n2-seal-reading-correct",
              "choice": {
                "kanji": "窓口で確認します。",
                "hiragana": "まどぐちでかくにんします。",
                "romaji": "madoguchi de kakunin shimasu.",
                "english": "Confirm at the counter."
              },
              "isCorrect": true,
              "feedback": "Correct; 窓口で is stated."
            },
            {
              "id": "n2-seal-reading-distractor-1",
              "choice": {
                "kanji": "面接で確認します。",
                "hiragana": "めんせつでかくにんします。",
                "romaji": "mensetsu de kakunin shimasu.",
                "english": "Confirm at the interview."
              },
              "isCorrect": false,
              "feedback": "This is a different setting."
            },
            {
              "id": "n2-seal-reading-distractor-2",
              "choice": {
                "kanji": "会議室で確認します。",
                "hiragana": "かいぎしつでかくにんします。",
                "romaji": "kaigishitsu de kakunin shimasu.",
                "english": "Confirm in the meeting room."
              },
              "isCorrect": false,
              "feedback": "The passage says counter, not meeting room."
            }
          ]
        }
      ]
    }
  ]
}
