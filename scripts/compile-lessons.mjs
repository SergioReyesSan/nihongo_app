import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { parse as parseToml, stringify as stringifyToml } from '@iarna/toml'

const lessonRoots = [
  { root: path.resolve('src/data/lessons'), priority: 0 },
  { root: path.resolve('backup'), priority: 1 },
]

const levels = ['n5', 'n4', 'n3', 'n2', 'n1']
const lessonExtensions = new Set(['.toml', '.yaml', '.yml'])
const allLessons = []

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toStringValue(value) {
  return value == null ? '' : String(value)
}

const punctuationMap = {
  '。': '.',
  '、': ',',
  '！': '!',
  '？': '?',
}

const specialExactRomajiEntries = new Set([
  'こんにちは',
  'こんばんは',
  'はじめまして',
  'この',
  'その',
  'あの',
  'どの',
])

const digraphMap = new Map([
  ['きゃ', 'kya'],
  ['きゅ', 'kyu'],
  ['きょ', 'kyo'],
  ['ぎゃ', 'gya'],
  ['ぎゅ', 'gyu'],
  ['ぎょ', 'gyo'],
  ['しゃ', 'sha'],
  ['しゅ', 'shu'],
  ['しょ', 'sho'],
  ['じゃ', 'ja'],
  ['じゅ', 'ju'],
  ['じょ', 'jo'],
  ['ちゃ', 'cha'],
  ['ちゅ', 'chu'],
  ['ちょ', 'cho'],
  ['にゃ', 'nya'],
  ['にゅ', 'nyu'],
  ['にょ', 'nyo'],
  ['ひゃ', 'hya'],
  ['ひゅ', 'hyu'],
  ['ひょ', 'hyo'],
  ['びゃ', 'bya'],
  ['びゅ', 'byu'],
  ['びょ', 'byo'],
  ['ぴゃ', 'pya'],
  ['ぴゅ', 'pyu'],
  ['ぴょ', 'pyo'],
  ['みゃ', 'mya'],
  ['みゅ', 'myu'],
  ['みょ', 'myo'],
  ['りゃ', 'rya'],
  ['りゅ', 'ryu'],
  ['りょ', 'ryo'],
  ['ふぁ', 'fa'],
  ['ふぃ', 'fi'],
  ['ふぇ', 'fe'],
  ['ふぉ', 'fo'],
  ['てぃ', 'ti'],
  ['でぃ', 'di'],
  ['とぅ', 'tu'],
  ['どぅ', 'du'],
  ['しぇ', 'she'],
  ['ちぇ', 'che'],
  ['じぇ', 'je'],
  ['うぃ', 'wi'],
  ['うぇ', 'we'],
  ['うぉ', 'wo'],
  ['ゔぁ', 'va'],
  ['ゔぃ', 'vi'],
  ['ゔぇ', 've'],
  ['ゔぉ', 'vo'],
  ['ゔゅ', 'vyu'],
  ['くぁ', 'kwa'],
  ['くぃ', 'kwi'],
  ['くぇ', 'kwe'],
  ['くぉ', 'kwo'],
  ['ぐぁ', 'gwa'],
  ['ぐぃ', 'gwi'],
  ['ぐぇ', 'gwe'],
  ['ぐぉ', 'gwo'],
])

