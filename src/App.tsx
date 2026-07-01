import { useState } from 'react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { DialogueSimulator } from '@/components/DialogueSimulator'
import { MatrixText } from '@/components/MatrixText'
import { MultipleChoice } from '@/components/MultipleChoice'
import { ParticleSniper } from '@/components/ParticleSniper'
import { ProgressBar } from '@/components/ProgressBar'
import { SentenceBuilder } from '@/components/SentenceBuilder'
import { levelTracks } from '@/data/levelTracks'
import { getActivitiesByLevel, getLessonsByLevel } from '@/data/lessonRegistry'
import { useLevelProgress } from '@/hooks/useLevelProgress'
import { useUserStore } from '@/store/useUserStore'
import type { ActivityType, JLPTLevel, LessonActivity, MatrixLine, ReadingMatrixActivity } from '@/types/learning'

const activityTypeLabels: Record<ActivityType, string> = {
  dialogue_branch: 'Dialogue',
  multiple_choice: 'Choice',
  particle_sniper: 'Particle',
  reading_matrix: 'Reading',
  sentence_builder: 'Builder',
}

function getActivityBreakdown(activities: LessonActivity[]) {
  return activities.reduce<Partial<Record<ActivityType, number>>>((counts, activity) => {
    counts[activity.type] = (counts[activity.type] ?? 0) + 1
    return counts
  }, {})
}

function findActivity<TType extends ActivityType>(activities: LessonActivity[], type: TType) {
  return activities.find((activity): activity is Extract<LessonActivity, { type: TType }> => activity.type === type)
}

function getReadingLines(readingActivity: ReadingMatrixActivity | undefined, practiceLines: MatrixLine[] | undefined) {
  if (readingActivity?.passage.length) {
    return readingActivity.passage
  }

  return practiceLines ?? []
}

function EmptyActivityState({ label, lessonId }: { label: string; lessonId: string }) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{lessonId} does not include this activity type yet.</p>
    </section>
  )
}

