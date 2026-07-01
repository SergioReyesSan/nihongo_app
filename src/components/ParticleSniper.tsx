import { useEffect, useState } from 'react'
import type { ParticleSniperActivity, ParticleSniperChoice } from '@/types/learning'
import type { TextDisplaySettings } from '@/types/learning'
import { formatKanaReading } from '@/utils/japaneseText'

interface ParticleSniperProps {
  activity: ParticleSniperActivity
  display: TextDisplaySettings
  className?: string
}

type FeedbackState = 'idle' | 'correct' | 'incorrect'

function getFeedbackState(choice?: ParticleSniperChoice): FeedbackState {
  if (!choice) {
    return 'idle'
  }

  return choice.isCorrect ? 'correct' : 'incorrect'
}

export function ParticleSniper({ activity, display, className = '' }: ParticleSniperProps) {
  const [selectedChoice, setSelectedChoice] = useState<ParticleSniperChoice>()
  const feedbackState = getFeedbackState(selectedChoice)

  useEffect(() => {
    setSelectedChoice(undefined)
  }, [activity.id])

  const gapClasses = {
    idle: 'border-slate-700 bg-slate-950 text-slate-500',
    correct: 'border-emerald-400 bg-emerald-400/15 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.25)]',
    incorrect: 'border-red-400 bg-red-400/15 text-red-100 shadow-[0_0_18px_rgba(248,113,113,0.25)]',
  }[feedbackState]

  return (
    <section className={`rounded-lg border border-slate-800 bg-slate-950/60 p-5 ${className}`}>
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Particle Sniper</p>
          <h3 className="mt-2 text-2xl font-semibold text-paper-light">{activity.prompt}</h3>
          <p className="mt-2 text-sm text-slate-400">{activity.target.english}</p>
        </div>
        <div aria-live="polite" className="min-h-10 text-sm font-semibold">
          {feedbackState === 'correct' ? <span className="text-emerald-300">Locked on</span> : null}
          {feedbackState === 'incorrect' ? <span className="text-red-300">Missed shot</span> : null}
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Target Sentence</p>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-3xl font-semibold leading-relaxed text-paper-light">
          <span>{activity.beforeGap.kanji}</span>
          <span
            className={`inline-flex min-h-12 min-w-16 items-center justify-center rounded-lg border px-4 transition duration-200 ${gapClasses}`}
          >
            {selectedChoice?.particle ?? '__'}
          </span>
          <span>{activity.afterGap.kanji}</span>
        </p>
        <p className="mt-3 text-sm text-slate-400">
          {formatKanaReading(activity.beforeGap.hiragana, display.kanaScript)}{' '}
          {selectedChoice?.particle ?? '__'}{' '}
          {formatKanaReading(activity.afterGap.hiragana, display.kanaScript)}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Choices</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {activity.choices.map((choice) => {
              const isSelected = selectedChoice?.particle === choice.particle

              return (
                <button
                  aria-pressed={isSelected}
                  className={`h-12 rounded-lg border px-5 text-lg font-semibold transition ${
                    isSelected
                      ? 'border-jp-red bg-jp-red/15 text-paper-light'
                      : 'border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-500'
                  }`}
                  key={choice.particle}
                  onClick={() => setSelectedChoice(choice)}
                  type="button"
                >
                  {choice.particle}
                </button>
              )
            })}
          </div>
        </div>

        <button
          className="h-10 rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-300 transition hover:border-slate-500"
          onClick={() => setSelectedChoice(undefined)}
          type="button"
        >
          Reset
        </button>
      </div>

      {selectedChoice ? (
        <div
          className={`mt-4 rounded-lg border p-4 text-sm ${
            selectedChoice.isCorrect
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
              : 'border-red-500/40 bg-red-500/10 text-red-100'
          }`}
        >
          <p className="font-semibold">{selectedChoice.isCorrect ? activity.target.kanji : selectedChoice.particle}</p>
          <p className="mt-2 leading-6">{selectedChoice.explanation}</p>
        </div>
      ) : null}
    </section>
  )
}
