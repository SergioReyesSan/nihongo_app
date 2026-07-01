# Nihongo Flow: Level-Based Japanese Learning Dashboard

Nihongo Flow is an interactive, state-driven React application designed to take users from absolute beginner (JLPT N5) to advanced professional fluency (JLPT N1). The architecture uses a modular component design paired with a global client-side state machine to manage user progress, localized lesson tracks, and interactive gamified evaluation engines.

## Tech Stack & Architecture

- **Framework:** React 18+ (TypeScript for absolute type safety across complex dictionary objects).
- **Build_ Tool:** Vite (For lightning-fast Hot Module Replacement during development).
- **Styling:** Tailwind CSS (For utility-first components, fully responsive layout, and clean dark/light UI transitions).
- **State Management:** Zustand (Lightweight, hook-based state management to handle user profiles, streaks, and active quiz sessions without global re-render bottlenecks).
- **Drag-and-Drop:** `@hello-pangea/dnd` or native HTML5 Drag and Drop API for Duolingo-style word block snapping.

## Run the App Locally

Run all commands from the app directory:

```bash
cd /home/sergioreyessanchez/projects/nihogo_app
```

Install dependencies once:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev -- --host 127.0.0.1
```

Open the local app in your browser:

```text
http://127.0.0.1:5173/
```

If Vite reports that port `5173` is already in use, use the alternate local URL shown in the terminal output.

## Verify Before Testing

Run the production build and lint checks:

```bash
npm run build
npm run lint
npm run validate:curriculum
```

The curriculum validator loads the TypeScript lesson registry through Vite and checks that every JLPT level has at least 20 activities, every language object includes non-empty `kanji`, `hiragana`, `romaji`, and `english` fields, and activity references such as sentence-builder tokens and dialogue branches are valid.

To test the production build locally:

```bash
npm run build
npm run preview -- --host 127.0.0.1
```

Then open the preview URL printed by Vite, usually:

```text
http://127.0.0.1:4173/
```

## Current Test Surface

The dashboard currently includes:

- JLPT level navigation with progress rings.
- A registry-backed curriculum lesson preview with scenario context, grammar notes, cultural notes, vocabulary, and practice lines.
- Interactive `SentenceBuilder`, `ParticleSniper`, and `DialogueSimulator` modules.
- A reading matrix with Kanji, Hiragana/Furigana, Romaji, and English layers.
- N5 through N1 curriculum data with at least 20 activities per level.

## Curriculum Authoring Guide

Use `docs/LESSON_DESIGN_REFERENCE.md` before creating or editing lessons. It defines the isolated lesson-file contract, required language schema, activity-design rules, JLPT level guardrails, and verification checklist.

## System Components

### 1. The Dynamic Matrix Rendering Engine (`<MatrixText />`)
A specialized presentation component that takes custom structured JSON data and outputs a 4-tier typographic array:
- **Top Layer:** Furigana phonetics utilizing native HTML `<ruby>` and `<rt>` tags.
- **Mid-High Layer:** Semantic Kanji/Kana text strings.
- **Mid-Low Layer:** Romaji transliteration with accent markers for absolute pronunciation clarity.
- **Bottom Layer:** Natural English contextual translations.

All curriculum content that represents Japanese language text must use this complete four-field structure:

```typescript
{
   kanji: '会社に戻ります。',
   hiragana: 'かいしゃにもどります。',
   romaji: 'kaisha ni modorimasu.',
   english: 'I am returning to the office.',
}
```

### 2. Curriculum Registry

Lesson data is centralized through `src/data/lessonRegistry.ts`, which exports helpers for retrieving lessons and activities by JLPT level and for validating the curriculum. Level tracks derive their lesson IDs from this registry so new lesson modules can be added without duplicating IDs in navigation metadata.

Curriculum source files are organized in **TOML** format under `src/data/lessons/`:

```text
src/data/lessons/
   index.ts
   n5/
      index.ts (AUTO-GENERATED)
      N5-01-SelfIntroductions.toml
      N5-02-CheckoutExchange.toml
   n4/
      index.ts (AUTO-GENERATED)
      N4-01-TableReservations.toml
```

Each lesson lives in its own `.toml` file. A lesson file contains its scenario, can-do statements, grammar details, vocabulary, practice lines, and every activity for that lesson. During development and building, `scripts/compile-lessons.mjs` automatically parses all `.toml` files, runs validators, generates the level-specific `index.ts` files, and generates a unified `public/lessons.json` file for online distribution.

To add a lesson:

1. Read `docs/LESSON_DESIGN_REFERENCE.md` and create a new lesson file with a `.toml` extension in the matching level folder.
2. Define the lesson structure following the TOML standard guidelines.
3. Run the development server (`npm run dev`) or build (`npm run build`). The build process will automatically compile and register the new lesson.

### 3. Gamified Practice Engines
- **`<SentenceBuilder />` (Duolingo Style):** Maps text tokens into draggable blocks. Tracks array indices to match target syntax trees.
- **`<ParticleSniper />`:** Injects dropdown or multi-choice inline buttons inside a running paragraph to test context-specific Japanese grammar particles (`は`, `が`, `を`, `に`, `で`).
- **`<DialogueSimulator />`:** A branching narrative interface allowing intermediate and advanced students to select conversational paths during real-world simulations.


To maintain continuous delivery and a clean project history, this repository follows a strict **Task-to-Commit** mapping lifecycle.

### 1. Commit Message Convention
Every commit must align exactly with one micro-task defined in `TASKS.md` and use the Angular commit style guide:
- `feat(scope):` A new feature or component implementation.
- `fix(scope):` A bug fix in logic, state, or broken layout.
- `docs(scope):` Documentation updates, curriculum additions, or translations.
- `chore(scope):` Setting up tools, dependencies, or structural folders.

### 2. The Development Lifecycle
1. Open `TASKS.md`, select the next pending task (`[ ]`), and copy its specific Ticket ID.
2. Implement the code changes required exclusively for that micro-task.
3. Update the task status to completed (`[x]`) in `TASKS.md`.
4. Stage both the codebase files and `TASKS.md` simultaneously.
5. Execute the commit using the standardized message structure:
   `git commit -m "feat(ui): implement [T-2.2.1] matrix typography alignment and ruby tag parsing"`

---
