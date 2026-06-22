# Comprehensive Project Roadmap & Granular Task Backlog

**Goal**: Build a production-grade React dashboard for Japanese mastery, mapping a 5-tier curriculum across multiple interactive activity frameworks.

## Current Progress Snapshot

- **Overall status:** Phase 3 N5 curriculum content complete; Phase 3 N4 curriculum complete.
- **Completed setup:** Vite React TypeScript scaffold, npm dependencies, Tailwind CSS, dark-first baseline UI, TypeScript aliases, learning type definitions, persisted Zustand user store, and `@hello-pangea/dnd` dependency.
- **Validation:** `npm run build` and `npm run lint` pass successfully.
- **Repository status:** Local git repository initialized for the AGENTS task-to-commit workflow.
- **Next pending task:** Phase 3 Lesson N4-04: Apparel Shopping & Fitting Rooms (服屋での買い物) content population.

---

## 🛠️ Phase 1: Environment Setup & Infrastructure

### [1.1] Project Scaffolding
- [x] Initialize repository using Vite with the `react-ts` (React + TypeScript) template.
- [x] Install and configure Tailwind CSS; define custom brand colors in `tailwind.config.js` (e.g., `jp-red`, `ink-dark`, `paper-light`).
- [x] Set up absolute paths/module aliasing (`@/components/*`, `@/hooks/*`, `@/data/*`).

### [1.2] TypeScript Type System Definition (`src/types/learning.d.ts`)
- [x] Define `MatrixLine` interface containing fields: `kanji`, `hiragana`, `romaji`, `english`.
- [x] Define `Lesson` schema wrapping `id`, `level` (N5-N1), `title`, `vocabulary: MatrixLine[]`, `activities: Activity[]`.
- [x] Define `Activity` union types: `'sentence_builder' | 'particle_sniper' | 'multiple_choice' | 'dialogue_branch'`.

### [1.3] Global State Management Core (`src/store/useUserStore.ts`)
- [x] Create Zustand store tracking total XP, daily login streaks, timestamp logs, and completed lesson IDs.
- [x] Integrate local storage persistence middleware to save user data locally across browser sessions.

---

## 🎨 Phase 2: UI Component Engineering

### [2.1] Core Structural Layout
- [x] **`<Sidebar />` Component:** Implement level selectors (N5 through N1) featuring dynamic progress ring indicators showing % completion.
- [x] **`<DashboardLayout />`:** Create a standard dashboard layout with a responsive drawer menu for mobile execution.

### [2.2] Core Presentation Engines
- [x] **`<MatrixText line={lineData} />`:**
    - [x] Code custom logic to map and align individual Kanji blocks with their corresponding Furigana strings.
    - [x] Create toggle states (`showRomaji`, `showEnglish`) accessible from a master dashboard toolbar.
- [x] **`<ProgressBar />`:** Animated, fluid CSS transition bar tracking current progress through an active quiz deck.

### [2.3] Interactive Activity Core Modules
- [x] **`<SentenceBuilder activity={data} />`:**
    - [x] Write logic to shuffle tokens upon lesson initialization.
    - [x] Implement active array tracking for selected tokens.
    - [x] Add an evaluation trigger that runs string matching or structural checks against the definitive solution array.
- [x] **`<ParticleSniper activity={data} />`:**
    - [x] Build inline layout structure that renders an input gap inside sentences.
    - [x] Add visual feedback states (green flash for correct particle selection, red flash with explanation window for incorrect choices).
- [x] **`<DialogueSimulator activity={data} />`:**
    - [x] Build a state machine to move down branching dialogue nodes based on user button selection.
    - [x] Append score modifiers to choices (e.g., Picked formal speech in business setting = +10 XP; picked rude option = Lose 1 Heart).

---

## 📚 Phase 3: Curriculum Production & Content Population

### 🟩 LEVEL N5: Beginner Foundations & Survival Japanese
*Activity Profile: 60% Multiple Choice, 30% Sentence Builder, 10% Particle Sniper*

