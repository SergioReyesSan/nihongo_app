import type { MatrixLine, KanaScript, TextDisplaySettings } from '@/types/learning'

export interface ReadingChunk {
  id: string
  text: string
  reading: string
  type: 'kanji' | 'kana' | 'other'
}

export function hiraganaToKatakana(value: string) {
  return value.replace(/[\u3041-\u3096]/g, (character) =>
    String.fromCharCode(character.charCodeAt(0) + 0x60),
  )
}

export function katakanaToHiragana(value: string) {
  return value.replace(/[\u30a1-\u30f6]/g, (character) =>
    String.fromCharCode(character.charCodeAt(0) - 0x60),
  )
}

export function formatKanaReading(value: string, kanaScript: KanaScript) {
  return kanaScript === 'katakana' ? hiraganaToKatakana(value) : value
}

export function getDisplayedReading(line: MatrixLine, settings: Pick<TextDisplaySettings, 'kanaScript'>) {
  return formatKanaReading(line.hiragana, settings.kanaScript)
}

const kanaPattern = /[\u3040-\u30ffー]/
const kanjiPattern = /[\u3400-\u9fff]/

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

export function alignReadings(kanji: string, hiragana: string): ReadingChunk[] {
  const chunks = splitByScript(kanji)
  const normalizedReading = hiragana
  let readingCursor = 0
  const normalizeLiteral = (value: string) => katakanaToHiragana(value)

  return chunks.map((chunk, index) => {
    if (chunk.type === 'kana' || chunk.type === 'other') {
      const normalizedText = normalizeLiteral(chunk.text)

      if (normalizedReading.startsWith(normalizedText, readingCursor)) {
        readingCursor += normalizedText.length
      }

      return {
        ...chunk,
        id: `${index}-${chunk.text}`,
        reading: '',
      }
    }

    const nextLiteral = chunks.slice(index + 1).find((nextChunk) => nextChunk.type !== 'kanji')
    const nextLiteralText = nextLiteral ? normalizeLiteral(nextLiteral.text) : ''
    const nextLiteralIndex = nextLiteralText ? normalizedReading.indexOf(nextLiteralText, readingCursor) : -1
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
