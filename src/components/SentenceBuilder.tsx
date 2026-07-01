import { useEffect, useState } from 'react'
import type { SentenceBuilderActivity, SentenceBuilderToken } from '@/types/learning'
import type { TextDisplaySettings } from '@/types/learning'
import { LessonTextBlock } from '@/components/LessonTextBlock'

interface SentenceBuilderProps {
  activity: SentenceBuilderActivity
  display: TextDisplaySettings
  className?: string
}

type EvaluationState = 'idle' | 'correct' | 'incorrect'

function createHash(value: string) {
  return value.split('').reduce((hash, character) => hash + character.charCodeAt(0), 0)
}

function shuffleTokens(tokens: SentenceBuilderToken[], seed: string) {
  return [...tokens].sort((left, right) => {
    const leftScore = createHash(`${seed}-${left.id}`)
    const rightScore = createHash(`${seed}-${right.id}`)

    return leftScore - rightScore
  })
}

function evaluateSelection(selectedTokens: SentenceBuilderToken[], solutionTokenIds: string[]) {
  if (selectedTokens.length !== solutionTokenIds.length) {
    return false
  }

  return selectedTokens.every((token, index) => token.id === solutionTokenIds[index])
}

export function SentenceBuilder({ activity, display, className = '' }: SentenceBuilderProps) {
  const [availableTokens, setAvailableTokens] = useState(() => shuffleTokens(activity.tokens, activity.id))
  const [selectedTokens, setSelectedTokens] = useState<SentenceBuilderToken[]>([])
  const [evaluation, setEvaluation] = useState<EvaluationState>('idle')

  useEffect(() => {
    setAvailableTokens(shuffleTokens(activity.tokens, activity.id))
    setSelectedTokens([])
    setEvaluation('idle')
  }, [activity])

  const handleSelectToken = (token: SentenceBuilderToken) => {
    setSelectedTokens((current) => [...current, token])
    setAvailableTokens((current) => current.filter((availableToken) => availableToken.id !== token.id))
    setEvaluation('idle')
  }

  const handleRemoveToken = (token: SentenceBuilderToken) => {
    setAvailableTokens((current) => [...current, token])
    setSelectedTokens((current) => current.filter((selectedToken) => selectedToken.id !== token.id))
    setEvaluation('idle')
  }

  const handleEvaluate = () => {
    setEvaluation(evaluateSelection(selectedTokens, activity.solutionTokenIds) ? 'correct' : 'incorrect')
  }

  const handleReset = () => {
    setAvailableTokens(shuffleTokens(activity.tokens, activity.id))
    setSelectedTokens([])
    setEvaluation('idle')
  }

  const selectedSentence = selectedTokens.map((token) => token.line.kanji).join('')

  return (
    <section className={`rounded-lg border border-slate-800 bg-slate-950/60 p-5 ${className}`}>
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Sentence Builder</p>
          <h3 className="mt-2 text-2xl font-semibold text-paper-light">{activity.prompt}</h3>
          <div className="mt-2">
            <LessonTextBlock
              englishClassName="mt-1 text-sm text-slate-300"
              kanjiClassName="text-2xl sm:text-3xl font-semibold leading-none text-paper-light"
              line={activity.target}
              compact
              mode="sentence"
              display={display}
              readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
            />
          </div>
        </div>
        <div aria-live="polite" className="min-h-10 text-sm font-semibold">
          {evaluation === 'correct' ? <span className="text-emerald-300">Correct</span> : null}
          {evaluation === 'incorrect' ? <span className="text-red-300">Try again</span> : null}
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Answer</p>
        <div className="mt-3 flex min-h-24 flex-wrap content-start gap-2">
          {selectedTokens.length > 0 ? (
            selectedTokens.map((token) => (
              <button
                className="rounded-lg border border-jp-red/60 bg-jp-red/15 px-3 py-2 text-left text-paper-light transition hover:border-jp-red"
                key={token.id}
                onClick={() => handleRemoveToken(token)}
                type="button"
              >
                <LessonTextBlock
                  englishClassName="block text-xs text-slate-300"
                  kanjiClassName="text-lg font-semibold leading-none text-paper-light"
                  line={token.line}
                  compact
                  mode="token"
                  display={display}
                  readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
                  romajiClassName="block text-xs text-slate-300"
                />
              </button>
            ))
          ) : (
            <span className="text-sm text-slate-500">...</span>
          )}
        </div>
        <p className="mt-3 min-h-6 text-sm text-slate-300">{selectedSentence}</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Tokens</p>
          <div className="mt-3 flex min-h-20 flex-wrap gap-2">
            {availableTokens.map((token) => (
              <button
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-left text-slate-100 transition hover:border-slate-500"
                key={token.id}
                onClick={() => handleSelectToken(token)}
                type="button"
              >
                <LessonTextBlock
                  englishClassName="block text-xs text-slate-300"
                  kanjiClassName="text-lg font-semibold leading-none text-paper-light"
                  line={token.line}
                  compact
                  mode="token"
                  display={display}
                  readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
                  romajiClassName="block text-xs text-slate-400"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 sm:justify-end">
          <button
            className="h-10 rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-300 transition hover:border-slate-500"
            onClick={handleReset}
            type="button"
          >
            Reset
          </button>
          <button
            className="h-10 rounded-lg border border-jp-red bg-jp-red px-4 text-sm font-semibold text-white transition hover:bg-red-700"
            onClick={handleEvaluate}
            type="button"
          >
            Check
          </button>
        </div>
      </div>
    </section>
  )
}
