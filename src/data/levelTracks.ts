import type { JLPTLevel } from '@/types/learning'

export interface LevelTrack {
  level: JLPTLevel
  title: string
  focus: string
  lessonIds: string[]
  color: string
}

export const levelTracks: LevelTrack[] = [
  {
    level: 'N5',
    title: 'Beginner Foundations',
    focus: 'Survival Japanese',
    lessonIds: ['N5-01', 'N5-02', 'N5-03', 'N5-04', 'N5-05'],
    color: '#34d399',
  },
  {
    level: 'N4',
    title: 'Conversational Continuity',
    focus: 'Travel Agency',
    lessonIds: ['N4-01', 'N4-02', 'N4-03', 'N4-04'],
    color: '#facc15',
  },
  {
    level: 'N3',
    title: 'Daily Independence',
    focus: 'Social Friction',
    lessonIds: ['N3-01', 'N3-02', 'N3-03'],
    color: '#fb923c',
  },
  {
    level: 'N2',
    title: 'Business Competence',
    focus: 'Administrative Bureaucracy',
    lessonIds: ['N2-01', 'N2-02', 'N2-03'],
    color: '#60a5fa',
  },
  {
    level: 'N1',
    title: 'Native Fluency',
    focus: 'Executive Contexts',
    lessonIds: ['N1-01', 'N1-02'],
    color: '#f8fafc',
  },
]
