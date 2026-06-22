# Nihongo Flow: Level-Based Japanese Learning Dashboard

Nihongo Flow is an interactive, state-driven React application designed to take users from absolute beginner (JLPT N5) to advanced professional fluency (JLPT N1). The architecture uses a modular component design paired with a global client-side state machine to manage user progress, localized lesson tracks, and interactive gamified evaluation engines.

## Tech Stack & Architecture

- **Framework:** React 18+ (TypeScript for absolute type safety across complex dictionary objects).
- **Build Tool:** Vite (For lightning-fast Hot Module Replacement during development).
- **Styling:** Tailwind CSS (For utility-first components, fully responsive layout, and clean dark/light UI transitions).
- **State Management:** Zustand (Lightweight, hook-based state management to handle user profiles, streaks, and active quiz sessions without global re-render bottlenecks).
- **Drag-and-Drop:** `@hello-pangea/dnd` or native HTML5 Drag and Drop API for Duolingo-style word block snapping.

## System Components

### 1. The Dynamic Matrix Rendering Engine (`<MatrixText />`)
A specialized presentation component that takes custom structured JSON data and outputs a 4-tier typographic array:
- **Top Layer:** Furigana phonetics utilizing native HTML `<ruby>` and `<rt>` tags.
- **Mid-High Layer:** Semantic Kanji/Kana text strings.
- **Mid-Low Layer:** Romaji transliteration with accent markers for absolute pronunciation clarity.
- **Bottom Layer:** Natural English contextual translations.

### 2. Gamified Practice Engines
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
