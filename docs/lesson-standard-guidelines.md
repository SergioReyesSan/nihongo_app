# Lesson Authoring Guidelines (YAML Standard)

This document defines the new standard for creating, editing, and validating Japanese lessons in Nihongo Flow. All lessons are written in YAML format and automatically compiled to TypeScript and JSON at build time.

## File Location and Naming

Place all new lessons inside the directory of the corresponding JLPT level:
```text
src/data/lessons/<level>/<LessonId>-<DescriptiveName>.yaml
```
- `<level>` must be one of: `n5`, `n4`, `n3`, `n2`, `n1`
- `<LessonId>` must match the pattern `<Level>-<Number>`, e.g., `N5-01`
- File name example: `src/data/lessons/n5/N5-01-SelfIntroductions.yaml`

---

## Lesson Schema Reference

Each lesson YAML file must include the following keys:

| Property | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier (e.g. `N5-01`) |
| `level` | `string` | JLPT Level (`N5`, `N4`, `N3`, `N2`, or `N1`) |
| `title` | `string` | Title of the lesson (e.g., `Self-Introductions (自己紹介)`) |
| `scenario` | `string` | Context description for the learner |
| `canDoStatements` | `string[]` | What the student learns to do |
| `culturalNotes` | `string[]` | Optional cultural context or etiquette rules |
| `grammarPoints` | `string[]` | Summary list of grammar markers / patterns |
| `grammarDetails` | `array` | List of grammar explanations (see below) |
| `vocabulary` | `array` | List of vocabulary items (see below) |
| `practiceLines` | `array` | Optional list of dialogue examples / expressions |
| `activities` | `array` | Interactive activities for the lesson (see below) |

---

## 4-Tier Language Matrix (`MatrixLine`)

All Japanese language representation in the curriculum must include exactly four properties. **No placeholders or empty strings are allowed.**

```yaml
kanji: "日本語は楽しいです。"
hiragana: "にほんごはたのしいです。"
romaji: "nihongo wa tanoshii desu."
english: "Japanese is fun."
```

This applies to vocabulary entries, practice lines, activity targets, tokens, distractors, dialogue lines, and reading passages.

---

## Activity Schema and Types

Every activity requires `id`, `type`, and `prompt`.

### 1. Multiple Choice (`multiple_choice`)
Tests reading or listening comprehension.
```yaml
id: n5-01-choice
type: multiple_choice
prompt: "Choose the correct sentence."
listeningCue: # Optional audio cue representation
  kanji: "私は学生です。"
  hiragana: "わたしはがくせいです。"
  romaji: "watashi wa gakusei desu."
  english: "I am a student."
options:
  - id: choice-correct
    choice:
      kanji: "私は学生です。"
      hiragana: "わたしはがくせいです。"
      romaji: "watashi wa gakusei desu."
      english: "I am a student."
    isCorrect: true
    feedback: "Correct! は marks the topic."
  - id: choice-distractor
    choice:
      kanji: "私も会社員です。"
      hiragana: "わたしもかいしゃいんです。"
      romaji: "watashi mo kaishain desu."
      english: "I am also a company employee."
    isCorrect: false
    feedback: "も means 'also' and the role is incorrect."
```

### 2. Sentence Builder (`sentence_builder`)
Constructs a target sentence by picking shuffled tokens.
```yaml
id: n5-01-builder
type: sentence_builder
prompt: "Build_  I am a student."
target:
  kanji: "私は学生です。"
  hiragana: "わたしはがくせいです。"
  romaji: "watashi wa gakusei desu."
  english: "I am a student."
tokens:
  - id: token-1
    line: { kanji: "私は", hiragana: "わたしは", romaji: "watashi wa", english: "I am" }
  - id: token-2
    line: { kanji: "学生", hiragana: "がくせい", romaji: "gakusei", english: "student" }
  - id: token-3
    line: { kanji: "です。", hiragana: "です。", romaji: "desu.", english: "am" }
solutionTokenIds:
  - token-1
  - token-2
  - token-3
feedback: "Great job!"
```

