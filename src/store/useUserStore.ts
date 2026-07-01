import type { TextDisplaySettings } from '@/types/learning'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserState {
  totalXp: number
  dailyLoginStreak: number
  completedLessonIds: string[]
  activityTimestamps: string[]
  lessonTextSettings: TextDisplaySettings
  addXp: (amount: number) => void
  completeLesson: (lessonId: string) => void
  logActivity: (isoTimestamp?: string) => void
  incrementStreak: () => void
  setLessonTextSettings: (settings: Partial<TextDisplaySettings>) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      totalXp: 0,
      dailyLoginStreak: 0,
      completedLessonIds: [],
      activityTimestamps: [],
      lessonTextSettings: {
        kanaScript: 'hiragana',
        showRomaji: false,
        showEnglish: true,
      },
      addXp: (amount) => {
        set((state) => ({ totalXp: Math.max(0, state.totalXp + amount) }))
      },
      completeLesson: (lessonId) => {
        set((state) => {
          if (state.completedLessonIds.includes(lessonId)) {
            return state
          }

          return {
            completedLessonIds: [...state.completedLessonIds, lessonId],
          }
        })
      },
      logActivity: (isoTimestamp = new Date().toISOString()) => {
        set((state) => ({
          activityTimestamps: [...state.activityTimestamps, isoTimestamp],
        }))
      },
      incrementStreak: () => {
        set((state) => ({ dailyLoginStreak: state.dailyLoginStreak + 1 }))
      },
      setLessonTextSettings: (settings) => {
        set((state) => ({
          lessonTextSettings: {
            ...state.lessonTextSettings,
            ...settings,
          },
        }))
      },
    }),
    {
      name: 'nihongo-flow-user',
      partialize: (state) => ({
        totalXp: state.totalXp,
        dailyLoginStreak: state.dailyLoginStreak,
        completedLessonIds: state.completedLessonIds,
        activityTimestamps: state.activityTimestamps,
        lessonTextSettings: state.lessonTextSettings,
      }),
    },
  ),
)
