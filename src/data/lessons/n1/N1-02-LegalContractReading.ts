import type { Lesson } from '@/types/learning'

export const N1_02_Lesson: Lesson = {
  "id": "N1-02",
  "level": "N1",
  "title": "Reading Technical Updates & Legal Contracts (契約書の解読)",
  "scenario": "Parsing dense legal and technical updates for liability, penalties, party definitions, and termination rights.",
  "canDoStatements": [
    "Spot risk loops in contract clauses.",
    "Parse advanced legal definitions and forced consequences."
  ],
  "culturalNotes": [
    "Japanese contracts commonly label parties as 甲 and 乙, so readers must track definitions carefully."
  ],
  "grammarDetails": [
    {
      "pattern": "～に堪えない",
      "meaning": "Cannot bear; cannot tolerate.",
      "example": {
        "kanji": "看過に堪えない条項です。",
        "hiragana": "かんかにたえないじょうこうです。",
        "romaji": "kanka ni taenai joko desu.",
        "english": "It is a clause that cannot be overlooked."
      }
    },
    {
      "pattern": "～を余儀なくされる",
      "meaning": "Be forced to do something.",
      "example": {
        "kanji": "契約の修正を余儀なくされます。",
        "hiragana": "けいやくのしゅうせいをよぎなくされます。",
        "romaji": "keiyaku no shusei o yoginaku saremasu.",
        "english": "We are forced to revise the contract."
      }
    }
  ],
  "grammarPoints": [
    "～に堪えない",
    "～を余儀なくされる"
  ],
  "vocabulary": [
    {
      "kanji": "免責事項",
      "hiragana": "めんせきじこう",
      "romaji": "menseki jiko",
      "english": "disclaimer"
    },
    {
      "kanji": "違約金",
      "hiragana": "いやくきん",
      "romaji": "iyakukin",
      "english": "penalty fee"
    },
    {
      "kanji": "解除権",
      "hiragana": "かいじょけん",
      "romaji": "kaijoken",
      "english": "termination right"
    },
    {
      "kanji": "甲乙",
      "hiragana": "こうおつ",
      "romaji": "ko otsu",
      "english": "Party A and Party B"
    },
    {
      "kanji": "損害賠償",
      "hiragana": "そんがいばいしょう",
      "romaji": "songai baisho",
      "english": "damages"
    }
  ],
  "practiceLines": [
    {
      "kanji": "既存契約の一部修正を余儀なくされる可能性があります。",
      "hiragana": "きそんけいやくのいちぶしゅうせいをよぎなくされるかのうせいがあります。",
      "romaji": "kison keiyaku no ichibu shusei o yoginaku sareru kanosei ga arimasu.",
      "english": "There is a possibility that partial revision of existing contracts will be unavoidable."
    }
  ],
  "activities": [
    {
      "id": "n1-termination-dialogue",
      "type": "dialogue_branch",
      "prompt": "Discuss termination rights diplomatically.",
      "openingNodeId": "n1-termination-dialogue-opening",
      "nodes": [
        {
          "id": "n1-termination-dialogue-opening",
          "speaker": "Partner",
          "line": {
            "kanji": "解除権の条件をどう見ますか。",
            "hiragana": "かいじょけんのじょうけんをどうみますか。",
            "romaji": "kaijoken no joken o do mimasu ka.",
            "english": "How do you view the conditions for termination rights?"
          },
          "choices": [
            {
              "id": "n1-termination-dialogue-response-1",
              "response": {
                "kanji": "発動条件が限定的すぎるため、修正の余地があります。",
                "hiragana": "はつどうじょうけんがげんていてきすぎるため、しゅうせいのよちがあります。",
                "romaji": "hatsudo joken ga genteiteki sugiru tame, shusei no yochi ga arimasu.",
                "english": "Because the triggering conditions are too limited, there is room for revision."
              },
              "feedback": "Precise and constructive.",
              "nextNodeId": "n1-termination-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-termination-dialogue-response-2",
              "response": {
                "kanji": "解除権はまじきです。",
                "hiragana": "かいじょけんはまじきです。",
                "romaji": "kaijoken wa majiki desu.",
                "english": "Termination rights are must-not."
              },
              "feedback": "まじき requires a noun-modifying structure and sounds broken here.",
              "nextNodeId": "n1-termination-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-termination-dialogue-closing",
          "speaker": "Partner",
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
      "id": "n1-technical-update-dialogue",
      "type": "dialogue_branch",
      "prompt": "Summarize a technical update.",
      "openingNodeId": "n1-technical-update-dialogue-opening",
      "nodes": [
        {
          "id": "n1-technical-update-dialogue-opening",
          "speaker": "Director",
          "line": {
            "kanji": "仕様変更の影響を説明してください。",
            "hiragana": "しようへんこうのえいきょうをせつめいしてください。",
            "romaji": "shiyo henko no eikyo o setsumei shite kudasai.",
            "english": "Please explain the impact of the specification change."
          },
          "choices": [
            {
              "id": "n1-technical-update-dialogue-response-1",
              "response": {
                "kanji": "既存契約の一部修正を余儀なくされる可能性があります。",
                "hiragana": "きそんけいやくのいちぶしゅうせいをよぎなくされるかのうせいがあります。",
                "romaji": "kison keiyaku no ichibu shusei o yoginaku sareru kanosei ga arimasu.",
                "english": "There is a possibility that partial revision of existing contracts will be unavoidable."
              },
              "feedback": "Good use of を余儀なくされる.",
              "nextNodeId": "n1-technical-update-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-technical-update-dialogue-response-2",
              "response": {
                "kanji": "仕様は契約を堪えません。",
                "hiragana": "しようはけいやくをたえません。",
                "romaji": "shiyo wa keiyaku o taemasen.",
                "english": "Specifications cannot bear the contract."
              },
              "feedback": "に堪えない is not used this way.",
              "nextNodeId": "n1-technical-update-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-technical-update-dialogue-closing",
          "speaker": "Director",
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
      "id": "n1-final-position-dialogue",
      "type": "dialogue_branch",
      "prompt": "Hold a firm but diplomatic final position.",
      "openingNodeId": "n1-final-position-dialogue-opening",
      "nodes": [
        {
          "id": "n1-final-position-dialogue-opening",
          "speaker": "Client",
          "line": {
            "kanji": "では、この条件で進めてよろしいですか。",
            "hiragana": "では、このじょうけんですすめてよろしいですか。",
            "romaji": "dewa, kono joken de susumete yoroshii desu ka.",
            "english": "Then may we proceed under these conditions?"
          },
          "choices": [
            {
              "id": "n1-final-position-dialogue-response-1",
              "response": {
                "kanji": "一部条項の確認後であれば、前向きに進められます。",
                "hiragana": "いちぶじょうこうのかくにんごであれば、まえむきにすすめられます。",
                "romaji": "ichibu joko no kakunin go de areba, maemuki ni susumeraremasu.",
                "english": "If it is after confirming some clauses, we can move forward positively."
              },
              "feedback": "Keeps momentum while protecting risk.",
              "nextNodeId": "n1-final-position-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-final-position-dialogue-response-2",
              "response": {
                "kanji": "確認まじき後で進めます。",
                "hiragana": "かくにんまじきあとですすめます。",
                "romaji": "kakunin majiki ato de susumemasu.",
                "english": "We proceed after must-not confirmation."
              },
              "feedback": "Incorrect use of まじき.",
              "nextNodeId": "n1-final-position-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-final-position-dialogue-closing",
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
      "id": "n1-executive-summary-dialogue",
      "type": "dialogue_branch",
      "prompt": "Give an executive summary of negotiation status.",
      "openingNodeId": "n1-executive-summary-dialogue-opening",
      "nodes": [
        {
          "id": "n1-executive-summary-dialogue-opening",
          "speaker": "Director",
          "line": {
            "kanji": "商談の状況を簡潔に共有してください。",
            "hiragana": "しょうだんのじょうきょうをかんけつにきょうゆうしてください。",
            "romaji": "shodan no jokyo o kanketsu ni kyoyu shite kudasai.",
            "english": "Please briefly share the negotiation status."
          },
          "choices": [
            {
              "id": "n1-executive-summary-dialogue-response-1",
              "response": {
                "kanji": "価格面では難航していますが、契約条項には合意の余地があります。",
                "hiragana": "かかくめんではなんこうしていますが、けいやくじょうこうにはごういのよちがあります。",
                "romaji": "kakaku men de wa nanko shite imasu ga, keiyaku joko ni wa goi no yochi ga arimasu.",
                "english": "Pricing is difficult, but there is room for agreement on contract terms."
              },
              "feedback": "Concise executive-level summary.",
              "nextNodeId": "n1-executive-summary-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-executive-summary-dialogue-response-2",
              "response": {
                "kanji": "価格は譲歩を検討の余地です。",
                "hiragana": "かかくはじょうほをけんとうのよちです。",
                "romaji": "kakaku wa joho o kento no yochi desu.",
                "english": "The price is room to consider concession."
              },
              "feedback": "The nouns are stacked without a working predicate.",
              "nextNodeId": "n1-executive-summary-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-executive-summary-dialogue-closing",
          "speaker": "Director",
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
      "id": "n1-legal-risk-dialogue",
      "type": "dialogue_branch",
      "prompt": "Explain why a clause is unacceptable.",
      "openingNodeId": "n1-legal-risk-dialogue-opening",
      "nodes": [
        {
          "id": "n1-legal-risk-dialogue-opening",
          "speaker": "Counsel",
          "line": {
            "kanji": "この条項の問題点は何ですか。",
            "hiragana": "このじょうこうのもんだいてんはなんですか。",
            "romaji": "kono joko no mondaiten wa nan desu ka.",
            "english": "What is the problem with this clause?"
          },
          "choices": [
            {
              "id": "n1-legal-risk-dialogue-response-1",
              "response": {
                "kanji": "相手方の一方的な解除を許す点が看過しがたいです。",
                "hiragana": "あいてがたのいっぽうてきなかいじょをゆるすてんがかんかしがたいです。",
                "romaji": "aitegata no ippoteki na kaijo o yurusu ten ga kanka shigatai desu.",
                "english": "The point allowing unilateral termination by the other party is hard to overlook."
              },
              "feedback": "Advanced, precise, and defensible.",
              "nextNodeId": "n1-legal-risk-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-legal-risk-dialogue-response-2",
              "response": {
                "kanji": "解除権が甲乙を食べます。",
                "hiragana": "かいじょけんがこうおつをたべます。",
                "romaji": "kaijoken ga ko otsu o tabemasu.",
                "english": "The termination right eats Party A and Party B."
              },
              "feedback": "This is a nonsensical distractor and would fail professional tone.",
              "nextNodeId": "n1-legal-risk-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-legal-risk-dialogue-closing",
          "speaker": "Counsel",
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
      "id": "n1-contract-definition-dialogue",
      "type": "dialogue_branch",
      "prompt": "Clarify party labels in a contract.",
      "openingNodeId": "n1-contract-definition-dialogue-opening",
      "nodes": [
        {
          "id": "n1-contract-definition-dialogue-opening",
          "speaker": "Counsel",
          "line": {
            "kanji": "甲乙の定義は確認済みですか。",
            "hiragana": "こうおつのていぎはかくにんずみですか。",
            "romaji": "ko otsu no teigi wa kakunin zumi desu ka.",
            "english": "Have the definitions of Party A and Party B been confirmed?"
          },
          "choices": [
            {
              "id": "n1-contract-definition-dialogue-response-1",
              "response": {
                "kanji": "はい、甲が委託者、乙が受託者として定義されています。",
                "hiragana": "はい、こうがいたくしゃ、おつがじゅたくしゃとしてていぎされています。",
                "romaji": "hai, ko ga itakusha, otsu ga jutakusha to shite teigi sarete imasu.",
                "english": "Yes, Party A is defined as the consignor and Party B as the contractor."
              },
              "feedback": "Clear legal parsing.",
              "nextNodeId": "n1-contract-definition-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-contract-definition-dialogue-response-2",
              "response": {
                "kanji": "甲乙は免責に堪えない人です。",
                "hiragana": "こうおつはめんせきにたえないひとです。",
                "romaji": "ko otsu wa menseki ni taenai hito desu.",
                "english": "Party A and B are people who cannot bear disclaimers."
              },
              "feedback": "Incorrect legal meaning and grammar.",
              "nextNodeId": "n1-contract-definition-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-contract-definition-dialogue-closing",
          "speaker": "Counsel",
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
      "id": "n1-termination-reading",
      "type": "reading_matrix",
      "prompt": "Identify the one-sided right.",
      "passage": [
        {
          "kanji": "相手方のみが任意に解除できる条項は、均衡を欠くものと評価され得る。",
          "hiragana": "あいてがたのみがにんいにかいじょできるじょうこうは、きんこうをかくものとひょうかされうる。",
          "romaji": "aitegata nomi ga nin i ni kaijo dekiru joko wa, kinkou o kaku mono to hyoka sareuru.",
          "english": "A clause allowing only the other party to terminate at will may be evaluated as lacking balance."
        }
      ],
      "questions": [
        {
          "id": "n1-termination-reading-question",
          "line": {
            "kanji": "どの点が問題ですか。",
            "hiragana": "どのてんがもんだいですか。",
            "romaji": "dono ten ga mondai desu ka.",
            "english": "Which point is problematic?"
          },
          "prompt": "Identify the one-sided right.",
          "options": [
            {
              "id": "n1-termination-reading-correct",
              "choice": {
                "kanji": "相手方のみが解除できます。",
                "hiragana": "あいてがたのみがかいじょできます。",
                "romaji": "aitegata nomi ga kaijo dekimasu.",
                "english": "Only the other party can terminate."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-termination-reading-distractor-1",
              "choice": {
                "kanji": "双方が確認できます。",
                "hiragana": "そうほうがかくにんできます。",
                "romaji": "soho ga kakunin dekimasu.",
                "english": "Both parties can confirm."
              },
              "isCorrect": false,
              "feedback": "This would not be the stated imbalance."
            },
            {
              "id": "n1-termination-reading-distractor-2",
              "choice": {
                "kanji": "価格が安いです。",
                "hiragana": "かかくがやすいです。",
                "romaji": "kakaku ga yasui desu.",
                "english": "The price is low."
              },
              "isCorrect": false,
              "feedback": "The clause is about termination, not price."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-force-reading",
      "type": "reading_matrix",
      "prompt": "Identify the forced consequence.",
      "passage": [
        {
          "kanji": "法改正により既存契約の修正を余儀なくされる可能性がある。",
          "hiragana": "ほうかいせいによりきそんけいやくのしゅうせいをよぎなくされるかのうせいがある。",
          "romaji": "ho kaisei ni yori kison keiyaku no shusei o yoginaku sareru kanosei ga aru.",
          "english": "A legal revision may force revision of existing contracts."
        }
      ],
      "questions": [
        {
          "id": "n1-force-reading-question",
          "line": {
            "kanji": "何を余儀なくされる可能性がありますか。",
            "hiragana": "なにをよぎなくされるかのうせいがありますか。",
            "romaji": "nani o yoginaku sareru kanosei ga arimasu ka.",
            "english": "What may be forced?"
          },
          "prompt": "Identify the forced consequence.",
          "options": [
            {
              "id": "n1-force-reading-correct",
              "choice": {
                "kanji": "既存契約の修正です。",
                "hiragana": "きそんけいやくのしゅうせいです。",
                "romaji": "kison keiyaku no shusei desu.",
                "english": "Revision of existing contracts."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-force-reading-distractor-1",
              "choice": {
                "kanji": "名刺の交換です。",
                "hiragana": "めいしのこうかんです。",
                "romaji": "meishi no kokan desu.",
                "english": "Business-card exchange."
              },
              "isCorrect": false,
              "feedback": "This is unrelated."
            },
            {
              "id": "n1-force-reading-distractor-2",
              "choice": {
                "kanji": "水漏れの修理です。",
                "hiragana": "みずもれのしゅうりです。",
                "romaji": "mizumore no shuri desu.",
                "english": "Repairing a water leak."
              },
              "isCorrect": false,
              "feedback": "This belongs to a different scenario."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-party-reading",
      "type": "reading_matrix",
      "prompt": "Parse Party A and Party B.",
      "passage": [
        {
          "kanji": "本契約において、甲は委託者を、乙は受託者を指す。",
          "hiragana": "ほんけいやくにおいて、こうはいたくしゃを、おつはじゅたくしゃをさす。",
          "romaji": "hon keiyaku ni oite, ko wa itakusha o, otsu wa jutakusha o sasu.",
          "english": "In this contract, Party A refers to the consignor and Party B to the contractor."
        }
      ],
      "questions": [
        {
          "id": "n1-party-reading-question",
          "line": {
            "kanji": "乙は誰を指しますか。",
            "hiragana": "おつはだれをさしますか。",
            "romaji": "otsu wa dare o sashimasu ka.",
            "english": "Whom does Party B refer to?"
          },
          "prompt": "Parse Party A and Party B.",
          "options": [
            {
              "id": "n1-party-reading-correct",
              "choice": {
                "kanji": "受託者です。",
                "hiragana": "じゅたくしゃです。",
                "romaji": "jutakusha desu.",
                "english": "The contractor."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-party-reading-distractor-1",
              "choice": {
                "kanji": "委託者です。",
                "hiragana": "いたくしゃです。",
                "romaji": "itakusha desu.",
                "english": "The consignor."
              },
              "isCorrect": false,
              "feedback": "That is 甲, not 乙."
            },
            {
              "id": "n1-party-reading-distractor-2",
              "choice": {
                "kanji": "面接官です。",
                "hiragana": "めんせつかんです。",
                "romaji": "mensetsukan desu.",
                "english": "The interviewer."
              },
              "isCorrect": false,
              "feedback": "This is not part of the contract definition."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-unbearable-reading",
      "type": "reading_matrix",
      "prompt": "Understand に堪えない.",
      "passage": [
        {
          "kanji": "一方的な責任転嫁は、契約実務上、看過に堪えない。",
          "hiragana": "いっぽうてきなせきにんてんかは、けいやくじつむじょう、かんかにたえない。",
          "romaji": "ippoteki na sekinin tenka wa, keiyaku jitsumujo, kanka ni taenai.",
          "english": "In contract practice, one-sided shifting of responsibility cannot be overlooked."
        }
      ],
      "questions": [
        {
          "id": "n1-unbearable-reading-question",
          "line": {
            "kanji": "何が看過に堪えませんか。",
            "hiragana": "なにがかんかにたえませんか。",
            "romaji": "nani ga kanka ni taemasen ka.",
            "english": "What cannot be overlooked?"
          },
          "prompt": "Understand に堪えない.",
          "options": [
            {
              "id": "n1-unbearable-reading-correct",
              "choice": {
                "kanji": "一方的な責任転嫁です。",
                "hiragana": "いっぽうてきなせきにんてんかです。",
                "romaji": "ippoteki na sekinin tenka desu.",
                "english": "One-sided shifting of responsibility."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-unbearable-reading-distractor-1",
              "choice": {
                "kanji": "禁煙席の希望です。",
                "hiragana": "きんえんせきのきぼうです。",
                "romaji": "kinen seki no kibo desu.",
                "english": "A request for non-smoking seats."
              },
              "isCorrect": false,
              "feedback": "This is unrelated."
            },
            {
              "id": "n1-unbearable-reading-distractor-2",
              "choice": {
                "kanji": "徒歩五分の部屋です。",
                "hiragana": "とほごふんのへやです。",
                "romaji": "toho gofun no heya desu.",
                "english": "A room five minutes away on foot."
              },
              "isCorrect": false,
              "feedback": "This is not the legal issue."
            }
          ]
        }
      ]
    }
  ]
}
