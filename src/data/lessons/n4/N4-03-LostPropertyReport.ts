import type { Lesson } from '@/types/learning'

export const N4_03_Lesson: Lesson = {
  "id": "N4-03",
  "level": "N4",
  "title": "Reporting Lost Property at Stations (駅の忘れ物センター)",
  "scenario": "A lost-property counter where the learner describes a wallet, bag, color, train line, and state of loss.",
  "canDoStatements": [
    "Report an unfortunate completed action.",
    "Describe the state and location of a lost item."
  ],
  "culturalNotes": [
    "Detailed color, shape, and route information helps station staff search efficiently."
  ],
  "grammarDetails": [
    {
      "pattern": "～てしまいました",
      "meaning": "Expresses regrettable completion.",
      "example": {
        "kanji": "黒い財布を電車に置き忘れてしまいました。",
        "hiragana": "くろいさいふをでんしゃにおきわすれてしまいました。",
        "romaji": "kuroi saifu o densha ni okiwasurete shimaimashita.",
        "english": "I unfortunately left my black wallet on the train."
      }
    },
    {
      "pattern": "～ています",
      "meaning": "Describes an ongoing state.",
      "example": {
        "kanji": "財布は黒い袋に入っています。",
        "hiragana": "さいふはくろいふくろにはいっています。",
        "romaji": "saifu wa kuroi fukuro ni haitte imasu.",
        "english": "The wallet is inside a black bag."
      }
    }
  ],
  "grammarPoints": [
    "～てしまいました",
    "～ています"
  ],
  "vocabulary": [
    {
      "kanji": "忘れ物",
      "hiragana": "わすれもの",
      "romaji": "wasuremono",
      "english": "lost item"
    },
    {
      "kanji": "財布",
      "hiragana": "さいふ",
      "romaji": "saifu",
      "english": "wallet"
    },
    {
      "kanji": "色",
      "hiragana": "いろ",
      "romaji": "iro",
      "english": "color"
    },
    {
      "kanji": "形",
      "hiragana": "かたち",
      "romaji": "katachi",
      "english": "shape"
    },
    {
      "kanji": "置き忘れる",
      "hiragana": "おきわすれる",
      "romaji": "okiwasureru",
      "english": "leave behind"
    },
    {
      "kanji": "路線",
      "hiragana": "ろせん",
      "romaji": "rosen",
      "english": "train line"
    }
  ],
  "practiceLines": [
    {
      "kanji": "黒い財布を電車に置き忘れてしまいました。",
      "hiragana": "くろいさいふをでんしゃにおきわすれてしまいました。",
      "romaji": "kuroi saifu o densha ni okiwasurete shimaimashita.",
      "english": "I unfortunately left my black wallet on the train."
    }
  ],
  "activities": [
    {
      "id": "n4-try-size-builder",
      "type": "sentence_builder",
      "prompt": "Build: I will try on the smaller size.",
      "target": {
        "kanji": "小さいサイズを試着してみます。",
        "hiragana": "ちいさいさいずをしちゃくしてみます。",
        "romaji": "chiisai saizu o shichaku shite mimasu.",
        "english": "I will try on the smaller size."
      },
      "tokens": [
        {
          "id": "n4-try-size-1",
          "line": {
            "kanji": "小さいサイズを",
            "hiragana": "ちいさいさいずを",
            "romaji": "chiisai saizu o",
            "english": "the smaller size"
          }
        },
        {
          "id": "n4-try-size-2",
          "line": {
            "kanji": "試着して",
            "hiragana": "しちゃくして",
            "romaji": "shichaku shite",
            "english": "try on"
          }
        },
        {
          "id": "n4-try-size-3",
          "line": {
            "kanji": "みます。",
            "hiragana": "みます。",
            "romaji": "mimasu.",
            "english": "try doing"
          }
        },
        {
          "id": "n4-try-size-x",
          "line": {
            "kanji": "試着しています。",
            "hiragana": "しちゃくしています。",
            "romaji": "shichaku shite imasu.",
            "english": "am trying on"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-try-size-1",
        "n4-try-size-2",
        "n4-try-size-3"
      ]
    },
    {
      "id": "n4-better-color-builder",
      "type": "sentence_builder",
      "prompt": "Build: It is better to look at another color.",
      "target": {
        "kanji": "色違いを見たほうがいいです。",
        "hiragana": "いろちがいをみたほうがいいです。",
        "romaji": "irochigai o mita ho ga ii desu.",
        "english": "It is better to look at another color."
      },
      "tokens": [
        {
          "id": "n4-better-color-1",
          "line": {
            "kanji": "色違いを",
            "hiragana": "いろちがいを",
            "romaji": "irochigai o",
            "english": "another color"
          }
        },
        {
          "id": "n4-better-color-2",
          "line": {
            "kanji": "見たほうが",
            "hiragana": "みたほうが",
            "romaji": "mita ho ga",
            "english": "looking is better"
          }
        },
        {
          "id": "n4-better-color-3",
          "line": {
            "kanji": "いいです。",
            "hiragana": "いいです。",
            "romaji": "ii desu.",
            "english": "is good"
          }
        },
        {
          "id": "n4-better-color-x",
          "line": {
            "kanji": "見るときが",
            "hiragana": "みるときが",
            "romaji": "miru toki ga",
            "english": "when looking"
          }
        }
      ],
      "solutionTokenIds": [
        "n4-better-color-1",
        "n4-better-color-2",
        "n4-better-color-3"
      ]
    },
    {
      "id": "n4-wallet-ni-particle",
      "type": "particle_sniper",
      "prompt": "Choose the particle for where something was left.",
      "target": {
        "kanji": "財布を電車に置き忘れました。",
        "hiragana": "さいふをでんしゃにおきわすれました。",
        "romaji": "saifu o densha ni okiwasuremashita.",
        "english": "I left my wallet on the train."
      },
      "beforeGap": {
        "kanji": "電車",
        "hiragana": "でんしゃ",
        "romaji": "densha",
        "english": "train"
      },
      "afterGap": {
        "kanji": "置き忘れました。",
        "hiragana": "おきわすれました。",
        "romaji": "okiwasuremashita.",
        "english": "left behind"
      },
      "choices": [
        {
          "particle": "に",
          "romaji": "ni",
          "isCorrect": true,
          "explanation": "に marks where the wallet ended up being left."
        },
        {
          "particle": "を",
          "romaji": "o",
          "isCorrect": false,
          "explanation": "財布 already takes を as the object."
        },
        {
          "particle": "から",
          "romaji": "kara",
          "isCorrect": false,
          "explanation": "から marks a source, not the place where it remains."
        }
      ]
    },
    {
      "id": "n4-lost-property-choice",
      "type": "multiple_choice",
      "prompt": "Choose the line that reports a regrettable lost item.",
      "listeningCue": {
        "kanji": "どうしましたか。",
        "hiragana": "どうしましたか。",
        "romaji": "do shimashita ka.",
        "english": "What happened?"
      },
      "options": [
        {
          "id": "n4-lost-property-choice-correct",
          "choice": {
            "kanji": "財布を置き忘れてしまいました。",
            "hiragana": "さいふをおきわすれてしまいました。",
            "romaji": "saifu o okiwasurete shimaimashita.",
            "english": "I unfortunately left my wallet behind."
          },
          "isCorrect": true,
          "feedback": "Correct. ～てしまいました expresses the regrettable completion."
        },
        {
          "id": "n4-lost-property-choice-distractor-1",
          "choice": {
            "kanji": "財布を置き忘れたいです。",
            "hiragana": "さいふをおきわすれたいです。",
            "romaji": "saifu o okiwasuretai desu.",
            "english": "I want to leave my wallet behind."
          },
          "isCorrect": false,
          "feedback": "たいです makes it sound intentional."
        },
        {
          "id": "n4-lost-property-choice-distractor-2",
          "choice": {
            "kanji": "財布を置いています。",
            "hiragana": "さいふをおいています。",
            "romaji": "saifu o oite imasu.",
            "english": "I am putting the wallet down."
          },
          "isCorrect": false,
          "feedback": "This misses the lost-property nuance."
        }
      ]
    }
  ]
}