### 3. Particle Sniper (`particle_sniper`)
Tests grammar particle selection inside an active sentence.
```yaml
id: n5-01-sniper
type: particle_sniper
prompt: "Select the missing particle."
target:
  kanji: "私は学生です。"
  hiragana: "わたしはがくせいです。"
  romaji: "watashi wa gakusei desu."
  english: "I am a student."
beforeGap: { kanji: "私", hiragana: "わたし", romaji: "watashi", english: "I" }
afterGap: { kanji: "学生です。", hiragana: "がくせいです。", romaji: "gakusei desu.", english: "am a student" }
choices:
  - id: choice-1
    particle: "は"
    romaji: "wa"
    isCorrect: true
    explanation: "Correct! は marks the topic."
    feedback: "Correct!"
  - id: choice-2
    particle: "が"
    romaji: "ga"
    isCorrect: false
    explanation: "が marks the identifier or subject, which is not appropriate here."
    feedback: "Not quite."
```

### 4. Dialogue Branching (`dialogue_branch`)
A state-machine powered conversation path.
```yaml
id: n5-01-dialogue
type: dialogue_branch
prompt: "Greet the customer politely."
openingNodeId: node-start
nodes:
  - id: node-start
    speaker: "Clerk"
    line: { kanji: "いらっしゃいませ。", hiragana: "いらっしゃいませ。", romaji: "irasshaimase.", english: "Welcome." }
    choices:
      - id: choice-polite
        response: { kanji: "こんにちは。", hiragana: "こんにちは。", romaji: "konnichiwa.", english: "Hello." }
        feedback: "Polite greeting."
        nextNodeId: node-end
        scoreModifier: { hearts: 0, xp: 10 }
  - id: node-end
    speaker: "Clerk"
    line: { kanji: "どうぞ。", hiragana: "どうぞ。", romaji: "dozo.", english: "Please come in." }
    choices: [] # Terminal node
```

### 5. Reading Matrix (`reading_matrix`)
A multi-layered passage text accompanied by comprehension questions.
```yaml
id: n5-01-reading
type: reading_matrix
prompt: "Read the passage and answer the question."
passage:
  - kanji: "私は学生です。"
    hiragana: "わたしはがくせいです。"
    romaji: "watashi wa gakusei desu."
    english: "I am a student."
questions:
  - id: read-q1
    prompt: "What is the speaker's role?"
    line: { kanji: "この人は何ですか。", hiragana: "このひとはなんですか。", romaji: "kono hito wa nan desu ka.", english: "What is this person?" }
    options:
      - id: opt-student
        choice: { kanji: "学生", hiragana: "がくせい", romaji: "gakusei", english: "student" }
        isCorrect: true
        feedback: "Correct."
        - id: opt-teacher
          choice: { kanji: "先生", hiragana: "せんせい", romaji: "sensei", english: "teacher" }
          isCorrect: false
          feedback: "Incorrect."
```

## Minimum Content Requirements

To ensure a high-quality learning experience and sufficient practice, every lesson must meet the following minimum content thresholds:

- **`practiceLines`**: At least 10 entries.
- **`activities`**: At least 10 entries.

Lessons that do not meet these thresholds will fail the curriculum validation process.

---

## YAML Syntax Safety

To prevent `YAMLParseError`, text content within YAML fields (such as `prompt`, `feedback`, or `explanation`) should not contain the characters `:` (colon) or `-` (hyphen).

### Commas and Special Characters
Any text string containing a comma (`,`) must be enclosed in double quotes (`"..."`) to prevent parsing issues. Alternatively, avoid using commas and use an underscore (`_`) or another safe separator.

- **Bad:** `location: Shinagawa City, Tokyo`
- **Good:** `location: "Shinagawa City, Tokyo"`
- **Good:** `location: Shinagawa_City_Tokyo`

### Highlighting and Emphasis

Instead of using quotes (`""` or `''`) to highlight specific words or terms within a text field, use parentheses `()` to ensure YAML compatibility and visual clarity.

- **Bad:** `feedback: "Incorrect. 'Pan' is the object."`
- **Good:** `feedback: "Incorrect. (Pan) is the object."`


---

## Verification and Compilation

The build pipeline automatically hooks the compilation. However, you can compile and validate manually at any time by running:
```bash
npm run validate:curriculum
```
This command parses all YAML files, compiles them, and runs curriculum-level validators.