- [x] **Lesson N5-01: Self-Introductions (自己紹介)**
    - *Vocabulary:* 私, 名前, 出身, 会社員, 学生, よろしく
    - *Grammar:* `～は～です` (X is Y), `～も` (also)
    - *Activity:* Build the sentence "I am an international student" using shuffled blocks.
- [x] **Lesson N5-02: Checkout at the Convenience Store (コンビニのレジ)**
    - *Vocabulary:* 袋, 温め, ポイントカード, お会計, 電子マネー
    - *Grammar:* `～をお願いします` (Please give me...), `～は大丈夫です` (No thank you / It's fine)
    - *Activity:* Audio matching to choose the correct response when asked if you want your bento heated up.
- [x] **Lesson N5-03: Ordering at a Coffee Shop (喫茶店)**
    - *Vocabulary:* ホット, アイス, サイズ, 店内, 持ち帰り
    - *Grammar:* `～で` (Location of action / Means of execution)
    - *Activity:* Interactive matrix reading to select between dining in or taking out.
- [x] **Lesson N5-04: Dining at a Restaurant (飲食店での注文)**
    - *Vocabulary:* メニュー, 水, お勘定, これ, 一つ, 二つ
    - *Grammar:* `～をください` (Please give me...), Counters (`ひとつ`, `ふたつ`)
    - *Activity:* Multiple choice testing to flag down a waiter and request the bill.
- [x] **Lesson N5-05: Navigating Train Infrastructure (駅と電車)**
    - *Vocabulary:* 切符, 改札口, 何番線, 行き, 各駅停車, 快速
    - *Grammar:* `～はどこですか` (Where is...?), `～に行きますか` (Does it go to...?)
    - *Activity:* Map-reading quiz to match spoken track announcements to digital sign representations.
- [x] **Lesson N5-06: Numbers & Counters (数字と数え方)**
- [x] **Lesson N5-07: Daily Routine & Time (日常の習慣と時間)**
- [x] **Lesson N5-08: Family and People (家族と人々)**
- [x] **Lesson N5-09: Weather and Seasons (天気と季節)**
- [x] **Lesson N5-10: Hobbies and Interests (趣味と興味)**
- [x] **Lesson N5-11: Locations and Directions (場所と方向)**
- [x] **Lesson N5-12: Colors and Descriptions (色と形容詞)**

### 🟨 LEVEL N4: Conversational Continuity & Travel Agency
*Activity Profile: 40% Sentence Builder, 30% Particle Sniper, 30% Multiple Choice*

- [x] **Lesson N4-01: Table Reservations & Group Dining (居酒屋の予約)**
    - *Vocabulary:* 予約, 席, 飲み放題, 禁煙, 喫煙, 何名様
    - *Grammar:* `～てから` (After doing...), `～のとき` (When...)
    - *Activity:* Fill out a sample reservation UI card based on an audio description from a clerk.
- [x] **Lesson N4-02: Checking Into a Hotel/Ryokan (ホテルの受付)**
    - *Vocabulary:* 鍵, 朝食, チェックイン, 荷物, 預ける, 大浴場
    - *Grammar:* `～てもいいですか` (May I...?), `～てはいけません` (Must not...)
    - *Activity:* Dialogue branching path: Ask the receptionist to hold your luggage until check-in time.
- [x] **Lesson N4-03: Reporting Lost Property at Stations (駅の忘れ物センター)**
    - *Vocabulary:* 忘れ物, 財布, 色, 形, 置き忘れる, 路線
    - *Grammar:* `～てしまいました` (Regrettable completion), `～ています` (State of being)
    - *Activity:* Build descriptions of a lost bag (color, material, contents) using the Sentence Builder.
- [ ] **Lesson N4-04: Apparel Shopping & Fitting Rooms (服屋での買い物)**
    - *Vocabulary:* 試着, サイズ, 大きい, 小さい, 色違い, 会計
    - *Grammar:* `～てみます` (Try doing something), `～ほうがいい` (Had better...)
    - *Activity:* Complete a dialogue challenge to request a smaller clothing size from an attendant.

### 🟧 LEVEL N3: Daily Independence & Social Friction
*Activity Profile: 30% Sentence Builder, 30% Particle Sniper, 40% Dialogue Simulator*

- [ ] **Lesson N3-01: Real Estate Selection & Renting (不動産屋での部屋探し)**
    - *Vocabulary:* 家賃, 敷金, 礼金, 間取り, 徒歩, 日当たり
    - *Grammar:* `～はずです` (Expected to be), `～に関する` (Regarding...)
    - *Activity:* Compare three JSON apartment data sets and identify which matches a specific client budget constraint.
- [ ] **Lesson N3-02: Filing Maintenance Complaints to Landlords (管理会社への連絡)**
    - *Vocabulary:* 水漏れ, エアコン, 故障, 水道修理, 立ち会い, 業者
    - *Grammar:* `～によって` (Depending on / By means of), `～おきに` (At intervals of...)
    - *Activity:* Select appropriate polite expressions to schedule a technician visit without coming across as aggressive.
- [ ] **Lesson N3-03: Clinical Assessment & Medical Consultations (病院での診察)**
    - *Vocabulary:* 症状, 熱, 腹痛, 処方箋, 副作用, 保険証
    - *Grammar:* `～たびにおこる` (Happens every time...), `～おそれがある` (There is a fear that...)
    - *Activity:* Complete a medical intake questionnaire component with correct diagnostic terminology.

### 🟦 LEVEL N2: Business Competence & Administrative Bureaucracy
*Activity Profile: 50% Dialogue Simulator, 30% Particle Sniper, 20% Reading Matrix*

- [ ] **Lesson N2-01: Corporate Introductions & Exchanging Business Cards (名刺交換)**
    - *Vocabulary:* 頂戴いたします, 弊社, 貴社, 担当, 拝見する, お世話
    - *Grammar:* Keigo Core, `～ておる` (Humble ongoing), `～ていらっしゃる` (Honorific ongoing)
    - *Activity:* Interactive position mapping: Click where to look, how to hold the card, and select the exact Keigo phrases to state.
- [ ] **Lesson N2-02: Corporate Job Interviews (面接対応)**
    - *Vocabulary:* 志望動機, 自己PR, 強み, 弱み, 貢献する, 経歴
    - *Grammar:* `～に際して` (On the occasion of), `～つつも` (While/Although)
    - *Activity:* High-pressure branching dialogue simulation with an interviewer node where poor honorific modifications lead to failing the interview.
- [ ] **Lesson N2-03: Municipal Registration at the City Hall (区役所の窓口)**
    - *Vocabulary:* 住民票, 転入届, マイナンバー, 手続き, 印鑑, 発行
    - *Grammar:* `～をめぐって` (Centering around), `～を契機に` (Taking advantage of...)
    - *Activity:* Parse real, complex Japanese official form guidelines to select the documents needed for an address update.

### ⬛ LEVEL N1: Absolute Native Fluency & Executive Contexts
*Activity Profile: 60% Dialogue Simulator, 40% Reading Matrix & Analytical Parsing*

- [ ] **Lesson N1-01: Diplomatic Executive Negotiations (商談・価格交渉)**
    - *Vocabulary:* 妥協案, 検討の余地, 譲歩, 契約条項, 懸念, 難航
    - *Grammar:* `～まじき` (Must not/Should not), `～んばかりに` (As if on the verge of...)
    - *Activity:* Soft rejection simulator: Refuse a client's pricing request without using direct negative words (`ダメ`, `できない`) to preserve the contract relationship.
- [ ] **Lesson N1-02: Reading Technical Updates & Legal Contracts (契約書の解読)**
    - *Vocabulary:* 免責事項, 違約金, 解除権, 甲乙, 損害賠償
    - *Grammar:* `～に堪えない` (Cannot bear...), `～を余儀なくされる` (Forced to do...)
    - *Activity:* Spot the penalty loop clause within a legal terms document view using text highlighting mechanics.

---
