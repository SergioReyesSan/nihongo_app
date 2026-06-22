import { useState } from 'react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { DialogueSimulator } from '@/components/DialogueSimulator'
import { MatrixText } from '@/components/MatrixText'
import { ParticleSniper } from '@/components/ParticleSniper'
import { ProgressBar } from '@/components/ProgressBar'
import { SentenceBuilder } from '@/components/SentenceBuilder'
import { dashboardDialogueActivity } from '@/data/dialogueActivities'
import { levelTracks } from '@/data/levelTracks'
import { n5Lessons } from '@/data/n5Lessons'
import { dashboardParticleSniperActivity } from '@/data/particleSniperActivities'
import { dashboardReadingSamples } from '@/data/readingSamples'
import { dashboardSentenceBuilderActivity } from '@/data/sentenceBuilderActivities'
import { useLevelProgress } from '@/hooks/useLevelProgress'
import { useUserStore } from '@/store/useUserStore'
import type { JLPTLevel } from '@/types/learning'

function App() {
  const [activeLevel, setActiveLevel] = useState<JLPTLevel>('N5')
  const [showEnglish, setShowEnglish] = useState(true)
  const [showRomaji, setShowRomaji] = useState(false)
  const totalXp = useUserStore((state) => state.totalXp)
  const dailyLoginStreak = useUserStore((state) => state.dailyLoginStreak)
  const levelProgress = useLevelProgress()
  const activeTrack = levelTracks.find((track) => track.level === activeLevel) ?? levelTracks[0]
  const activeProgress = levelProgress.find((track) => track.level === activeLevel) ?? levelProgress[0]
  const featuredLesson = n5Lessons[n5Lessons.length - 1]

  return (
    <DashboardLayout activeLevel={activeLevel} onSelectLevel={setActiveLevel}>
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
            <p className="mt-3 text-xl font-semibold text-paper-light">N5 Curriculum</p>
          </article>
        </div>

        <section className="mt-8 rounded-lg border border-slate-800 bg-slate-950/60 p-5">
          <ProgressBar
            currentLabel={`${activeTrack.level} ${activeTrack.focus} Deck`}
            label="Active Quiz Progress"
            max={activeProgress.totalLessons}
            value={activeProgress.completedLessons}
          />
        </section>

        <section className="mt-8 rounded-lg border border-slate-800 bg-slate-950/60 p-5">
          <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Featured Lesson</p>
              <h3 className="mt-2 text-2xl font-semibold text-paper-light">
                {featuredLesson.id} {featuredLesson.title}
              </h3>
              {featuredLesson.scenario ? <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{featuredLesson.scenario}</p> : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredLesson.grammarPoints?.map((grammarPoint) => (
                <span
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm font-medium text-slate-300"
                  key={grammarPoint}
                >
                  {grammarPoint}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredLesson.vocabulary.map((entry) => (
              <article className="rounded-lg border border-slate-800 bg-slate-950 p-3" key={entry.kanji}>
                <p className="text-lg font-semibold text-paper-light">{entry.kanji}</p>
                <p className="mt-1 text-sm text-slate-400">{entry.hiragana}</p>
                <p className="mt-1 text-sm text-slate-300">{entry.romaji}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-500">{entry.english}</p>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Can Do</p>
              <div className="mt-3 grid gap-2 text-sm leading-6 text-slate-300">
                {featuredLesson.canDoStatements?.map((statement) => <p key={statement}>{statement}</p>)}
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Grammar Context</p>
              <div className="mt-3 grid gap-3">
                {featuredLesson.grammarDetails?.map((grammarDetail) => (
                  <article key={grammarDetail.pattern}>
                    <p className="text-sm font-semibold text-paper-light">{grammarDetail.pattern}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{grammarDetail.meaning}</p>
                    <p className="mt-2 text-sm text-slate-300">{grammarDetail.example.romaji}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Cultural Notes</p>
              <div className="mt-3 grid gap-2 text-sm leading-6 text-slate-300">
                {featuredLesson.culturalNotes?.map((note) => <p key={note}>{note}</p>)}
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Practice Lines</p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {featuredLesson.practiceLines?.map((line) => (
                <article className="rounded-lg border border-slate-800 bg-slate-900/50 p-3" key={line.kanji}>
                  <p className="text-base font-semibold text-paper-light">{line.kanji}</p>
                  <p className="mt-1 text-sm text-slate-400">{line.romaji}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-500">{line.english}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SentenceBuilder activity={dashboardSentenceBuilderActivity} className="mt-8" />

        <ParticleSniper activity={dashboardParticleSniperActivity} className="mt-8" />

        <DialogueSimulator activity={dashboardDialogueActivity} className="mt-8" />

        <section className="mt-8">
          <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Reading Matrix</p>
              <h3 className="mt-2 text-2xl font-semibold text-paper-light">Sentence Preview</h3>
            </div>
            <div className="flex gap-2">
              <button
                aria-pressed={showRomaji}
                className={`h-10 rounded-lg border px-3 text-sm font-medium transition ${
                  showRomaji
                    ? 'border-jp-red bg-jp-red/15 text-paper-light'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
                onClick={() => setShowRomaji((current) => !current)}
                type="button"
              >
                Romaji
              </button>
              <button
                aria-pressed={showEnglish}
                className={`h-10 rounded-lg border px-3 text-sm font-medium transition ${
                  showEnglish
                    ? 'border-jp-red bg-jp-red/15 text-paper-light'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
                onClick={() => setShowEnglish((current) => !current)}
                type="button"
              >
                English
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {dashboardReadingSamples.map((line) => (
              <MatrixText
                key={line.kanji}
                line={line}
                showEnglish={showEnglish}
                showRomaji={showRomaji}
              />
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default App
