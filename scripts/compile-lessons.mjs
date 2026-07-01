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

function toMatrixLine(value) {
  const source = isObject(value) ? value : {}

  return {
    kanji: toStringValue(source.kanji),
    hiragana: toStringValue(source.hiragana),
    romaji: toStringValue(source.romaji),
    english: toStringValue(source.english),
  }
}

function normalizeSentenceBuilderActivity(activity) {
  const tokens = Array.isArray(activity.tokens)
    ? activity.tokens.map((token) => ({
        id: toStringValue(token.id),
        line: toMatrixLine(token.line),
      }))
    : []

  return {
    id: toStringValue(activity.id),
    type: 'sentence_builder',
    prompt: toStringValue(activity.prompt),
    target: toMatrixLine(activity.target),
    tokens,
    solutionTokenIds: Array.isArray(activity.solutionTokenIds)
      ? activity.solutionTokenIds.map(toStringValue)
      : [],
    feedback: toStringValue(activity.feedback),
  }
}

function normalizeParticleSniperActivity(activity) {
  const choices = Array.isArray(activity.choices)
    ? activity.choices.map((choice) => ({
        id: toStringValue(choice.id),
        particle: toStringValue(choice.particle),
        romaji: toStringValue(choice.romaji),
        isCorrect: Boolean(choice.isCorrect),
        explanation: toStringValue(choice.explanation),
        feedback: toStringValue(choice.feedback),
      }))
    : []

  return {
    id: toStringValue(activity.id),
    type: 'particle_sniper',
    prompt: toStringValue(activity.prompt),
    target: toMatrixLine(activity.target),
    beforeGap: toMatrixLine(activity.beforeGap),
    afterGap: toMatrixLine(activity.afterGap),
    choices,
  }
}

function normalizeMultipleChoiceActivity(activity) {
  const options = Array.isArray(activity.options)
    ? activity.options.map((option) => ({
        id: toStringValue(option.id),
        choice: toMatrixLine(option.choice),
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
    normalized.listeningCue = toMatrixLine(activity.listeningCue)
  }

  return normalized
}

function normalizeDialogueBranchActivity(activity) {
  const nodes = Array.isArray(activity.nodes)
    ? activity.nodes.map((node) => ({
        id: toStringValue(node.id),
        speaker: toStringValue(node.speaker),
        line: toMatrixLine(node.line),
        choices: Array.isArray(node.choices)
          ? node.choices.map((choice) => ({
              id: toStringValue(choice.id),
              feedback: toStringValue(choice.feedback),
              ...(choice.nextNodeId == null ? {} : { nextNodeId: toStringValue(choice.nextNodeId) }),
              response: toMatrixLine(choice.response),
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

function normalizeReadingMatrixActivity(activity) {
  const questions = Array.isArray(activity.questions)
    ? activity.questions.map((question) => ({
        id: toStringValue(question.id),
        line: toMatrixLine(question.line),
        prompt: toStringValue(question.prompt),
        options: Array.isArray(question.options)
          ? question.options.map((option) => ({
              id: toStringValue(option.id),
              choice: toMatrixLine(option.choice),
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
    passage: Array.isArray(activity.passage) ? activity.passage.map(toMatrixLine) : [],
    questions,
  }
}

function normalizeActivity(activity) {
  switch (inferActivityType(activity)) {
    case 'sentence_builder':
      return normalizeSentenceBuilderActivity(activity)
    case 'particle_sniper':
      return normalizeParticleSniperActivity(activity)
    case 'multiple_choice':
      return normalizeMultipleChoiceActivity(activity)
    case 'dialogue_branch':
      return normalizeDialogueBranchActivity(activity)
    case 'reading_matrix':
      return normalizeReadingMatrixActivity(activity)
    default:
      return {
        id: toStringValue(activity?.id),
        type: inferActivityType(activity),
        prompt: toStringValue(activity?.prompt),
      }
  }
}

function normalizeLesson(lesson, fallbackLevel) {
  const normalized = {
    id: toStringValue(lesson.id),
    level: normalizeLevelValue(lesson.level, fallbackLevel),
    title: toStringValue(lesson.title),
    vocabulary: Array.isArray(lesson.vocabulary) ? lesson.vocabulary.map(toMatrixLine) : [],
    activities: Array.isArray(lesson.activities) ? lesson.activities.map(normalizeActivity) : [],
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
      example: toMatrixLine(detail.example),
    }))
  }
  if (Array.isArray(lesson.grammarPoints) && lesson.grammarPoints.length > 0) {
    normalized.grammarPoints = lesson.grammarPoints.map(toStringValue)
  }
  if (Array.isArray(lesson.practiceLines) && lesson.practiceLines.length > 0) {
    normalized.practiceLines = lesson.practiceLines.map(toMatrixLine)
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
