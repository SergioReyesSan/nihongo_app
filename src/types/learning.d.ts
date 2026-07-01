export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
export type KanaScript = 'hiragana' | 'katakana'

export interface TextDisplaySettings {
  kanaScript: KanaScript
  showRomaji: boolean
  showEnglish: boolean
}

export type ActivityType =
  | 'sentence_builder'
  | 'particle_sniper'
  | 'multiple_choice'
  | 'dialogue_branch'
  | 'reading_matrix'

export interface MatrixLine {
  kanji: string
  hiragana: string
  romaji: string
  english: string
}

export interface Activity {
  id: string
  type: ActivityType
  prompt: string
}

export interface SentenceBuilderToken {
  id: string
  line: MatrixLine
}

export interface SentenceBuilderActivity extends Activity {
  type: 'sentence_builder'
  target: MatrixLine
  tokens: SentenceBuilderToken[]
  solutionTokenIds: string[]
  feedback: string
}

export interface ParticleSniperChoice {
  id: string
  particle: string
  romaji: string
  isCorrect: boolean
  explanation: string
  feedback: string
}

export interface ParticleSniperActivity extends Activity {
  type: 'particle_sniper'
  target: MatrixLine
  beforeGap: MatrixLine
  afterGap: MatrixLine
  choices: ParticleSniperChoice[]
}

export interface DialogueScoreModifier {
  hearts: number
  xp: number
}

export interface DialogueChoice {
  id: string
  feedback: string
  nextNodeId?: string
  response: MatrixLine
  scoreModifier: DialogueScoreModifier
}

export interface DialogueNode {
  id: string
  speaker: string
  line: MatrixLine
  choices: DialogueChoice[]
}

export interface DialogueSimulatorActivity extends Activity {
  type: 'dialogue_branch'
  openingNodeId: string
  nodes: DialogueNode[]
}

export interface MultipleChoiceOption {
  id: string
  choice: MatrixLine
  isCorrect: boolean
  feedback: string
}

export interface MultipleChoiceActivity extends Activity {
  type: 'multiple_choice'
  listeningCue?: MatrixLine
  options: MultipleChoiceOption[]
}

export interface ReadingMatrixQuestion {
  id: string
  line: MatrixLine
  prompt: string
  options: MultipleChoiceOption[]
}

export interface ReadingMatrixActivity extends Activity {
  type: 'reading_matrix'
  passage: MatrixLine[]
  questions: ReadingMatrixQuestion[]
}

export interface LessonGrammarDetail {
  pattern: string
  meaning: string
  example: MatrixLine
}

export type LessonActivity =
  | DialogueSimulatorActivity
  | MultipleChoiceActivity
  | ParticleSniperActivity
  | ReadingMatrixActivity
  | SentenceBuilderActivity

export interface Lesson {
  id: string
  level: JLPTLevel
  title: string
  canDoStatements?: string[]
  culturalNotes?: string[]
  grammarDetails?: LessonGrammarDetail[]
  grammarPoints?: string[]
  practiceLines?: MatrixLine[]
  scenario?: string
  vocabulary: MatrixLine[]
  activities: LessonActivity[]
}
