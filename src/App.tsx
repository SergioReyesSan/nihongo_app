import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { levelTracks } from '@/data/levelTracks'
import { useUserStore } from '@/store/useUserStore'
import type { JLPTLevel } from '@/types/learning'

function App() {
  const [activeLevel, setActiveLevel] = useState<JLPTLevel>('N5')
  const totalXp = useUserStore((state) => state.totalXp)
  const dailyLoginStreak = useUserStore((state) => state.dailyLoginStreak)
  const activeTrack = levelTracks.find((track) => track.level === activeLevel) ?? levelTracks[0]

  return (
    <main className="min-h-screen text-slate-100 lg:flex">
      <Sidebar activeLevel={activeLevel} onSelectLevel={setActiveLevel} />

      <section className="flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-5 border-b border-slate-800 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-jp-red">{activeLevel} Track</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-paper-light sm:text-4xl">
                {activeTrack.title}
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                Build fluency through focused lessons, reading support, and interactive practice engines.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-72">
              <article className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Total XP</p>
                <p className="mt-2 text-3xl font-semibold text-paper-light">{totalXp}</p>
              </article>
              <article className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Streak</p>
                <p className="mt-2 text-3xl font-semibold text-paper-light">{dailyLoginStreak}</p>
              </article>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-lg border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Current Focus</p>
              <p className="mt-3 text-xl font-semibold text-paper-light">{activeTrack.focus}</p>
            </article>
            <article className="rounded-lg border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Lessons</p>
              <p className="mt-3 text-xl font-semibold text-paper-light">{activeTrack.lessonIds.length} modules</p>
            </article>
            <article className="rounded-lg border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Next Build</p>
              <p className="mt-3 text-xl font-semibold text-paper-light">Dashboard Layout</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