const kanaMap = new Map([
  ['あ', 'a'],
  ['い', 'i'],
  ['う', 'u'],
  ['え', 'e'],
  ['お', 'o'],
  ['か', 'ka'],
  ['き', 'ki'],
  ['く', 'ku'],
  ['け', 'ke'],
  ['こ', 'ko'],
  ['さ', 'sa'],
  ['し', 'shi'],
  ['す', 'su'],
  ['せ', 'se'],
  ['そ', 'so'],
  ['た', 'ta'],
  ['ち', 'chi'],
  ['つ', 'tsu'],
  ['て', 'te'],
  ['と', 'to'],
  ['な', 'na'],
  ['に', 'ni'],
  ['ぬ', 'nu'],
  ['ね', 'ne'],
  ['の', 'no'],
  ['は', 'ha'],
  ['ひ', 'hi'],
  ['ふ', 'fu'],
  ['へ', 'he'],
  ['ほ', 'ho'],
  ['ま', 'ma'],
  ['み', 'mi'],
  ['む', 'mu'],
  ['め', 'me'],
  ['も', 'mo'],
  ['や', 'ya'],
  ['ゆ', 'yu'],
  ['よ', 'yo'],
  ['ら', 'ra'],
  ['り', 'ri'],
  ['る', 'ru'],
  ['れ', 're'],
  ['ろ', 'ro'],
  ['わ', 'wa'],
  ['ゐ', 'wi'],
  ['ゑ', 'we'],
  ['を', 'o'],
  ['ん', 'n'],
  ['が', 'ga'],
  ['ぎ', 'gi'],
  ['ぐ', 'gu'],
  ['げ', 'ge'],
  ['ご', 'go'],
  ['ざ', 'za'],
  ['じ', 'ji'],
  ['ず', 'zu'],
  ['ぜ', 'ze'],
  ['ぞ', 'zo'],
  ['だ', 'da'],
  ['ぢ', 'ji'],
  ['づ', 'zu'],
  ['で', 'de'],
  ['ど', 'do'],
  ['ば', 'ba'],
  ['び', 'bi'],
  ['ぶ', 'bu'],
  ['べ', 'be'],
  ['ぼ', 'bo'],
  ['ぱ', 'pa'],
  ['ぴ', 'pi'],
  ['ぷ', 'pu'],
  ['ぺ', 'pe'],
  ['ぽ', 'po'],
  ['ぁ', 'a'],
  ['ぃ', 'i'],
  ['ぅ', 'u'],
  ['ぇ', 'e'],
  ['ぉ', 'o'],
  ['ゃ', 'ya'],
  ['ゅ', 'yu'],
  ['ょ', 'yo'],
  ['ゎ', 'wa'],
  ['ゔ', 'vu'],
])

function normalizeKanaString(text) {
  return toStringValue(text)
    .normalize('NFKC')
    .replace(/[\u30a1-\u30f6]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/ー/g, 'ー')
}

function isSeparator(char) {
  return char === ' ' || char === '\n' || char === '\r' || char === '\t'
}

function isPunctuation(char) {
  return Object.prototype.hasOwnProperty.call(punctuationMap, char)
}

function isKanaChar(char) {
  return /[ぁ-ゖゝゞゟ゠-ヿ]/u.test(char) || char === 'ー'
}

function joinRomajiTokens(tokens) {
  let output = ''

  for (const token of tokens) {
    if (!token) continue

    if (token === '.' || token === ',' || token === '!' || token === '?') {
      output = output.trimEnd()
      output += token
      output += ' '
      continue
    }

    output += `${token} `
  }

  return output.trim()
}

