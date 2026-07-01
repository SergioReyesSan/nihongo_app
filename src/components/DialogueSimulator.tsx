import { useEffect, useMemo, useState } from 'react'
import type { DialogueChoice, DialogueNode, DialogueSimulatorActivity } from '@/types/learning'
import type { TextDisplaySettings } from '@/types/learning'
import { LessonTextBlock } from '@/components/LessonTextBlock'

interface DialogueSimulatorProps {
  activity: DialogueSimulatorActivity
  display: TextDisplaySettings
  className?: string
}

interface DialogueTurn {
  choice: DialogueChoice
  node: DialogueNode
}

function sumScore(turns: DialogueTurn[]) {
  return turns.reduce(
    (score, turn) => ({
      hearts: score.hearts + turn.choice.scoreModifier.hearts,
      xp: score.xp + turn.choice.scoreModifier.xp,
    }),
    { hearts: 0, xp: 0 },
  )
}

function formatScore(value: number, suffix: string) {
  if (value > 0) {
    return `+${value} ${suffix}`
  }

  return `${value} ${suffix}`
}

export function DialogueSimulator({ activity, display, className = '' }: DialogueSimulatorProps) {
  const nodesById = useMemo(() => new Map(activity.nodes.map((node) => [node.id, node])), [activity.nodes])
  const [currentNodeId, setCurrentNodeId] = useState(activity.openingNodeId)
  const [turns, setTurns] = useState<DialogueTurn[]>([])

  useEffect(() => {
    setCurrentNodeId(activity.openingNodeId)
    setTurns([])
  }, [activity.id, activity.openingNodeId])

  if (activity.nodes.length === 0) {
    return (
      <section className={`rounded-lg border border-slate-800 bg-slate-950/60 p-5 ${className}`}>
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100">
          Dialogue content is unavailable for this lesson.
        </div>
      </section>
    )
  }

  const currentNode = nodesById.get(currentNodeId) ?? activity.nodes[0]
  const totalScore = sumScore(turns)

  const handleChoose = (choice: DialogueChoice) => {
    setTurns((current) => [...current, { choice, node: currentNode }])
    setCurrentNodeId(choice.nextNodeId ?? currentNode.id)
  }

  const handleReset = () => {
    setCurrentNodeId(activity.openingNodeId)
    setTurns([])
  }

  return (
    <section className={`rounded-lg border border-slate-800 bg-slate-950/60 p-5 ${className}`}>
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Dialogue Simulator</p>
          <h3 className="mt-2 text-2xl font-semibold text-paper-light">{activity.prompt}</h3>
        </div>
        <div className="flex gap-2 text-sm font-semibold">
          <span className="rounded-lg border border-slate-700 px-3 py-2 text-paper-light">
            {formatScore(totalScore.xp, 'XP')}
          </span>
          <span className="rounded-lg border border-slate-700 px-3 py-2 text-paper-light">
            {formatScore(totalScore.hearts, 'Heart')}
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_18rem]">
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Current Line</p>
          <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-jp-red">{currentNode.speaker}</p>
            <div className="mt-3">
              <LessonTextBlock
                englishClassName="text-sm text-slate-400"
                kanjiClassName="text-3xl sm:text-4xl font-semibold leading-none text-paper-light"
                line={currentNode.line}
                compact
                mode="sentence"
                display={display}
                readingClassName="text-xs font-semibold uppercase tracking-[0.18em] text-jp-red"
              />
            </div>
          </div>

          {turns.length > 0 ? (
            <div className="mt-4 grid gap-3" aria-label="Dialogue history">
              {turns.map((turn) => (
                <article className="rounded-lg border border-slate-800 bg-slate-950/80 p-3" key={turn.choice.id}>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">You answered</p>
                  <div className="mt-2">
                    <LessonTextBlock
                      englishClassName="text-sm text-slate-300"
                      kanjiClassName="text-xl font-semibold leading-none text-paper-light"
                      line={turn.choice.response}
                      compact
                      mode="token"
                      display={display}
                      readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
                      romajiClassName="text-sm text-slate-400"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{turn.choice.feedback}</p>
                </article>
              ))}
            </div>
          ) : null}
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Responses</p>
          {currentNode.choices.length > 0 ? (
            <div className="mt-3 grid gap-2">
              {currentNode.choices.map((choice) => (
                <button
                  className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-left transition hover:border-slate-500"
                  key={choice.id}
                  onClick={() => handleChoose(choice)}
                  type="button"
                >
                  <LessonTextBlock
                    englishClassName="text-sm text-slate-300"
                    kanjiClassName="text-xl font-semibold leading-none text-paper-light"
                    line={choice.response}
                    compact
                    mode="token"
                    display={display}
                    readingClassName="text-[10px] font-semibold uppercase tracking-[0.18em] text-jp-red"
                    romajiClassName="mt-1 block text-xs text-slate-400"
                  />
                  <span className="mt-2 flex gap-2 text-xs font-semibold">
                    <span className="text-emerald-300">{formatScore(choice.scoreModifier.xp, 'XP')}</span>
                    <span className={choice.scoreModifier.hearts < 0 ? 'text-red-300' : 'text-slate-400'}>
                      {formatScore(choice.scoreModifier.hearts, 'Heart')}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              Conversation complete.
            </div>
          )}

          <button
            className="mt-4 h-10 w-full rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-300 transition hover:border-slate-500"
            onClick={handleReset}
            type="button"
          >
            Restart
          </button>
        </div>
      </div>
    </section>
  )
}
