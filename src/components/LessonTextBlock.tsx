import type { MatrixLine, TextDisplaySettings } from '@/types/learning'
import { alignReadings, formatKanaReading } from '@/utils/japaneseText'

interface LessonTextBlockProps {
  line: MatrixLine
  display: TextDisplaySettings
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
  sentenceClassName = 'flex flex-wrap items-end gap-x-1 gap-y-2',
  kanjiClassName = 'text-2xl sm:text-3xl font-semibold text-paper-light',
  readingClassName = 'text-[0.65rem] font-medium uppercase tracking-[0.12em] text-jp-red',
  romajiClassName = 'text-sm text-slate-400',
  englishClassName = 'text-sm text-slate-300',
  compact = false,
}: LessonTextBlockProps) {
  const chunks = alignReadings(line.kanji, line.hiragana)
  const spacingClass = compact ? 'space-y-1' : 'space-y-2'

  return (
    <div className={spacingClass}>
      <p className={sentenceClassName}>
        {chunks.map((chunk) => {
          if (chunk.type !== 'kanji') {
            return <span key={chunk.id}>{chunk.text}</span>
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
      {display.showRomaji ? <p className={romajiClassName}>{line.romaji}</p> : null}
      {display.showEnglish ? <p className={englishClassName}>{line.english}</p> : null}
    </div>
  )
}
