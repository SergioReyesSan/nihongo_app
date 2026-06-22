import type { Lesson } from '@/types/learning'

export const N4_04_Lesson: Lesson = {
  "id": "N4-04",
  "level": "N4",
  "title": "Apparel Shopping & Fitting Rooms (服屋での買い物)",
  "scenario": "A clothing store exchange where the learner asks to try items, compare sizes, and pay.",
  "canDoStatements": [
    "Ask to try clothing with ～てみます.",
    "Give simple size advice with ～ほうがいい."
  ],
  "culturalNotes": [
    "Staff may guide customers to fitting rooms and ask about size or color preferences."
  ],
  "grammarDetails": [
    {
      "pattern": "～てみます",
      "meaning": "Try doing something.",
      "example": {
        "kanji": "小さいサイズを試着してみます。",
        "hiragana": "ちいさいさいずをしちゃくしてみます。",
        "romaji": "chiisai saizu o shichaku shite mimasu.",
        "english": "I will try on the smaller size."
      }
    },
    {
      "pattern": "～ほうがいい",
      "meaning": "It is better to do or choose something.",
      "example": {
        "kanji": "色違いを見たほうがいいです。",
        "hiragana": "いろちがいをみたほうがいいです。",
        "romaji": "irochigai o mita ho ga ii desu.",
        "english": "It is better to look at another color."
      }
    }
  ],
  "grammarPoints": [
    "～てみます",
    "～ほうがいい"
  ],
  "vocabulary": [
    {
      "kanji": "試着",
      "hiragana": "しちゃく",
      "romaji": "shichaku",
      "english": "trying on clothes"
    },
    {
      "kanji": "サイズ",
      "hiragana": "さいず",
      "romaji": "saizu",
      "english": "size"
    },
    {
      "kanji": "大きい",
      "hiragana": "おおきい",
      "romaji": "okii",
      "english": "big"
    },
    {
      "kanji": "小さい",
      "hiragana": "ちいさい",
      "romaji": "chiisai",
      "english": "small"
    },
    {
      "kanji": "色違い",
      "hiragana": "いろちがい",
      "romaji": "irochigai",
      "english": "different color"
    },
    {
      "kanji": "会計",
      "hiragana": "かいけい",
      "romaji": "kaikei",
      "english": "checkout"
    }
  ],
  "practiceLines": [
    {
      "kanji": "小さいサイズを試着してみます。",
      "hiragana": "ちいさいさいずをしちゃくしてみます。",
      "romaji": "chiisai saizu o shichaku shite mimasu.",
      "english": "I will try on the smaller size."
    },
    {
      "kanji": "色違いを見たほうがいいです。",
      "hiragana": "いろちがいをみたほうがいいです。",
      "romaji": "irochigai o mita ho ga ii desu.",
      "english": "It is better to look at another color."
    },
    {
      "kanji": "会計をしてから出口へ行きます。",
      "hiragana": "かいけいをしてからでぐちへいきます。",
      "romaji": "kaikei o shite kara deguchi e ikimasu.",
      "english": "After paying, I go to the exit."
    }
  ],
  "activities": [
    {
      "id": "n4-breakfast-time-builder",
      "type": "sentence_builder",
      "prompt": "Build: When it is breakfast time, please bring your key.",
      "target": {
        "kanji": "朝食のときは鍵を持ってください。",
        "hiragana": "ちょうしょくのときはかぎをもってください。",
        "romaji": "choshoku no toki wa kagi o motte kudasai.",
        "english": "When it is breakfast time, please bring your key."
      },
      "tokens": [
        {
          "id": "n4-breakfast-time-1",
          "line": {
            "kanji": "朝食のときは",
            "hiragana": "ちょうしょくのときは",
            "romaji": "choshoku no toki wa",
            "english": "at breakfast time"
          }
        },
        {
          "id": "n4-breakfast-time-2",
          "line": {
            "kanji": "鍵を",
            "hiragana": "かぎを",
            "romaji": "kagi o",
            "english": "the key"
          }
        },
        {
          "id": "n4-breakfast-time-3",
          "line": {
            "kanji": "持ってください。",
            "hiragana": "もってください。",
            "romaji": "motte kudasai.",
            "english": "please bring"
          }
        },
        {
          "id": "n4-breakfast-time-x",
          "line": {
            "kanji": "鍵に",
            "hiragana": "かぎに",
            "romaji": "kagi ni",
            "english": "to the key"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-breakfast-time-1",
        "n4-breakfast-time-2",
        "n4-breakfast-time-3"
      ]
    },
    {
      "id": "n4-after-payment-builder",
      "type": "sentence_builder",
      "prompt": "Build: After paying, I go to the exit.",
      "target": {
        "kanji": "会計をしてから出口へ行きます。",
        "hiragana": "かいけいをしてからでぐちへいきます。",
        "romaji": "kaikei o shite kara deguchi e ikimasu.",
        "english": "After paying, I go to the exit."
      },
      "tokens": [
        {
          "id": "n4-after-payment-1",
          "line": {
            "kanji": "会計をしてから",
            "hiragana": "かいけいをしてから",
            "romaji": "kaikei o shite kara",
            "english": "after paying"
          }
        },
        {
          "id": "n4-after-payment-2",
          "line": {
            "kanji": "出口へ",
            "hiragana": "でぐちへ",
            "romaji": "deguchi e",
            "english": "to the exit"
          }
        },
        {
          "id": "n4-after-payment-3",
          "line": {
            "kanji": "行きます。",
            "hiragana": "いきます。",
            "romaji": "ikimasu.",
            "english": "go"
          }
        },
        {
          "id": "n4-after-payment-x",
          "line": {
            "kanji": "会計のときから",
            "hiragana": "かいけいのときから",
            "romaji": "kaikei no toki kara",
            "english": "from when paying"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-after-payment-1",
        "n4-after-payment-2",
        "n4-after-payment-3"
      ]
    },
    {
      "id": "n4-size-o-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for trying on a size.",
      "target": {
        "kanji": "このサイズを試着します。",
        "hiragana": "このさいずをしちゃくします。",
        "romaji": "kono saizu o shichaku shimasu.",
        "english": "I try on this size."
      },
      "beforeGap": {
        "kanji": "このサイズ",
        "hiragana": "このさいず",
        "romaji": "kono saizu",
        "english": "this size"
      },
      "afterGap": {
        "kanji": "試着します。",
        "hiragana": "しちゃくします。",
        "romaji": "shichaku shimasu.",
        "english": "try on"
      },
      "choices": [
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": true,
          "explanation": "を marks the item being tried on."
        },
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": false,
          "explanation": "に is tempting with size changes, but 試着する takes the item with を."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で would mark a method or place."
        }
      ]
    },
    {
      "id": "n4-color-ga-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for describing the available color.",
      "target": {
        "kanji": "色違いがあります。",
        "hiragana": "いろちがいがあります。",
        "romaji": "irochigai ga arimasu.",
        "english": "There is another color."
      },
      "beforeGap": {
        "kanji": "色違い",
        "hiragana": "いろちがい",
        "romaji": "irochigai",
        "english": "different color"
      },
      "afterGap": {
        "kanji": "あります。",
        "hiragana": "あります。",
        "romaji": "arimasu.",
        "english": "exists"
      },
      "choices": [
        {
          "particle": "が",
          "romaji": "ga",
          "isCorrect": true,
          "explanation": "が marks what exists with あります."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "あります does not take 色違い as a direct object."
        },
        {
          "particle": "で",
          "romaji": "de",
          "isCorrect": false,
          "explanation": "で does not mark the thing that exists."
        }
      ]
    },
    {
      "id": "n4-fitting-room-choice",
      "type": "multiple_choice",
      "prompt": "Choose the request for trying on clothes.",
      "listeningCue": {
        "kanji": "ご試着ですか。",
        "hiragana": "ごしちゃくですか。",
        "romaji": "goshichaku desu ka.",
        "english": "Would you like to try it on?"
      },
      "options": [
        {
          "id": "n4-fitting-room-choice-correct",
          "choice": {
            "kanji": "はい、試着してみます。",
            "hiragana": "はい、しちゃくしてみます。",
            "romaji": "hai, shichaku shite mimasu.",
            "english": "Yes, I will try it on."
          },
          "isCorrect": true,
          "feedback": "Correct. ～てみます means to try doing something."
        },
        {
          "id": "n4-fitting-room-choice-distractor-1",
          "choice": {
            "kanji": "はい、会計してみます。",
            "hiragana": "はい、かいけいしてみます。",
            "romaji": "hai, kaikei shite mimasu.",
            "english": "Yes, I will try paying."
          },
          "isCorrect": false,
          "feedback": "This changes the action to paying."
        },
        {
          "id": "n4-fitting-room-choice-distractor-2",
          "choice": {
            "kanji": "いいえ、大きいです。",
            "hiragana": "いいえ、おおきいです。",
            "romaji": "iie, okii desu.",
            "english": "No, it is big."
          },
          "isCorrect": false,
          "feedback": "This may be useful later but does not answer the try-on question."
        }
      ]
    },
    {
      "id": "n4-size-advice-choice",
      "type": "multiple_choice",
      "prompt": "Choose the advice for a shirt that is too big.",
      "listeningCue": {
        "kanji": "少し大きいです。",
        "hiragana": "すこしおおきいです。",
        "romaji": "sukoshi okii desu.",
        "english": "It is a little big."
      },
      "options": [
        {
          "id": "n4-size-advice-choice-correct",
          "choice": {
            "kanji": "小さいサイズのほうがいいです。",
            "hiragana": "ちいさいさいずのほうがいいです。",
            "romaji": "chiisai saizu no ho ga ii desu.",
            "english": "The smaller size is better."
          },
          "isCorrect": true,
          "feedback": "Correct. ～ほうがいい gives practical advice."
        },
        {
          "id": "n4-size-advice-choice-distractor-1",
          "choice": {
            "kanji": "大きいサイズのほうがいいです。",
            "hiragana": "おおきいさいずのほうがいいです。",
            "romaji": "okii saizu no ho ga ii desu.",
            "english": "The larger size is better."
          },
          "isCorrect": false,
          "feedback": "This recommends the opposite size."
        },
        {
          "id": "n4-size-advice-choice-distractor-2",
          "choice": {
            "kanji": "禁煙席のほうがいいです。",
            "hiragana": "きんえんせきのほうがいいです。",
            "romaji": "kinen seki no ho ga ii desu.",
            "english": "The non-smoking seat is better."
          },
          "isCorrect": false,
          "feedback": "This is the right pattern but the wrong topic."
        }
      ]
    }
  ]
}