function romanizeKanaChunk(chunk, { splitParticles }) {
  const input = normalizeKanaString(chunk)
  const tokens = []
  let current = ''
  let geminateNext = false
  let i = 0

  const flush = () => {
    if (current) {
      tokens.push(current)
      current = ''
    }
  }

  const isParticleStart = (index, char) => {
    if (!splitParticles) return false
    if (index === 0) return false
    const prev = input[index - 1]
    if (isSeparator(prev) || isPunctuation(prev)) return false
    if (char === 'の') {
      const prevPrev = input[index - 1]
      if ('こそあど'.includes(prevPrev)) return false
    }
    return char === 'は' || char === 'へ' || char === 'を' || char === 'の'
  }

  while (i < input.length) {
    const char = input[i]

    if (isSeparator(char)) {
      flush()
      i += 1
      continue
    }

    if (isPunctuation(char)) {
      flush()
      tokens.push(punctuationMap[char])
      i += 1
      continue
    }

    if (char === 'っ') {
      geminateNext = true
      i += 1
      continue
    }

    if (isParticleStart(i, char)) {
      flush()
      const particleRomaji = {
        は: 'wa',
        へ: 'e',
        を: 'o',
        の: 'no',
      }[char]
      tokens.push(particleRomaji)
      i += 1
      continue
    }

    if (char === 'ん') {
      const next = input[i + 1] ?? ''
      const nextPair = next ? input.slice(i + 1, i + 3) : ''
      const nextRomaji = digraphMap.get(nextPair) ?? kanaMap.get(next) ?? ''
      const needsApostrophe = /^[aiueoy]/.test(nextRomaji)
      current += needsApostrophe ? "n'" : 'n'
      i += 1
      continue
    }

    const pair = input.slice(i, i + 2)
    const pairRomaji = digraphMap.get(pair)
    if (pairRomaji) {
      current += geminateNext ? pairRomaji[0] + pairRomaji : pairRomaji
      geminateNext = false
      i += 2
      continue
    }

    const singleRomaji = kanaMap.get(char)
    if (singleRomaji) {
      const nextChar = input[i + 1] ?? ''
      if (char === 'ー') {
        const lastVowel = current.match(/[aeiou]$/)?.[0]
        if (lastVowel) {
          current += lastVowel
        }
      } else {
        current += geminateNext ? singleRomaji[0] + singleRomaji : singleRomaji
        geminateNext = false
      }
      i += 1
      continue
    }

    current += char
    i += 1
  }

  flush()
  return joinRomajiTokens(tokens.concat(current ? [current] : []))
}

function collectRomanizationEntries(lesson) {
  return [...specialExactRomajiEntries]
    .map((text) => ({ text, splitParticles: false }))
    .sort((a, b) => b.text.length - a.text.length)
}

function romanizeText(text, entries) {
  const input = normalizeKanaString(text)
  if (!input) return ''

  const tokens = []
  let i = 0

  while (i < input.length) {
    const char = input[i]

    if (isSeparator(char)) {
      i += 1
      continue
    }

    if (isPunctuation(char)) {
      tokens.push(punctuationMap[char])
      i += 1
      continue
    }

    let matched = null
    for (const entry of entries) {
      if (input.startsWith(entry.text, i)) {
        matched = entry
        break
      }
    }

    if (matched) {
      tokens.push(romanizeKanaChunk(matched.text, { splitParticles: matched.splitParticles }))
      i += matched.text.length
      continue
    }

    const remaining = input.slice(i)
    const nextPunctuationIndex = [...remaining].findIndex((segmentChar) => isSeparator(segmentChar) || isPunctuation(segmentChar))
    const chunk = nextPunctuationIndex === -1 ? remaining : remaining.slice(0, nextPunctuationIndex)
    tokens.push(romanizeKanaChunk(chunk, { splitParticles: true }))
    i += chunk.length
  }

  return joinRomajiTokens(tokens)
}

function toRomajiValue(value, entries) {
  const source = isObject(value) ? value : {}

  return {
    kanji: toStringValue(source.kanji),
    hiragana: toStringValue(source.hiragana),
    romaji: romanizeText(source.hiragana, entries),
    english: toStringValue(source.english),
  }
}

function normalizeLevelValue(value, fallbackLevel) {
  const upper = toStringValue(value).toUpperCase()
  if (['N5', 'N4', 'N3', 'N2', 'N1'].includes(upper)) return upper
  return fallbackLevel.toUpperCase()
}

