# Lesson Design Reference

Use this guide whenever creating, editing, reviewing, or validating curriculum lessons for Nihongo Flow.

## Core Rule

Each lesson must be fully isolated in one file under its JLPT level folder:

```text
src/data/lessons/<level>/<LessonId>-<DescriptiveName>.ts
```

A lesson file owns everything related to that lesson:

- Lesson identity: `id`, `level`, `title`
- Learning context: `scenario`, `canDoStatements`, `culturalNotes`
- Grammar: `grammarDetails`, `grammarPoints`
- Language content: `vocabulary`, `practiceLines`
- Practice content: every `activities` item for that lesson

Do not place lesson-specific content in shared modules. Level folders should only contain lesson files and `index.ts` files that export ordered lesson arrays.

## Folder Pattern

```text
src/data/lessons/
  index.ts
  n5/
    index.ts
    N5-01-SelfIntroductions.ts
    N5-02-CheckoutExchange.ts
  n4/
    index.ts
    N4-01-TableReservations.ts
```

Root exports:

```typescript
// src/data/lessons/index.ts
export { n1Lessons } from './n1'
export { n2Lessons } from './n2'
export { n3Lessons } from './n3'
export { n4Lessons } from './n4'
export { n5Lessons } from './n5'
```

Level exports:

```typescript
// src/data/lessons/n5/index.ts
import { N5_01_Lesson } from './N5-01-SelfIntroductions'
import type { Lesson } from '@/types/learning'

export const n5Lessons: Lesson[] = [
  N5_01_Lesson,
]

export { N5_01_Lesson } from './N5-01-SelfIntroductions'
```

## Lesson File Template

```typescript
import type { Lesson } from '@/types/learning'

export const N5_01_Lesson: Lesson = {
  id: 'N5-01',
  level: 'N5',
  title: 'Self-Introductions (自己紹介)',
  scenario: 'A realistic one-sentence description of the learner situation.',
  canDoStatements: [
    'State what the learner can do after the lesson.',
    'Keep each statement measurable and scenario-specific.',
  ],
  culturalNotes: [
    'Explain a real usage or etiquette detail connected to the lesson.',
  ],
  grammarDetails: [
    {
      pattern: '～は～です',
      meaning: 'Marks the topic and identifies it politely.',
      example: {
        kanji: '私は学生です。',
        hiragana: 'わたしはがくせいです。',
        romaji: 'watashi wa gakusei desu.',
        english: 'I am a student.',
      },
    },
  ],
  grammarPoints: ['～は～です'],
  vocabulary: [
    {
      kanji: '学生',
      hiragana: 'がくせい',
      romaji: 'gakusei',
      english: 'student',
    },
  ],
  practiceLines: [
    {
      kanji: '私は学生です。',
      hiragana: 'わたしはがくせいです。',
      romaji: 'watashi wa gakusei desu.',
      english: 'I am a student.',
    },
  ],
  activities: [
    {
      id: 'n5-01-student-choice',
      type: 'multiple_choice',
      prompt: 'Choose the sentence that says “I am a student.”',
      options: [
        {
          id: 'student-correct',
          choice: {
            kanji: '私は学生です。',
            hiragana: 'わたしはがくせいです。',
            romaji: 'watashi wa gakusei desu.',
            english: 'I am a student.',
          },
          isCorrect: true,
          feedback: 'Correct. は marks 私 as the topic, and 学生です identifies the role politely.',
        },
        {
          id: 'employee-distractor',
          choice: {
            kanji: '私は会社員です。',
            hiragana: 'わたしはかいしゃいんです。',
            romaji: 'watashi wa kaishain desu.',
            english: 'I am a company employee.',
          },
          isCorrect: false,
          feedback: 'This keeps the grammar but changes the role from student to company employee.',
        },
      ],
    },
  ],
}
```

## Required Language Schema

Every Japanese language object must use the complete four-field structure:

```typescript
{
  kanji: '会社に戻ります。',
  hiragana: 'かいしゃにもどります。',
  romaji: 'kaisha ni modorimasu.',
  english: 'I am returning to the office.',
}
```

This applies to:

- Vocabulary entries
- Practice lines
- Grammar examples
- Activity targets
- Sentence-builder tokens
- Particle-sniper `beforeGap` and `afterGap`
- Dialogue lines and responses
- Multiple-choice options
- Reading matrix passages and question lines

Do not omit fields, leave fields blank, or use placeholder text.

## Activity Requirements

Every lesson should include multiple activity types when possible. Activities must be realistic, scenario-specific, and useful for the stated lesson goal.

Supported activity types:

- `multiple_choice`
- `sentence_builder`
- `particle_sniper`
- `dialogue_branch`
- `reading_matrix`

Activity IDs must be stable and unique across the curriculum. Use this pattern:

```text
<level>-<lesson-number>-<short-purpose>
```

Examples:

```text
n5-02-bento-warming-response
n4-03-lost-wallet-state-builder
n2-01-business-card-keigo-dialogue
```

Distractors must be plausible learner mistakes, not absurd answers. Good distractors include:

- Incorrect particles that learners commonly confuse
- Wrong but related vocabulary
- Incorrect register or formality
- Similar grammar with a different meaning
- For N2/N1, subtly incorrect keigo or mixed humble/honorific forms

## JLPT Level Guardrails

N5 and N4:

- Keep grammar and register beginner-friendly.
- Use neutral polite `です` / `ます` forms.
- Avoid high-level humble or honorific speech except unavoidable fixed phrases.
- Prefer daily survival contexts and clear sentence patterns.

N3:

- Introduce longer sentence connections and everyday problem-solving.
- Use realistic social friction: housing, repairs, medical visits, scheduling.
- Distractors can test nuance, but should remain understandable.

N2 and N1:

- Include honorific and humble transitions where appropriate.
- Use professional, administrative, legal, or high-context situations.
- Distractors should test nuanced register, policy wording, or semantic precision.

## Design Checklist

Before adding or editing a lesson, confirm:

- The lesson file imports only `type { Lesson }` unless there is a genuine non-content dependency.
- All lesson-specific content is inside the lesson file.
- The level `index.ts` imports and exports the lesson and includes it in the ordered array.
- Every MatrixLine has non-empty `kanji`, `hiragana`, `romaji`, and `english`.
- Every activity ID is unique and stable.
- Every activity has realistic prompts, useful feedback, and plausible distractors.
- The lesson level matches the grammar and formality guardrails.
- The curriculum still has at least 20 activities per JLPT level.

## Verification Commands

Run these from the app root after lesson changes:

```bash
npm run build
npm run lint
npm run validate:curriculum
```

The validator is the final safety net for activity counts, MatrixLine completeness, and activity reference integrity.
