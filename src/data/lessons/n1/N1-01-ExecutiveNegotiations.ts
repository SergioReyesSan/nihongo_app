import type { Lesson } from '@/types/learning'

export const N1_01_Lesson: Lesson = {
  "id": "N1-01",
  "level": "N1",
  "title": "Diplomatic Executive Negotiations (商談・価格交渉)",
  "scenario": "High-stakes commercial negotiation where the learner preserves relationships while resisting bad terms.",
  "canDoStatements": [
    "Reject requests without direct negative wording.",
    "Offer concessions through conditional framing."
  ],
  "culturalNotes": [
    "Executive Japanese often protects the relationship while making the business constraint unmistakable."
  ],
  "grammarDetails": [
    {
      "pattern": "～まじき",
      "meaning": "Must not or unbecoming of.",
      "example": {
        "kanji": "責任者にあるまじき発言です。",
        "hiragana": "せきにんしゃにあるまじきはつげんです。",
        "romaji": "sekininsha ni aru majiki hatsugen desu.",
        "english": "It is a remark unbecoming of a responsible person."
      }
    },
    {
      "pattern": "～んばかりに",
      "meaning": "As if on the verge of.",
      "example": {
        "kanji": "相手は反論せんばかりに身を乗り出しました。",
        "hiragana": "あいてははんろんせんばかりにみをのりだしました。",
        "romaji": "aite wa hanron sen bakari ni mi o noridashimashita.",
        "english": "The other party leaned forward as if about to object."
      }
    }
  ],
  "grammarPoints": [
    "～まじき",
    "～んばかりに"
  ],
  "vocabulary": [
    {
      "kanji": "妥協案",
      "hiragana": "だきょうあん",
      "romaji": "dakyoan",
      "english": "compromise proposal"
    },
    {
      "kanji": "検討の余地",
      "hiragana": "けんとうのよち",
      "romaji": "kento no yochi",
      "english": "room for consideration"
    },
    {
      "kanji": "譲歩",
      "hiragana": "じょうほ",
      "romaji": "joho",
      "english": "concession"
    },
    {
      "kanji": "契約条項",
      "hiragana": "けいやくじょうこう",
      "romaji": "keiyaku joko",
      "english": "contract clause"
    },
    {
      "kanji": "懸念",
      "hiragana": "けねん",
      "romaji": "kenen",
      "english": "concern"
    },
    {
      "kanji": "難航",
      "hiragana": "なんこう",
      "romaji": "nanko",
      "english": "difficulty; deadlock"
    }
  ],
  "practiceLines": [
    {
      "kanji": "価格面では難航していますが、契約条項には合意の余地があります。",
      "hiragana": "かかくめんではなんこうしていますが、けいやくじょうこうにはごういのよちがあります。",
      "romaji": "kakaku men de wa nanko shite imasu ga, keiyaku joko ni wa goi no yochi ga arimasu.",
      "english": "Pricing is difficult, but there is room for agreement on contract terms."
    }
  ],
  "activities": [
    {
      "id": "n1-price-soft-reject-dialogue",
      "type": "dialogue_branch",
      "prompt": "Reject a pricing request without direct negative wording.",
      "openingNodeId": "n1-price-soft-reject-dialogue-opening",
      "nodes": [
        {
          "id": "n1-price-soft-reject-dialogue-opening",
          "speaker": "Client",
          "line": {
            "kanji": "この価格まで下げられますか。",
            "hiragana": "このかかくまでさげられますか。",
            "romaji": "kono kakaku made sageraremasu ka.",
            "english": "Can you lower it to this price?"
          },
          "choices": [
            {
              "id": "n1-price-soft-reject-dialogue-response-1",
              "response": {
                "kanji": "ご提案としては大変魅力的ですが、契約条項との調整が必要です。",
                "hiragana": "ごていあんとしてはたいへんみりょくてきですが、けいやくじょうこうとのちょうせいがひつようです。",
                "romaji": "goteian to shite wa taihen miryokuteki desu ga, keiyaku joko to no chosei ga hitsuyo desu.",
                "english": "Your proposal is very attractive, but adjustment with the contract terms is necessary."
              },
              "feedback": "Soft refusal without blunt negative words.",
              "nextNodeId": "n1-price-soft-reject-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-price-soft-reject-dialogue-response-2",
              "response": {
                "kanji": "それはできないので無理です。",
                "hiragana": "それはできないのでむりです。",
                "romaji": "sore wa dekinai node muri desu.",
                "english": "We cannot do that, so it is impossible."
              },
              "feedback": "This uses direct negative wording and damages negotiation tone.",
              "nextNodeId": "n1-price-soft-reject-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-price-soft-reject-dialogue-closing",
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
      "id": "n1-compromise-dialogue",
      "type": "dialogue_branch",
      "prompt": "Offer a compromise in executive negotiation.",
      "openingNodeId": "n1-compromise-dialogue-opening",
      "nodes": [
        {
          "id": "n1-compromise-dialogue-opening",
          "speaker": "Client",
          "line": {
            "kanji": "妥協案はありますか。",
            "hiragana": "だきょうあんはありますか。",
            "romaji": "dakyoan wa arimasu ka.",
            "english": "Do you have a compromise proposal?"
          },
          "choices": [
            {
              "id": "n1-compromise-dialogue-response-1",
              "response": {
                "kanji": "納期を調整することで譲歩の余地を検討できます。",
                "hiragana": "のうきをちょうせいすることでじょうほのよちをけんとうできます。",
                "romaji": "noki o chosei suru koto de joho no yochi o kento dekimasu.",
                "english": "By adjusting the delivery date, we can consider room for concession."
              },
              "feedback": "Diplomatic and concrete.",
              "nextNodeId": "n1-compromise-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-compromise-dialogue-response-2",
              "response": {
                "kanji": "譲歩まじき案です。",
                "hiragana": "じょうほまじきあんです。",
                "romaji": "joho majiki an desu.",
                "english": "It is a proposal that must not concede."
              },
              "feedback": "まじき attaches awkwardly here and sounds accusatory.",
              "nextNodeId": "n1-compromise-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-compromise-dialogue-closing",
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
      "id": "n1-concern-dialogue",
      "type": "dialogue_branch",
      "prompt": "Name a contractual concern carefully.",
      "openingNodeId": "n1-concern-dialogue-opening",
      "nodes": [
        {
          "id": "n1-concern-dialogue-opening",
          "speaker": "Partner",
          "line": {
            "kanji": "最大の懸念は何でしょうか。",
            "hiragana": "さいだいのけねんはなんでしょうか。",
            "romaji": "saidai no kenen wa nan desho ka.",
            "english": "What is the main concern?"
          },
          "choices": [
            {
              "id": "n1-concern-dialogue-response-1",
              "response": {
                "kanji": "免責事項の範囲が広すぎる点に懸念があります。",
                "hiragana": "めんせきじこうのはんいがひろすぎるてんにけねんがあります。",
                "romaji": "menseki jiko no hani ga hirosugiru ten ni kenen ga arimasu.",
                "english": "We are concerned that the scope of disclaimers is too broad."
              },
              "feedback": "Precise, analytical, and non-confrontational.",
              "nextNodeId": "n1-concern-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-concern-dialogue-response-2",
              "response": {
                "kanji": "懸念を難航します。",
                "hiragana": "けねんをなんこうします。",
                "romaji": "kenen o nanko shimasu.",
                "english": "We difficulty the concern."
              },
              "feedback": "難航する does not take 懸念 as a direct object.",
              "nextNodeId": "n1-concern-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-concern-dialogue-closing",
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
      "id": "n1-diplomatic-pressure-dialogue",
      "type": "dialogue_branch",
      "prompt": "Respond under negotiation pressure.",
      "openingNodeId": "n1-diplomatic-pressure-dialogue-opening",
      "nodes": [
        {
          "id": "n1-diplomatic-pressure-dialogue-opening",
          "speaker": "Client",
          "line": {
            "kanji": "本日中の回答が必要です。",
            "hiragana": "ほんじつちゅうのかいとうがひつようです。",
            "romaji": "honjitsuchu no kaito ga hitsuyo desu.",
            "english": "We need an answer by today."
          },
          "choices": [
            {
              "id": "n1-diplomatic-pressure-dialogue-response-1",
              "response": {
                "kanji": "責任ある判断のため、社内確認の時間を頂戴できますでしょうか。",
                "hiragana": "せきにんあるはんだんのため、しゃないかくにんのじかんをちょうだいできますでしょうか。",
                "romaji": "sekinin aru handan no tame, shanai kakunin no jikan o chodai dekimasu desho ka.",
                "english": "For a responsible decision, could we have time for internal confirmation?"
              },
              "feedback": "Firm but respectful delay request.",
              "nextNodeId": "n1-diplomatic-pressure-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-diplomatic-pressure-dialogue-response-2",
              "response": {
                "kanji": "本日中は難航んばかりです。",
                "hiragana": "ほんじつちゅうはなんこうんばかりです。",
                "romaji": "honjitsuchu wa nanko n bakari desu.",
                "english": "Today is as if difficulty is on the verge."
              },
              "feedback": "んばかりに is malformed here.",
              "nextNodeId": "n1-diplomatic-pressure-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-diplomatic-pressure-dialogue-closing",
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
      "id": "n1-penalty-loop-dialogue",
      "type": "dialogue_branch",
      "prompt": "Ask about a penalty loop clause.",
      "openingNodeId": "n1-penalty-loop-dialogue-opening",
      "nodes": [
        {
          "id": "n1-penalty-loop-dialogue-opening",
          "speaker": "Lawyer",
          "line": {
            "kanji": "違約金条項で気になる点はありますか。",
            "hiragana": "いやくきんじょうこうできになるてんはありますか。",
            "romaji": "iyakukin joko de ki ni naru ten wa arimasu ka.",
            "english": "Is there anything concerning in the penalty clause?"
          },
          "choices": [
            {
              "id": "n1-penalty-loop-dialogue-response-1",
              "response": {
                "kanji": "解除後も違約金が継続する構造に見えます。",
                "hiragana": "かいじょごもいやくきんがけいぞくするこうぞうにみえます。",
                "romaji": "kaijo go mo iyakukin ga keizoku suru kozo ni miemasu.",
                "english": "It appears structured so penalties continue even after termination."
              },
              "feedback": "Accurately identifies the loop risk.",
              "nextNodeId": "n1-penalty-loop-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-penalty-loop-dialogue-response-2",
              "response": {
                "kanji": "違約金を解除権に堪えません。",
                "hiragana": "いやくきんをかいじょけんにたえません。",
                "romaji": "iyakukin o kaijoken ni taemasen.",
                "english": "The penalty cannot bear the termination right."
              },
              "feedback": "The advanced words are combined incoherently.",
              "nextNodeId": "n1-penalty-loop-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-penalty-loop-dialogue-closing",
          "speaker": "Lawyer",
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
      "id": "n1-liability-dialogue",
      "type": "dialogue_branch",
      "prompt": "Clarify liability exposure.",
      "openingNodeId": "n1-liability-dialogue-opening",
      "nodes": [
        {
          "id": "n1-liability-dialogue-opening",
          "speaker": "Lawyer",
          "line": {
            "kanji": "損害賠償の上限を確認しましょう。",
            "hiragana": "そんがいばいしょうのじょうげんをかくにんしましょう。",
            "romaji": "songai baisho no jogen o kakunin shimasho.",
            "english": "Let us confirm the cap on damages."
          },
          "choices": [
            {
              "id": "n1-liability-dialogue-response-1",
              "response": {
                "kanji": "上限がない場合、リスクを再評価せざるを得ません。",
                "hiragana": "じょうげんがないばあい、りすくをさいひょうかせざるをえません。",
                "romaji": "jogen ga nai baai, risuku o saihyoka sezaru o emasen.",
                "english": "If there is no cap, we have no choice but to reassess the risk."
              },
              "feedback": "Advanced and precise risk framing.",
              "nextNodeId": "n1-liability-dialogue-closing",
              "scoreModifier": {
                "hearts": 0,
                "xp": 18
              }
            },
            {
              "id": "n1-liability-dialogue-response-2",
              "response": {
                "kanji": "損害賠償を余儀なくします。",
                "hiragana": "そんがいばいしょうをよぎなくします。",
                "romaji": "songai baisho o yoginaku shimasu.",
                "english": "We force damages."
              },
              "feedback": "を余儀なくされる needs a forced situation affecting the subject.",
              "nextNodeId": "n1-liability-dialogue-closing",
              "scoreModifier": {
                "hearts": -1,
                "xp": 0
              }
            }
          ]
        },
        {
          "id": "n1-liability-dialogue-closing",
          "speaker": "Lawyer",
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
      "id": "n1-price-clause-reading",
      "type": "reading_matrix",
      "prompt": "Identify the soft rejection strategy.",
      "passage": [
        {
          "kanji": "直接的な否定を避け、調整が必要だと述べることで関係を保つ。",
          "hiragana": "ちょくせつてきなひていをさけ、ちょうせいがひつようだとのべることでかんけいをたもつ。",
          "romaji": "chokusetsuteki na hitei o sake, chosei ga hitsuyo da to noberu koto de kankei o tamotsu.",
          "english": "Avoid direct denial and preserve the relationship by stating that adjustment is necessary."
        }
      ],
      "questions": [
        {
          "id": "n1-price-clause-reading-question",
          "line": {
            "kanji": "どの表現が適切ですか。",
            "hiragana": "どのひょうげんがてきせつですか。",
            "romaji": "dono hyogen ga tekisetsu desu ka.",
            "english": "Which expression is appropriate?"
          },
          "prompt": "Identify the soft rejection strategy.",
          "options": [
            {
              "id": "n1-price-clause-reading-correct",
              "choice": {
                "kanji": "調整が必要です。",
                "hiragana": "ちょうせいがひつようです。",
                "romaji": "chosei ga hitsuyo desu.",
                "english": "Adjustment is necessary."
              },
              "isCorrect": true,
              "feedback": "Correct; it avoids direct refusal."
            },
            {
              "id": "n1-price-clause-reading-distractor-1",
              "choice": {
                "kanji": "できません。",
                "hiragana": "できません。",
                "romaji": "dekimasen.",
                "english": "We cannot."
              },
              "isCorrect": false,
              "feedback": "This is direct denial."
            },
            {
              "id": "n1-price-clause-reading-distractor-2",
              "choice": {
                "kanji": "ダメです。",
                "hiragana": "だめです。",
                "romaji": "dame desu.",
                "english": "No good."
              },
              "isCorrect": false,
              "feedback": "This is too blunt for executive negotiation."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-compromise-reading",
      "type": "reading_matrix",
      "prompt": "Find the room for concession.",
      "passage": [
        {
          "kanji": "納期の調整により、価格面で譲歩の余地が生じる。",
          "hiragana": "のうきのちょうせいにより、かかくめんでじょうほのよちがしょうじる。",
          "romaji": "noki no chosei ni yori, kakaku men de joho no yochi ga shojiru.",
          "english": "Adjusting the delivery date creates room for price concessions."
        }
      ],
      "questions": [
        {
          "id": "n1-compromise-reading-question",
          "line": {
            "kanji": "何により譲歩の余地が生じますか。",
            "hiragana": "なにによりじょうほのよちがしょうじますか。",
            "romaji": "nani ni yori joho no yochi ga shojimasu ka.",
            "english": "What creates room for concession?"
          },
          "prompt": "Find the room for concession.",
          "options": [
            {
              "id": "n1-compromise-reading-correct",
              "choice": {
                "kanji": "納期の調整です。",
                "hiragana": "のうきのちょうせいです。",
                "romaji": "noki no chosei desu.",
                "english": "Adjusting the delivery date."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-compromise-reading-distractor-1",
              "choice": {
                "kanji": "免責事項の削除です。",
                "hiragana": "めんせきじこうのさくじょです。",
                "romaji": "menseki jiko no sakujo desu.",
                "english": "Deleting the disclaimer."
              },
              "isCorrect": false,
              "feedback": "This is not stated."
            },
            {
              "id": "n1-compromise-reading-distractor-2",
              "choice": {
                "kanji": "違約金の継続です。",
                "hiragana": "いやくきんのけいぞくです。",
                "romaji": "iyakukin no keizoku desu.",
                "english": "Continuing the penalty."
              },
              "isCorrect": false,
              "feedback": "This is a contract risk, not the concession trigger."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-disclaimer-reading",
      "type": "reading_matrix",
      "prompt": "Identify the disclaimer risk.",
      "passage": [
        {
          "kanji": "免責事項が広範すぎる場合、損害賠償の請求が制限されるおそれがある。",
          "hiragana": "めんせきじこうがこうはんすぎるばあい、そんがいばいしょうのせいきゅうがせいげんされるおそれがある。",
          "romaji": "menseki jiko ga kohan sugiru baai, songai baisho no seikyu ga seigen sareru osore ga aru.",
          "english": "If disclaimers are too broad, claims for damages may be restricted."
        }
      ],
      "questions": [
        {
          "id": "n1-disclaimer-reading-question",
          "line": {
            "kanji": "何が制限されるおそれがありますか。",
            "hiragana": "なにがせいげんされるおそれがありますか。",
            "romaji": "nani ga seigen sareru osore ga arimasu ka.",
            "english": "What may be restricted?"
          },
          "prompt": "Identify the disclaimer risk.",
          "options": [
            {
              "id": "n1-disclaimer-reading-correct",
              "choice": {
                "kanji": "損害賠償の請求です。",
                "hiragana": "そんがいばいしょうのせいきゅうです。",
                "romaji": "songai baisho no seikyu desu.",
                "english": "Claims for damages."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-disclaimer-reading-distractor-1",
              "choice": {
                "kanji": "名刺交換です。",
                "hiragana": "めいしこうかんです。",
                "romaji": "meishi kokan desu.",
                "english": "Business-card exchange."
              },
              "isCorrect": false,
              "feedback": "This is unrelated."
            },
            {
              "id": "n1-disclaimer-reading-distractor-2",
              "choice": {
                "kanji": "納期の調整です。",
                "hiragana": "のうきのちょうせいです。",
                "romaji": "noki no chosei desu.",
                "english": "Delivery-date adjustment."
              },
              "isCorrect": false,
              "feedback": "This is not the stated restriction."
            }
          ]
        }
      ]
    },
    {
      "id": "n1-penalty-reading",
      "type": "reading_matrix",
      "prompt": "Spot the penalty loop.",
      "passage": [
        {
          "kanji": "契約終了後も違約金が発生し続ける場合、実質的な解除権が損なわれる。",
          "hiragana": "けいやくしゅうりょうごもいやくきんがはっせいしつづけるばあい、じっしつてきなかいじょけんがそこなわれる。",
          "romaji": "keiyaku shuryo go mo iyakukin ga hassei shitsuzukeru baai, jisshitsuteki na kaijoken ga sokonawareru.",
          "english": "If penalties continue after contract termination, the practical termination right is impaired."
        }
      ],
      "questions": [
        {
          "id": "n1-penalty-reading-question",
          "line": {
            "kanji": "何が損なわれますか。",
            "hiragana": "なにがそこなわれますか。",
            "romaji": "nani ga sokonawaremasu ka.",
            "english": "What is impaired?"
          },
          "prompt": "Spot the penalty loop.",
          "options": [
            {
              "id": "n1-penalty-reading-correct",
              "choice": {
                "kanji": "実質的な解除権です。",
                "hiragana": "じっしつてきなかいじょけんです。",
                "romaji": "jisshitsuteki na kaijoken desu.",
                "english": "The practical termination right."
              },
              "isCorrect": true,
              "feedback": "Correct."
            },
            {
              "id": "n1-penalty-reading-distractor-1",
              "choice": {
                "kanji": "朝食の権利です。",
                "hiragana": "ちょうしょくのけんりです。",
                "romaji": "choshoku no kenri desu.",
                "english": "The right to breakfast."
              },
              "isCorrect": false,
              "feedback": "This is unrelated to the contract clause."
            },
            {
              "id": "n1-penalty-reading-distractor-2",
              "choice": {
                "kanji": "名刺の順番です。",
                "hiragana": "めいしのじゅんばんです。",
                "romaji": "meishi no junban desu.",
                "english": "The business-card order."
              },
              "isCorrect": false,
              "feedback": "This is not in the clause."
            }
          ]
        }
      ]
    }
  ]
}