function inferActivityType(activity) {
  const rawType = toStringValue(activity?.type)

  switch (rawType) {
    case 'dialogue_simulator':
      return 'dialogue_branch'
    case 'dialogue_branch':
    case 'multiple_choice':
    case 'particle_sniper':
    case 'reading_matrix':
    case 'sentence_builder':
      return rawType
    default:
      break
  }

  if (Array.isArray(activity?.nodes) && activity.nodes.length > 0) return 'dialogue_branch'
  if (Array.isArray(activity?.choices) && (activity.beforeGap || activity.afterGap)) return 'particle_sniper'
  if (Array.isArray(activity?.questions) || Array.isArray(activity?.passage)) return 'reading_matrix'
  if (Array.isArray(activity?.tokens)) return 'sentence_builder'
  if (Array.isArray(activity?.options)) return 'multiple_choice'

  return 'multiple_choice'
}

function toMatrixLine(value, entries) {
  return toRomajiValue(value, entries)
}

function normalizeSentenceBuilderActivity(activity, entries) {
  const tokens = Array.isArray(activity.tokens)
    ? activity.tokens.map((token) => ({
        id: toStringValue(token.id),
        line: toMatrixLine(token.line, entries),
      }))
    : []

  return {
    id: toStringValue(activity.id),
    type: 'sentence_builder',
    prompt: toStringValue(activity.prompt),
    target: toMatrixLine(activity.target, entries),
    tokens,
    solutionTokenIds: Array.isArray(activity.solutionTokenIds)
      ? activity.solutionTokenIds.map(toStringValue)
      : [],
    feedback: toStringValue(activity.feedback),
  }
}

function normalizeParticleSniperActivity(activity, entries) {
  const choices = Array.isArray(activity.choices)
    ? activity.choices.map((choice) => ({
        id: toStringValue(choice.id),
        particle: toStringValue(choice.particle),
        romaji:
          toStringValue(choice.romaji).trim().toLowerCase() === 'tbd'
            ? romanizeText(choice.particle, entries)
            : toStringValue(choice.romaji),
        isCorrect: Boolean(choice.isCorrect),
        explanation: toStringValue(choice.explanation),
        feedback: toStringValue(choice.feedback),
      }))
    : []

  return {
    id: toStringValue(activity.id),
    type: 'particle_sniper',
    prompt: toStringValue(activity.prompt),
    target: toMatrixLine(activity.target, entries),
    beforeGap: toMatrixLine(activity.beforeGap, entries),
    afterGap: toMatrixLine(activity.afterGap, entries),
    choices,
  }
}

function normalizeMultipleChoiceActivity(activity, entries) {
  const options = Array.isArray(activity.options)
    ? activity.options.map((option) => ({
        id: toStringValue(option.id),
        choice: toMatrixLine(option.choice, entries),
        isCorrect: Boolean(option.isCorrect),
        feedback: toStringValue(option.feedback),
      }))
    : []

  const normalized = {
    id: toStringValue(activity.id),
    type: 'multiple_choice',
    prompt: toStringValue(activity.prompt),
    options,
  }

  if (activity.listeningCue) {
    normalized.listeningCue = toMatrixLine(activity.listeningCue, entries)
  }

  return normalized
}

function normalizeDialogueBranchActivity(activity, entries) {
  const nodes = Array.isArray(activity.nodes)
    ? activity.nodes.map((node) => ({
        id: toStringValue(node.id),
        speaker: toStringValue(node.speaker),
        line: toMatrixLine(node.line, entries),
        choices: Array.isArray(node.choices)
          ? node.choices.map((choice) => ({
              id: toStringValue(choice.id),
              feedback: toStringValue(choice.feedback),
              ...(choice.nextNodeId == null ? {} : { nextNodeId: toStringValue(choice.nextNodeId) }),
              response: toMatrixLine(choice.response, entries),
              scoreModifier: {
                hearts: Number.isFinite(choice.scoreModifier?.hearts) ? choice.scoreModifier.hearts : 0,
                xp: Number.isFinite(choice.scoreModifier?.xp) ? choice.scoreModifier.xp : 0,
              },
            }))
          : [],
      }))
    : []

  return {
    id: toStringValue(activity.id),
    type: 'dialogue_branch',
    prompt: toStringValue(activity.prompt),
    openingNodeId: toStringValue(activity.openingNodeId),
    nodes,
  }
}

