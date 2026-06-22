export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

export type ActivityType =
  | 'sentence_builder'
  | 'particle_sniper'
  | 'multiple_choice'
  | 'dialogue_branch'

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
}

export interface ParticleSniperChoice {
  particle: string
  romaji: string
  isCorrect: boolean
  explanation: string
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

export interface LessonGrammarDetail {
  pattern: string
  meaning: string
  example: MatrixLine
}

export type LessonActivity =
  | Activity
  | DialogueSimulatorActivity
  | MultipleChoiceActivity
  | ParticleSniperActivity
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