function App() {
  const [activeLevel, setActiveLevel] = useState<JLPTLevel>('N5')
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [lessonWindowStart, setLessonWindowStart] = useState(0)
  const totalXp = useUserStore((state) => state.totalXp)
  const dailyLoginStreak = useUserStore((state) => state.dailyLoginStreak)
  const completedLessonIds = useUserStore((state) => state.completedLessonIds)
  const completeLesson = useUserStore((state) => state.completeLesson)
  const textDisplay = useUserStore((state) => state.lessonTextSettings)
  const setTextDisplay = useUserStore((state) => state.setLessonTextSettings)
  const levelProgress = useLevelProgress()
  const activeTrack = levelTracks.find((track) => track.level === activeLevel) ?? levelTracks[0]
  const activeProgress = levelProgress.find((track) => track.level === activeLevel) ?? levelProgress[0]
  const activeLessons = getLessonsByLevel(activeLevel)
  const fallbackLessons = getLessonsByLevel('N5')
  const featuredLesson = activeLessons.find((lesson) => lesson.id === selectedLessonId) ?? activeLessons[0] ?? fallbackLessons[0]
  const isFeaturedLessonCompleted = completedLessonIds.includes(featuredLesson.id)
  const lessonsPerPage = 10
  const maxWindowStart = Math.max(0, activeLessons.length - lessonsPerPage)
  const visibleLessons = activeLessons.slice(lessonWindowStart, lessonWindowStart + lessonsPerPage)
  const activeActivityCount = getActivitiesByLevel(activeLevel).length
  const lessonActivityBreakdown = getActivityBreakdown(featuredLesson.activities)
  const readingActivity = findActivity(featuredLesson.activities, 'reading_matrix')
  const readingLines = getReadingLines(readingActivity, featuredLesson.practiceLines)
  const practiceActivities = featuredLesson.activities.filter((activity) => activity.type !== 'reading_matrix')
  const toggleDisplay = (key: 'showRomaji' | 'showEnglish') => {
    setTextDisplay({ [key]: !textDisplay[key] })
  }

  const handleSelectLevel = (level: JLPTLevel) => {
    setActiveLevel(level)
    setSelectedLessonId(null)
    setLessonWindowStart(0)
  }

  const handleSelectLesson = (lessonId: string) => {
    const selectedIndex = activeLessons.findIndex((lesson) => lesson.id === lessonId)
    if (selectedIndex >= 0) {
      const nextWindowStart = Math.min(
        Math.max(0, Math.floor(selectedIndex / lessonsPerPage) * lessonsPerPage),
        maxWindowStart,
      )
      setLessonWindowStart(nextWindowStart)
    }
    setSelectedLessonId(lessonId)
  }

  const handleLessonWindowShift = (direction: -1 | 1) => {
    setLessonWindowStart((currentStart) => {
      const nextStart = currentStart + direction * lessonsPerPage
      return Math.min(Math.max(0, nextStart), maxWindowStart)
    })
  }

  return (
    <DashboardLayout activeLevel={activeLevel} onSelectLevel={handleSelectLevel}>
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-5 border-b border-slate-800 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-jp-red">{activeLevel} Track</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-paper-light sm:text-4xl">
              {activeTrack.title}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              Build_ fluency through focused lessons, reading support, and interactive practice engines.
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
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Activities</p>
            <p className="mt-3 text-xl font-semibold text-paper-light">{activeActivityCount} ready</p>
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
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Text Display</p>
              <h3 className="mt-2 text-2xl font-semibold text-paper-light">Lesson transcription settings</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                aria-pressed={textDisplay.kanaScript === 'hiragana'}
                className={`h-10 rounded-lg border px-3 text-sm font-medium transition ${
                  textDisplay.kanaScript === 'hiragana'
                    ? 'border-jp-red bg-jp-red/15 text-paper-light'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
                onClick={() => setTextDisplay({ kanaScript: 'hiragana' })}
                type="button"
              >
                Hiragana
              </button>
              <button
                aria-pressed={textDisplay.kanaScript === 'katakana'}
                className={`h-10 rounded-lg border px-3 text-sm font-medium transition ${
                  textDisplay.kanaScript === 'katakana'
                    ? 'border-jp-red bg-jp-red/15 text-paper-light'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
                onClick={() => setTextDisplay({ kanaScript: 'katakana' })}
                type="button"
              >
                Katakana
              </button>
              <button
                aria-pressed={textDisplay.showRomaji}
                className={`h-10 rounded-lg border px-3 text-sm font-medium transition ${
                  textDisplay.showRomaji
                    ? 'border-jp-red bg-jp-red/15 text-paper-light'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
                onClick={() => toggleDisplay('showRomaji')}
                type="button"
              >
                Romaji
              </button>
              <button
                aria-pressed={textDisplay.showEnglish}
                className={`h-10 rounded-lg border px-3 text-sm font-medium transition ${
                  textDisplay.showEnglish
                    ? 'border-jp-red bg-jp-red/15 text-paper-light'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
                onClick={() => toggleDisplay('showEnglish')}
                type="button"
              >
                English
              </button>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-5">
            <div className="border-b border-slate-800 pb-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Lesson Path</p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <h3 className="text-xl font-semibold text-paper-light">{activeLevel} curriculum</h3>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>
                    {Math.min(lessonWindowStart + 1, activeLessons.length)}-{Math.min(lessonWindowStart + lessonsPerPage, activeLessons.length)} of {activeLessons.length}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-300 transition hover:border-slate-500 hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={lessonWindowStart === 0}
                      onClick={() => handleLessonWindowShift(-1)}
                      type="button"
                    >
                      ←
                    </button>
                    <button
                      className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-300 transition hover:border-slate-500 hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={lessonWindowStart >= maxWindowStart}
                      onClick={() => handleLessonWindowShift(1)}
                      type="button"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              {visibleLessons.map((lesson) => {
                const isSelected = lesson.id === featuredLesson.id
                const isCompleted = completedLessonIds.includes(lesson.id)

                return (
                  <button
                    aria-pressed={isSelected}
                    className={`rounded-lg border p-3 text-left transition ${isSelected
                        ? 'border-jp-red bg-jp-red/10 text-paper-light'
                        : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-600 hover:bg-slate-900/70'
                    }`}
                    key={lesson.id}
                    onClick={() => handleSelectLesson(lesson.id)}
                    type="button"
                  >
                    <span className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      <span>{lesson.id}</span>
                      {isCompleted ? (
                        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-200">
                          Completed
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-5">{lesson.title}</span>
                    <span className="mt-2 block text-xs text-slate-500">{lesson.activities.length} activities</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-5">
            <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Selected Lesson</p>
                <h3 className="mt-2 text-2xl font-semibold text-paper-light">
                  {featuredLesson.id} {featuredLesson.title}
                </h3>
                {featuredLesson.scenario ? <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{featuredLesson.scenario}</p> : null}
              </div>
              <div className="flex flex-col items-start gap-3">
                <button
                  className={`h-10 rounded-lg border px-4 text-sm font-medium transition ${
                    isFeaturedLessonCompleted
                      ? 'cursor-default border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
                      : 'border-jp-red bg-jp-red/15 text-paper-light hover:bg-jp-red/25'
                  }`}
                  disabled={isFeaturedLessonCompleted}
                  onClick={() => completeLesson(featuredLesson.id)}
                  type="button"
                >
                  {isFeaturedLessonCompleted ? 'Lesson completed' : 'Mark lesson complete'}
                </button>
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
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                {featuredLesson.activities.length} activities
              </span>
              {Object.entries(lessonActivityBreakdown).map(([type, count]) => (
                <span
                  className="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300"
                  key={type}
                >
                  {activityTypeLabels[type as ActivityType]}: {count}
                </span>
              ))}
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
          </div>
        </section>

        <div className="mt-8 grid gap-5">
              {practiceActivities.length > 0 ? (
              practiceActivities.map((activity) => {
                switch (activity.type) {
                  case 'dialogue_branch':
                  return <DialogueSimulator activity={activity} display={textDisplay} key={activity.id} />
                  case 'multiple_choice':
                  return <MultipleChoice activity={activity} display={textDisplay} key={activity.id} />
                  case 'particle_sniper':
                  return <ParticleSniper activity={activity} display={textDisplay} key={activity.id} />
                  case 'sentence_builder':
                  return <SentenceBuilder activity={activity} display={textDisplay} key={activity.id} />
                  default:
                    return null
                }
              })
          ) : (
            <EmptyActivityState label="Interactive Practice" lessonId={featuredLesson.id} />
          )}
        </div>

        <section className="mt-8">
          <div className="border-b border-slate-800 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Reading Matrix</p>
              <h3 className="mt-2 text-2xl font-semibold text-paper-light">
                {readingActivity ? readingActivity.prompt : `${featuredLesson.id} Sentence Preview`}
              </h3>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {readingLines.map((line) => (
              <MatrixText
                key={line.kanji}
                line={line}
                display={textDisplay}
              />
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default App
