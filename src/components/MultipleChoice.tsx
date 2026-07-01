import { useEffect, useState } from 'react'
import type { MultipleChoiceActivity, MultipleChoiceOption } from '@/types/learning'
import type { TextDisplaySettings } from '@/types/learning'
import { LessonTextBlock } from '@/components/LessonTextBlock'

interface MultipleChoiceProps {
  activity: MultipleChoiceActivity
  display: TextDisplaySettings
  className?: string
}

export function MultipleChoice({ activity, display, className = '' }: MultipleChoiceProps) {
  const [selectedOption, setSelectedOption] = useState<MultipleChoiceOption>()

  useEffect(() => {
    setSelectedOption(undefined)
  }, [activity.id])

  return (
    <section className={`rounded-lg border border-slate-800 bg-slate-950/60 p-5 ${className}`}>
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Multiple Choice</p>
          <h3 className="mt-2 text-2xl font-semibold text-paper-light">{activity.prompt}</h3>
          {activity.listeningCue ? (
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950 p-3">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Cue</p>
              <div className="mt-2">
                <LessonTextBlock
                  englishClassName="mt-1 text-sm text-slate-300"
                  kanjiClassName="text-xl font-semibold leading-none text-paper-light"
                  line={activity.listeningCue}
                  mode="token"
                  compact
                  display={display}
                  readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
                />
              </div>
            </div>
          ) : null}
        </div>
        <div aria-live="polite" className="min-h-10 text-sm font-semibold">
          {selectedOption?.isCorrect ? <span className="text-emerald-300">Correct</span> : null}
          {selectedOption && !selectedOption.isCorrect ? <span className="text-red-300">Try again</span> : null}
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {activity.options.map((option) => {
          const isSelected = selectedOption?.id === option.id
          const selectedClasses = option.isCorrect
            ? 'border-emerald-400 bg-emerald-400/15 text-emerald-100'
            : 'border-red-400 bg-red-400/15 text-red-100'

          return (
            <button
              aria-pressed={isSelected}
              className={`rounded-lg border p-4 text-left transition ${
                isSelected
                  ? selectedClasses
                  : 'border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-500'
              }`}
              key={option.id}
              onClick={() => setSelectedOption(option)}
              type="button"
            >
              <LessonTextBlock
                englishClassName="mt-2 block text-sm text-slate-300"
                kanjiClassName="text-xl font-semibold leading-none text-paper-light"
                line={option.choice}
                mode="token"
                compact
                display={display}
                readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
                romajiClassName="mt-1 block text-sm text-slate-400"
              />
            </button>
          )
        })}
      </div>

      {selectedOption ? (
        <div
          className={`mt-4 rounded-lg border p-4 text-sm ${
            selectedOption.isCorrect
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
              : 'border-red-500/40 bg-red-500/10 text-red-100'
          }`}
        >
          <p className="font-semibold">{selectedOption.choice.kanji}</p>
          <p className="mt-2 leading-6">{selectedOption.feedback}</p>
        </div>
      ) : null}
    </section>
  )
}
