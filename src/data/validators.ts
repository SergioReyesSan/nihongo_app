import type {
  DialogueSimulatorActivity,
  Lesson,
  LessonActivity,
  MatrixLine,
  MultipleChoiceActivity,
  ParticleSniperActivity,
  ReadingMatrixActivity,
  SentenceBuilderActivity,
} from '@/types/learning'

export interface ValidationResult {
  errors: string[]
  warnings: string[]
}

const matrixFields: Array<keyof MatrixLine> = ['kanji', 'hiragana', 'romaji', 'english']

function validateMatrixLine(line: MatrixLine, path: string, errors: string[]) {
  if (!line) {
    errors.push(`${path} must be a non-empty MatrixLine`)
    return
  }
  try {
    matrixFields.forEach((field) => {
      if (!line[field]?.trim()) {
        errors.push(`${path}.${field} must be a non-empty string`)
      }
    })
  } catch (e) {
    console.error(`Error in validateMatrixLine at path: ${path}`);
    throw e;
  }
}

function validateMultipleChoice(activity: MultipleChoiceActivity, path: string, errors: string[]) {
  if (activity.listeningCue) {
    validateMatrixLine(activity.listeningCue, `${path}.listeningCue`, errors)
  }

  if (!activity.options) {
    errors.push(`${path}.options is missing`)
    return
  }

  const correctOptions = activity.options.filter((option) => option.isCorrect)
  if (correctOptions.length !== 1) {
    errors.push(`${path}.options must contain exactly one correct answer`)
  }

  activity.options.forEach((option, optionIndex) => {
    const choice = option.choice || (option as any);
    if (choice) {
      validateMatrixLine(choice, `${path}.options[${optionIndex}].choice`, errors)
    }
  })
}

function validateSentenceBuilder(activity: SentenceBuilderActivity, path: string, errors: string[]) {
  validateMatrixLine(activity.target, `${path}.target`, errors)

  if (!activity.tokens) {
    errors.push(`${path}.tokens is missing`)
    return
  }
  const tokenIds = new Set(activity.tokens.map((token) => token.id))
  activity.tokens.forEach((token, tokenIndex) => {
    validateMatrixLine(token.line, `${path}.tokens[${tokenIndex}].line`, errors)
  })

  if (!activity.solutionTokenIds) {
    errors.push(`${path}.solutionTokenIds is missing`)
    return
  }

  activity.solutionTokenIds.forEach((tokenId) => {
    if (!tokenIds.has(tokenId)) {
      errors.push(`${path}.solutionTokenIds references missing token ${tokenId}`)
    }
  })
}

function validateParticleSniper(activity: ParticleSniperActivity, path: string, errors: string[]) {
  validateMatrixLine(activity.target, `${path}.target`, errors)
  validateMatrixLine(activity.beforeGap, `${path}.beforeGap`, errors)
  validateMatrixLine(activity.afterGap, `${path}.afterGap`, errors)

  if (!activity.choices) {
    errors.push(`${path}.choices is missing`)
    return
  }

  const correctChoices = activity.choices.filter((choice) => choice.isCorrect)
  if (correctChoices.length !== 1) {
    errors.push(`${path}.choices must contain exactly one correct answer`)
  }

  activity.choices.forEach((choice, choiceIndex) => {
    if (!choice.id) errors.push(`${path}.choices[${choiceIndex}].id must be present`)
    if (!choice.particle) errors.push(`${path}.choices[${choiceIndex}].particle must be present`)
    if (!choice.romaji) errors.push(`${path}.choices[${choiceIndex}].romaji must be present`)
    if (!choice.explanation) errors.push(`${path}.choices[${choiceIndex}].explanation must be present`)
    if (!choice.feedback) errors.push(`${path}.choices[${choiceIndex}].feedback must be present`)
  })
}

