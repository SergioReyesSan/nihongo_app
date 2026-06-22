import { n1Lessons, n2Lessons, n3Lessons, n4Lessons, n5Lessons } from '@/data/lessons'
import { validateLessons } from '@/data/validators'
import type { JLPTLevel, Lesson, LessonActivity } from '@/types/learning'

export const allLessons: Lesson[] = [...n5Lessons, ...n4Lessons, ...n3Lessons, ...n2Lessons, ...n1Lessons]

export const allActivities: LessonActivity[] = allLessons.flatMap((lesson) => lesson.activities)

export function getLessonsByLevel(level: JLPTLevel) {
  return allLessons.filter((lesson) => lesson.level === level)
}

export function getLessonById(lessonId: string) {
  return allLessons.find((lesson) => lesson.id === lessonId)
}

export function getActivitiesByLevel(level: JLPTLevel) {
  return getLessonsByLevel(level).flatMap((lesson) => lesson.activities)
}

export function getActivityCountsByLevel() {
  return (['N5', 'N4', 'N3', 'N2', 'N1'] as JLPTLevel[]).map((level) => ({
    level,
    activityCount: getActivitiesByLevel(level).length,
    lessonCount: getLessonsByLevel(level).length,
  }))
}

export function validateCurriculum(minimumActivitiesPerLevel = 20) {
  return validateLessons(allLessons, minimumActivitiesPerLevel)
}
