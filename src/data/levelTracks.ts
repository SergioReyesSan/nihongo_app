import type { JLPTLevel } from '@/types/learning'
import { getLessonsByLevel } from '@/data/lessonRegistry'

export interface LevelTrack {
  level: JLPTLevel
  title: string
  focus: string
  lessonIds: string[]
  color: string
}

const levelTrackMetadata: Omit<LevelTrack, 'lessonIds'>[] = [
  {
    level: 'N5',
    title: 'Beginner Foundations',
    focus: 'Survival Japanese',
    color: '#34d399',
  },
  {
    level: 'N4',
    title: 'Conversational Continuity',
    focus: 'Travel Agency',
    color: '#facc15',
  },
  {
    level: 'N3',
    title: 'Daily Independence',
    focus: 'Social Friction',
    color: '#fb923c',
  },
  {
    level: 'N2',
    title: 'Business Competence',
    focus: 'Administrative Bureaucracy',
    color: '#60a5fa',
  },
  {
    level: 'N1',
    title: 'Native Fluency',
    focus: 'Executive Contexts',
    color: '#f8fafc',
  },
]

export const levelTracks: LevelTrack[] = levelTrackMetadata.map((track) => ({
  ...track,
  lessonIds: getLessonsByLevel(track.level).map((lesson) => lesson.id),
}))
