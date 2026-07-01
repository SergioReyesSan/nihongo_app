import type { MatrixLine, TextDisplaySettings } from '@/types/learning'
import { alignReadings, formatKanaReading } from '@/utils/japaneseText'

interface LessonTextBlockProps {
  line: MatrixLine
  display: TextDisplaySettings
  mode?: 'sentence' | 'token'
  sentenceClassName?: string
  kanjiClassName?: string
  readingClassName?: string
  romajiClassName?: string
  englishClassName?: string
  compact?: boolean
}

export function LessonTextBlock({
  line,
  display,
  mode = 'sentence',
  sentenceClassName = 'flex flex-wrap items-end gap-x-1 gap-y-1',
  kanjiClassName = 'text-3xl sm:text-4xl font-semibold leading-none text-paper-light',
  readingClassName = 'text-[0.55rem] font-medium leading-none uppercase tracking-[0.12em] text-jp-red',
  romajiClassName = 'text-sm leading-6 text-slate-400',
  englishClassName = 'text-sm leading-6 text-slate-300',
  compact = false,
}: LessonTextBlockProps) {
  const chunks = alignReadings(line.kanji, line.hiragana)
  const spacingClass = compact ? 'space-y-1' : 'space-y-2'

  return (
    <div className={spacingClass}>
      {mode === 'sentence' ? (
        <p className={sentenceClassName}>
          {chunks.map((chunk) => {
            if (chunk.type !== 'kanji') {
              return <span className="leading-none" key={chunk.id}>{chunk.text}</span>
            }

            return (
              <ruby className={`ruby-position-over ${kanjiClassName}`} key={chunk.id}>
                {chunk.text}
                {chunk.reading ? (
                  <rt className={readingClassName}>{formatKanaReading(chunk.reading, display.kanaScript)}</rt>
                ) : null}
              </ruby>
            )
          })}
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-center">
          {chunks.map((chunk) => {
            if (chunk.type !== 'kanji') {
              return (
                <span className="inline-flex flex-col items-center justify-center leading-none" key={chunk.id}>
                  {chunk.text}
                </span>
              )
            }

            return (
              <span className="inline-flex flex-col items-center justify-center leading-none" key={chunk.id}>
                {chunk.reading ? (
                  <span className={`${readingClassName} block whitespace-nowrap text-center`}>
                    {formatKanaReading(chunk.reading, display.kanaScript)}
                  </span>
                ) : null}
                <span className={`${kanjiClassName} block whitespace-nowrap text-center`}>{chunk.text}</span>
              </span>
            )
          })}
        </div>
      )}
      {display.showRomaji || display.showEnglish ? (
        <div className="w-full space-y-1 text-center">
          {display.showRomaji ? <p className={romajiClassName}>{line.romaji}</p> : null}
          {display.showEnglish ? <p className={englishClassName}>{line.english}</p> : null}
        </div>
      ) : null}
    </div>
  )
}