function normalizeReadingMatrixActivity(activity, entries) {
  const questions = Array.isArray(activity.questions)
    ? activity.questions.map((question) => ({
        id: toStringValue(question.id),
        line: toMatrixLine(question.line, entries),
        prompt: toStringValue(question.prompt),
        options: Array.isArray(question.options)
          ? question.options.map((option) => ({
              id: toStringValue(option.id),
              choice: toMatrixLine(option.choice, entries),
              isCorrect: Boolean(option.isCorrect),
              feedback: toStringValue(option.feedback),
            }))
          : [],
      }))
    : []

  return {
    id: toStringValue(activity.id),
    type: 'reading_matrix',
    prompt: toStringValue(activity.prompt),
    passage: Array.isArray(activity.passage) ? activity.passage.map((line) => toMatrixLine(line, entries)) : [],
    questions,
  }
}

function normalizeActivity(activity, entries) {
  switch (inferActivityType(activity)) {
    case 'sentence_builder':
      return normalizeSentenceBuilderActivity(activity, entries)
    case 'particle_sniper':
      return normalizeParticleSniperActivity(activity, entries)
    case 'multiple_choice':
      return normalizeMultipleChoiceActivity(activity, entries)
    case 'dialogue_branch':
      return normalizeDialogueBranchActivity(activity, entries)
    case 'reading_matrix':
      return normalizeReadingMatrixActivity(activity, entries)
    default:
      return {
        id: toStringValue(activity?.id),
        type: inferActivityType(activity),
        prompt: toStringValue(activity?.prompt),
      }
  }
}

function normalizeLesson(lesson, fallbackLevel) {
  const entries = collectRomanizationEntries(lesson)
  const normalized = {
    id: toStringValue(lesson.id),
    level: normalizeLevelValue(lesson.level, fallbackLevel),
    title: toStringValue(lesson.title),
    vocabulary: Array.isArray(lesson.vocabulary) ? lesson.vocabulary.map((line) => toMatrixLine(line, entries)) : [],
    activities: Array.isArray(lesson.activities) ? lesson.activities.map((activity) => normalizeActivity(activity, entries)) : [],
  }

  if (lesson.scenario) normalized.scenario = toStringValue(lesson.scenario)
  if (Array.isArray(lesson.canDoStatements) && lesson.canDoStatements.length > 0) {
    normalized.canDoStatements = lesson.canDoStatements.map(toStringValue)
  }
  if (Array.isArray(lesson.culturalNotes) && lesson.culturalNotes.length > 0) {
    normalized.culturalNotes = lesson.culturalNotes.map(toStringValue)
  }
  if (Array.isArray(lesson.grammarDetails) && lesson.grammarDetails.length > 0) {
    normalized.grammarDetails = lesson.grammarDetails.map((detail) => ({
      pattern: toStringValue(detail.pattern),
      meaning: toStringValue(detail.meaning),
      example: toMatrixLine(detail.example, entries),
    }))
  }
  if (Array.isArray(lesson.grammarPoints) && lesson.grammarPoints.length > 0) {
    normalized.grammarPoints = lesson.grammarPoints.map(toStringValue)
  }
  if (Array.isArray(lesson.practiceLines) && lesson.practiceLines.length > 0) {
    normalized.practiceLines = lesson.practiceLines.map((line) => toMatrixLine(line, entries))
  }

  return normalized
}

function parseLessonFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  if (filePath.endsWith('.toml')) return parseToml(content)
  if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) return YAML.parse(content)
  throw new Error(`Unsupported lesson file type: ${filePath}`)
}

