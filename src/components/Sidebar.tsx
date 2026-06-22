import type { JLPTLevel } from '@/types/learning'
import { useLevelProgress } from '@/hooks/useLevelProgress'

interface SidebarProps {
  activeLevel: JLPTLevel
  onSelectLevel: (level: JLPTLevel) => void
}

const ringRadius = 18
const ringCircumference = 2 * Math.PI * ringRadius

export function Sidebar({ activeLevel, onSelectLevel }: SidebarProps) {
  const levels = useLevelProgress()

  return (
    <aside className="w-full border-b border-slate-800 bg-slate-950/80 p-4 text-slate-100 backdrop-blur lg:min-h-screen lg:w-80 lg:border-b-0 lg:border-r lg:p-6">
      <div className="flex items-center justify-between gap-4 lg:block">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-jp-red">Nihongo Flow</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-paper-light">JLPT Mastery</h1>
        </div>
        <div className="rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 lg:mt-4 lg:inline-flex">
          N5 - N1
        </div>
      </div>

      <nav aria-label="JLPT levels" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {levels.map((level) => {
          const isActive = level.level === activeLevel
          const ringOffset = ringCircumference * (1 - level.percentComplete / 100)

          return (
            <button
              aria-pressed={isActive}
              className={`group flex min-h-24 items-center gap-4 rounded-lg border p-4 text-left transition duration-200 ${
                isActive
                  ? 'border-jp-red bg-slate-900 shadow-lg shadow-jp-red/10'
                  : 'border-slate-800 bg-slate-900/55 hover:border-slate-600 hover:bg-slate-900'
              }`}
              key={level.level}
              onClick={() => onSelectLevel(level.level)}
              type="button"
            >
              <span className="relative grid h-12 w-12 shrink-0 place-items-center">
                <svg aria-hidden="true" className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
                  <circle
                    className="stroke-slate-800"
                    cx="24"
                    cy="24"
                    fill="none"
                    r={ringRadius}
                    strokeWidth="5"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    fill="none"
                    r={ringRadius}
                    stroke={level.color}
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    strokeWidth="5"
                  />
                </svg>
                <span className="absolute text-sm font-bold text-paper-light">{level.percentComplete}%</span>
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-lg font-semibold text-paper-light">{level.level}</span>
                  <span className="text-xs text-slate-400">
                    {level.completedLessons}/{level.totalLessons}
                  </span>
                </span>
                <span className="mt-1 block text-sm font-medium text-slate-200">{level.title}</span>
                <span className="mt-1 block text-xs text-slate-400">{level.focus}</span>
              </span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
