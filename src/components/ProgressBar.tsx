interface ProgressBarProps {
  className?: string
  currentLabel?: string
  label: string
  max: number
  value: number
}

function clampProgress(value: number, max: number) {
  if (max <= 0) {
    return 0
  }

  return Math.min(100, Math.max(0, Math.round((value / max) * 100)))
}

export function ProgressBar({ className = '', currentLabel, label, max, value }: ProgressBarProps) {
  const percentComplete = clampProgress(value, max)

  return (
    <div className={className}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
          {currentLabel ? <p className="mt-2 text-lg font-semibold text-paper-light">{currentLabel}</p> : null}
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-paper-light">{percentComplete}%</p>
          <p className="text-xs text-slate-400">
            {value}/{max} complete
          </p>
        </div>
      </div>

      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={value}
        className="mt-4 h-3 overflow-hidden rounded-full border border-slate-700 bg-slate-950"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-jp-red shadow-[0_0_18px_rgba(220,38,38,0.45)] transition-[width] duration-700 ease-out"
          style={{ width: `${percentComplete}%` }}
        />
      </div>
    </div>
  )
}