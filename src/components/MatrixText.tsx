import type { MatrixLine, TextDisplaySettings } from '@/types/learning'
import { alignReadings, formatKanaReading } from '@/utils/japaneseText'

interface MatrixTextProps {
  line: MatrixLine
  display: TextDisplaySettings
}

export function MatrixText({ line, display }: MatrixTextProps) {
  const chunks = alignReadings(line.kanji, line.hiragana)

  return (
    <figure className="rounded-lg border border-slate-800 bg-slate-950/70 p-5">
      <p className="flex flex-wrap items-end gap-x-1 gap-y-3 text-3xl font-semibold leading-relaxed text-paper-light sm:text-4xl">
        {chunks.map((chunk) => {
          if (chunk.type !== 'kanji') {
            return <span key={chunk.id}>{chunk.text}</span>
          }

          return (
            <ruby className="ruby-position-over" key={chunk.id}>
              {chunk.text}
              {chunk.reading ? (
                <rt className="text-sm font-medium text-jp-red">{formatKanaReading(chunk.reading, display.kanaScript)}</rt>
              ) : null}
            </ruby>
          )
        })}
      </p>

      {(display.showRomaji || display.showEnglish) && (
        <figcaption className="mt-5 space-y-2 border-t border-slate-800 pt-4">
          {display.showRomaji && <p className="text-sm text-slate-300">{line.romaji}</p>}
          {display.showEnglish && <p className="text-base font-medium text-slate-100">{line.english}</p>}
        </figcaption>
      )}
    </figure>
  )
}