function validateDialogue(activity: DialogueSimulatorActivity, path: string, errors: string[]) {
  if (!activity.nodes) {
    errors.push(`${path}.nodes is missing`)
    return
  }
  const nodeIds = new Set(activity.nodes.map((node) => node.id))
  if (!nodeIds.has(activity.openingNodeId)) {
    errors.push(`${path}.openingNodeId references missing node ${activity.openingNodeId}`)
  }

  activity.nodes.forEach((node, nodeIndex) => {
    validateMatrixLine(node.line, `${path}.nodes[${nodeIndex}].line`, errors)

    node.choices.forEach((choice, choiceIndex) => {
      validateMatrixLine(choice.response, `${path}.nodes[${nodeIndex}].choices[${choiceIndex}].response`, errors)
      if (choice.nextNodeId && !nodeIds.has(choice.nextNodeId)) {
        errors.push(`${path}.nodes[${nodeIndex}].choices[${choiceIndex}].nextNodeId references missing node ${choice.nextNodeId}`)
      }
    })
  })
}

function validateReadingMatrix(activity: ReadingMatrixActivity, path: string, errors: string[]) {
  if (!activity.passage) {
    errors.push(`${path}.passage is missing`)
    return
  }
  activity.passage.forEach((line, lineIndex) => {
    validateMatrixLine(line, `${path}.passage[${lineIndex}]`, errors)
  })

  if (!activity.questions) {
    errors.push(`${path}.questions is missing`)
    return
  }
  activity.questions.forEach((question, questionIndex) => {
    validateMatrixLine(question.line, `${path}.questions[${questionIndex}].line`, errors)
    validateMultipleChoice(
      {
        id: question.id,
        type: 'multiple_choice',
        prompt: question.prompt,
        options: question.options,
      },
      `${path}.questions[${questionIndex}]`,
      errors,
    )
  })
}

function validateActivity(activity: LessonActivity, path: string, errors: string[]) {
  if (!activity.id) {
    errors.push(`${path} is missing id`)
  } else if (!activity.id.trim()) {
    errors.push(`${path}.id must be a non-empty string`)
  }

  if (!activity.prompt) {
    errors.push(`${path} is missing prompt`)
  } else if (!activity.prompt.trim()) {
    errors.push(`${path}.prompt must be a non-empty string`)
  }

  switch (activity.type) {
    case 'dialogue_branch':
      validateDialogue(activity, path, errors)
      break
    case 'multiple_choice':
      validateMultipleChoice(activity, path, errors)
      break
    case 'particle_sniper':
      validateParticleSniper(activity, path, errors)
      break
    case 'reading_matrix':
      validateReadingMatrix(activity, path, errors)
      break
    case 'sentence_builder':
      validateSentenceBuilder(activity, path, errors)
      break
  }
}

export function validateLessons(lessons: Lesson[], minimumActivitiesPerLevel = 20): ValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  const activityIds = new Set<string>()
  const activityCountsByLevel = new Map<string, number>()

  lessons.forEach((lesson, lessonIndex) => {
    const lessonPath = `lessons[${lessonIndex}](${lesson.id})`
    activityCountsByLevel.set(lesson.level, (activityCountsByLevel.get(lesson.level) ?? 0) + lesson.activities.length)

    lesson.vocabulary.forEach((entry, entryIndex) => {
      validateMatrixLine(entry, `${lessonPath}.vocabulary[${entryIndex}]`, errors)
    })

    lesson.practiceLines?.forEach((line, lineIndex) => {
      validateMatrixLine(line, `${lessonPath}.practiceLines[${lineIndex}]`, errors)
    })

    lesson.grammarDetails?.forEach((grammarDetail, grammarIndex) => {
      validateMatrixLine(grammarDetail.example, `${lessonPath}.grammarDetails[${grammarIndex}].example`, errors)
    })

    lesson.activities.forEach((activity, activityIndex) => {
      if (activityIds.has(activity.id)) {
        errors.push(`Duplicate activity id ${activity.id}`)
      }
      activityIds.add(activity.id)
      validateActivity(activity, `${lessonPath}.activities[${activityIndex}]`, errors)
    })
  })

  ;(['N5', 'N4', 'N3', 'N2', 'N1'] as const).forEach((level) => {
    const count = activityCountsByLevel.get(level) ?? 0
    if (count < minimumActivitiesPerLevel) {
      warnings.push(`${level} has ${count} activities; target minimum is ${minimumActivitiesPerLevel}`)
    }
  })

  return { errors, warnings }
}