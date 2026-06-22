import type { Lesson } from '@/types/learning'

export const N5_01_Lesson: Lesson = {
  "id": "N5-01",
  "level": "N5",
  "title": "Self-Introductions (自己紹介)",
  "scenario": "A first classroom or workplace introduction where the learner gives a simple identity statement.",
  "canDoStatements": [
    "Say your role using ～は～です.",
    "Recognize ～も when another person shares the same role."
  ],
  "culturalNotes": [
    "Short self-introductions often close with よろしく."
  ],
  "grammarDetails": [
    {
      "pattern": "～は～です",
      "meaning": "Marks the topic and identifies it politely.",
      "example": {
        "kanji": "私は学生です。",
        "hiragana": "わたしはがくせいです。",
        "romaji": "watashi wa gakusei desu.",
        "english": "I am a student."
      }
    },
    {
      "pattern": "～も",
      "meaning": "Adds “also” to show shared information.",
      "example": {
        "kanji": "私も学生です。",
        "hiragana": "わたしもがくせいです。",
        "romaji": "watashi mo gakusei desu.",
        "english": "I am also a student."
      }
    }
  ],
  "grammarPoints": [
    "～は～です",
    "～も"
  ],
  "vocabulary": [
    {
      "kanji": "私",
      "hiragana": "わたし",
      "romaji": "watashi",
      "english": "I; me"
    },
    {
      "kanji": "名前",
      "hiragana": "なまえ",
      "romaji": "namae",
      "english": "name"
    },
    {
      "kanji": "出身",
      "hiragana": "しゅっしん",
      "romaji": "shusshin",
      "english": "hometown; origin"
    },
    {
      "kanji": "会社員",
      "hiragana": "かいしゃいん",
      "romaji": "kaishain",
      "english": "company employee"
    },
    {
      "kanji": "学生",
      "hiragana": "がくせい",
      "romaji": "gakusei",
      "english": "student"
    },
    {
      "kanji": "よろしく",
      "hiragana": "よろしく",
      "romaji": "yoroshiku",
      "english": "nice to meet you"
    }
  ],
  "practiceLines": [
    {
      "kanji": "私の名前はアナです。",
      "hiragana": "わたしのなまえはあなです。",
      "romaji": "watashi no namae wa Ana desu.",
      "english": "My name is Ana."
    },
    {
      "kanji": "出身はメキシコです。",
      "hiragana": "しゅっしんはめきしこです。",
      "romaji": "shusshin wa Mekishiko desu.",
      "english": "My hometown is Mexico."
    }
  ],
  "activities": [
    {
      "id": "n5-01-international-student-builder",
      "type": "sentence_builder",
      "prompt": "I am an international student.",
      "target": {
        "kanji": "私は留学生です。",
        "hiragana": "わたしはりゅうがくせいです。",
        "romaji": "watashi wa ryugakusei desu.",
        "english": "I am an international student."
      },
      "tokens": [
        {
          "id": "topic-watashi-wa",
          "line": {
            "kanji": "私は",
            "hiragana": "わたしは",
            "romaji": "watashi wa",
            "english": "I am"
          }
        },
        {
          "id": "international-student",
          "line": {
            "kanji": "留学生",
            "hiragana": "りゅうがくせい",
            "romaji": "ryugakusei",
            "english": "international student"
          }
        },
        {
          "id": "polite-copula",
          "line": {
            "kanji": "です。",
            "hiragana": "です。",
            "romaji": "desu.",
            "english": "am"
          }
        },
        {
          "id": "also-student",
          "line": {
            "kanji": "学生も",
            "hiragana": "がくせいも",
            "romaji": "gakusei mo",
            "english": "student also"
          }
        }
      ],
      "solutionTokenIds": [
        "topic-watashi-wa",
        "international-student",
        "polite-copula"
      ]
    },
    {
      "id": "n5-01-role-student-choice",
      "type": "multiple_choice",
      "prompt": "Choose the sentence that says “I am a student.”",
      "listeningCue": {
        "kanji": "私は学生です。",
        "hiragana": "わたしはがくせいです。",
        "romaji": "watashi wa gakusei desu.",
        "english": "I am a student."
      },
      "options": [
        {
          "id": "n5-01-role-student-choice-correct",
          "choice": {
            "kanji": "私は学生です。",
            "hiragana": "わたしはがくせいです。",
            "romaji": "watashi wa gakusei desu.",
            "english": "I am a student."
          },
          "isCorrect": true,
          "feedback": "Correct. は marks 私 as the topic, and 学生です identifies the role politely."
        },
        {
          "id": "n5-01-role-student-choice-distractor-1",
          "choice": {
            "kanji": "私も会社員です。",
            "hiragana": "わたしもかいしゃいんです。",
            "romaji": "watashi mo kaishain desu.",
            "english": "I am also a company employee."
          },
          "isCorrect": false,
          "feedback": "も means also, and 会社員 changes the role."
        },
        {
          "id": "n5-01-role-student-choice-distractor-2",
          "choice": {
            "kanji": "名前は学生です。",
            "hiragana": "なまえはがくせいです。",
            "romaji": "namae wa gakusei desu.",
            "english": "The name is student."
          },
          "isCorrect": false,
          "feedback": "名前 is name, so this mixes the topic with the role."
        }
      ]
    },
    {
      "id": "n5-01-also-role-choice",
      "type": "multiple_choice",
      "prompt": "Choose the sentence that naturally says “I am also from Mexico.”",
      "listeningCue": {
        "kanji": "私もメキシコ出身です。",
        "hiragana": "わたしもめきしこしゅっしんです。",
        "romaji": "watashi mo Mekishiko shusshin desu.",
        "english": "I am also from Mexico."
      },
      "options": [
        {
          "id": "n5-01-also-role-choice-correct",
          "choice": {
            "kanji": "私もメキシコ出身です。",
            "hiragana": "わたしもめきしこしゅっしんです。",
            "romaji": "watashi mo Mekishiko shusshin desu.",
            "english": "I am also from Mexico."
          },
          "isCorrect": true,
          "feedback": "Correct. も replaces は when adding “also” to the topic."
        },
        {
          "id": "n5-01-also-role-choice-distractor-1",
          "choice": {
            "kanji": "私はメキシコも出身です。",
            "hiragana": "わたしはめきしこもしゅっしんです。",
            "romaji": "watashi wa Mekishiko mo shusshin desu.",
            "english": "I am Mexico also from."
          },
          "isCorrect": false,
          "feedback": "Putting も after メキシコ sounds like Mexico is the added item, not the speaker."
        },
        {
          "id": "n5-01-also-role-choice-distractor-2",
          "choice": {
            "kanji": "私の名前もメキシコです。",
            "hiragana": "わたしのなまえもめきしこです。",
            "romaji": "watashi no namae mo Mekishiko desu.",
            "english": "My name is also Mexico."
          },
          "isCorrect": false,
          "feedback": "This uses 名前, so it talks about a name rather than origin."
        }
      ]
    },
    {
      "id": "n5-01-name-ana-builder",
      "type": "sentence_builder",
      "prompt": "Build “My name is Ana.”",
      "target": {
        "kanji": "私の名前はアナです。",
        "hiragana": "わたしのなまえはあなです。",
        "romaji": "watashi no namae wa Ana desu.",
        "english": "My name is Ana."
      },
      "tokens": [
        {
          "id": "n5-01-name-watashi-no",
          "line": {
            "kanji": "私の",
            "hiragana": "わたしの",
            "romaji": "watashi no",
            "english": "my"
          }
        },
        {
          "id": "n5-01-name-namae-wa",
          "line": {
            "kanji": "名前は",
            "hiragana": "なまえは",
            "romaji": "namae wa",
            "english": "name is"
          }
        },
        {
          "id": "n5-01-name-ana-desu",
          "line": {
            "kanji": "アナです。",
            "hiragana": "あなです。",
            "romaji": "Ana desu.",
            "english": "Ana."
          }
        },
        {
          "id": "n5-01-name-mo-distractor",
          "line": {
            "kanji": "名前も",
            "hiragana": "なまえも",
            "romaji": "namae mo",
            "english": "name also"
          }
        }
      ],
      "solutionTokenIds": [
        "n5-01-name-watashi-no",
        "n5-01-name-namae-wa",
        "n5-01-name-ana-desu"
      ]
    }
  ]
}