function collectLessonCandidates(level) {
  const candidates = new Map()

  for (const { root, priority } of lessonRoots) {
    const levelDir = path.join(root, level)
    if (!fs.existsSync(levelDir)) continue

    for (const file of fs.readdirSync(levelDir)) {
      const ext = path.extname(file).toLowerCase()
      if (!lessonExtensions.has(ext)) continue

      const baseName = path.basename(file, ext)
      const filePath = path.join(levelDir, file)

      if (!candidates.has(baseName)) {
        candidates.set(baseName, [])
      }

      candidates.get(baseName).push({
        filePath,
        baseName,
        priority,
        ext,
      })
    }
  }

  return [...candidates.entries()]
    .map(([baseName, files]) => ({
      baseName,
      files: files.sort((a, b) => {
        if (a.priority !== b.priority) return a.priority - b.priority
        if (a.ext !== b.ext) {
          if (a.ext === '.toml') return -1
          if (b.ext === '.toml') return 1
        }
        return a.filePath.localeCompare(b.filePath)
      }),
    }))
    .sort((a, b) => a.baseName.localeCompare(b.baseName))
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
  }
}

function writeLessonToml(levelDir, baseName, lesson) {
  const tomlPath = path.join(levelDir, `${baseName}.toml`)
  const tomlContent = stringifyToml(lesson).trimEnd() + '\n'
  fs.writeFileSync(tomlPath, tomlContent, 'utf8')
}

for (const level of levels) {
  const sourceLevelDir = path.join(lessonRoots[0].root, level)
  if (!fs.existsSync(sourceLevelDir) && !fs.existsSync(path.join(lessonRoots[1].root, level))) {
    continue
  }

  ensureDir(sourceLevelDir)
  const lessonGroups = collectLessonCandidates(level)
  const lessons = []
  const lessonsById = new Set()

  for (const { baseName, files } of lessonGroups) {
    let parsedLesson = null
    let sourcePath = null
    let lastError = null

    for (const candidate of files) {
      try {
        const lesson = parseLessonFile(candidate.filePath)
        parsedLesson = lesson
        sourcePath = candidate.filePath
        break
      } catch (error) {
        lastError = error
      }
    }

    if (!parsedLesson) {
      console.error(`Failed to parse lesson group ${level}/${baseName}`)
      if (lastError) console.error(lastError)
      process.exit(1)
    }

    const normalizedLesson = normalizeLesson(parsedLesson, level)
    if (lessonsById.has(normalizedLesson.id)) {
      console.warn(
        `Skipping duplicate lesson id ${normalizedLesson.id} from ${sourcePath ?? `${level}/${baseName}`}`,
      )
      continue
    }

    writeLessonToml(sourceLevelDir, baseName, normalizedLesson)
    lessons.push(normalizedLesson)
    lessonsById.add(normalizedLesson.id)
    allLessons.push(normalizedLesson)

    if (sourcePath) {
      console.log(`Processed: ${sourcePath} -> src/data/lessons/${level}/${baseName}.toml`)
    }
  }

  const tsContent = `// Automatically generated by scripts/compile-lessons.mjs. Do not edit.
import type { Lesson } from '@/types/learning'

${lessons
  .map((lesson) => {
    const varName = `${lesson.id.replaceAll('-', '_')}_Lesson`
    return `export const ${varName}: Lesson = ${JSON.stringify(lesson, null, 2)}`
  })
  .join('\n\n')}

export const ${level}Lessons: Lesson[] = [
  ${lessons.map((lesson) => `${lesson.id.replaceAll('-', '_')}_Lesson`).join(',\n  ')}
]
`

  fs.writeFileSync(path.join(sourceLevelDir, 'index.ts'), tsContent, 'utf8')
  console.log(`Generated: src/data/lessons/${level}/index.ts (${lessons.length} lessons)`)
}

const publicDir = path.resolve('public')
ensureDir(publicDir)
fs.writeFileSync(path.join(publicDir, 'lessons.json'), JSON.stringify(allLessons, null, 2), 'utf8')
console.log(`Generated: public/lessons.json (${allLessons.length} lessons total)`)
