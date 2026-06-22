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

export interface Lesson {
  id: string
  level: JLPTLevel
  title: string
  vocabulary: MatrixLine[]
  activities: Activity[]
}
