import type { MatrixLine } from '@/types/learning'

interface MatrixTextProps {
  line: MatrixLine
  showEnglish: boolean
  showRomaji: boolean
}

interface ReadingChunk {
  id: string
  text: string
  reading: string
  type: 'kanji' | 'kana' | 'other'
}

const kanaPattern = /[\u3040-\u30ffー]/
const kanjiPattern = /[\u3400-\u9fff]/

function katakanaToHiragana(value: string) {
  return value.replace(/[\u30a1-\u30f6]/g, (character) =>
    String.fromCharCode(character.charCodeAt(0) - 0x60),
  )
}

function getCharacterType(character: string): ReadingChunk['type'] {
  if (kanjiPattern.test(character)) {
    return 'kanji'
  }

  if (kanaPattern.test(character)) {
    return 'kana'
  }

  return 'other'
}

function splitByScript(value: string) {
  const chunks: Array<Omit<ReadingChunk, 'id' | 'reading'>> = []

  for (const character of value) {
    const type = getCharacterType(character)
    const previous = chunks[chunks.length - 1]

    if (previous && previous.type === type) {
      previous.text += character
    } else {
      chunks.push({ text: character, type })
    }
  }

  return chunks
}

function alignReadings(kanji: string, hiragana: string): ReadingChunk[] {
  const chunks = splitByScript(kanji)
  const normalizedReading = katakanaToHiragana(hiragana)
  let readingCursor = 0

  return chunks.map((chunk, index) => {
    if (chunk.type === 'kana' || chunk.type === 'other') {
      const normalizedText = katakanaToHiragana(chunk.text)

      if (normalizedReading.startsWith(normalizedText, readingCursor)) {
        readingCursor += normalizedText.length
      }

      return {
        ...chunk,
        id: `${index}-${chunk.text}`,
        reading: '',
      }
    }

    const nextLiteral = chunks
      .slice(index + 1)
      .find((nextChunk) => nextChunk.type !== 'kanji')
    const nextLiteralText = nextLiteral ? katakanaToHiragana(nextLiteral.text) : ''
    const nextLiteralIndex = nextLiteralText
      ? normalizedReading.indexOf(nextLiteralText, readingCursor)
      : -1
    const readingEnd = nextLiteralIndex >= 0 ? nextLiteralIndex : normalizedReading.length
    const reading = normalizedReading.slice(readingCursor, readingEnd)

    readingCursor = readingEnd

    return {
      ...chunk,
      id: `${index}-${chunk.text}`,
      reading,
    }
  })
}

export function MatrixText({ line, showEnglish, showRomaji }: MatrixTextProps) {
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
              {chunk.reading && <rt className="text-sm font-medium text-jp-red">{chunk.reading}</rt>}
            </ruby>
          )
        })}
      </p>

      {(showRomaji || showEnglish) && (
        <figcaption className="mt-5 space-y-2 border-t border-slate-800 pt-4">
          {showRomaji && <p className="text-sm text-slate-300">{line.romaji}</p>}
          {showEnglish && <p className="text-base font-medium text-slate-100">{line.english}</p>}
        </figcaption>
      )}
    </figure>
  )
}