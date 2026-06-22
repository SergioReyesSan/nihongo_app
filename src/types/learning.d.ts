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

export type LessonActivity =
  | Activity
  | DialogueSimulatorActivity
  | ParticleSniperActivity
  | SentenceBuilderActivity

export interface Lesson {
  id: string
  level: JLPTLevel
  title: string
  grammarPoints?: string[]
  vocabulary: MatrixLine[]
  activities: LessonActivity[]
}
