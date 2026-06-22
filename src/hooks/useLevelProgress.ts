import { levelTracks } from '@/data/levelTracks'
import { useUserStore } from '@/store/useUserStore'

export function useLevelProgress() {
  const completedLessonIds = useUserStore((state) => state.completedLessonIds)

  return levelTracks.map((track) => {
    const completedLessons = track.lessonIds.filter((lessonId) =>
      completedLessonIds.includes(lessonId),
    ).length
    const totalLessons = track.lessonIds.length
    const percentComplete = Math.round((completedLessons / totalLessons) * 100)

    return {
      ...track,
      completedLessons,
      totalLessons,
      percentComplete,
    }
  })
}
