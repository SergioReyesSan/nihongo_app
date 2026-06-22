import { createServer } from 'vite'

const minimumActivitiesPerLevel = 20

const server = await createServer({
  configFile: 'vite.config.ts',
  logLevel: 'error',
  server: {
    middlewareMode: true,
  },
})

try {
  const { getActivityCountsByLevel, validateCurriculum } = await server.ssrLoadModule('/src/data/lessonRegistry.ts')
  const result = validateCurriculum(minimumActivitiesPerLevel)
  const counts = getActivityCountsByLevel()

  console.log('Curriculum activity counts:')
  counts.forEach(({ level, activityCount, lessonCount }) => {
    console.log(`${level}: ${activityCount} activities across ${lessonCount} lessons`)
  })

  const hasFailures = result.errors.length > 0 || result.warnings.length > 0

  if (hasFailures) {
    result.errors.forEach((error) => console.error(`ERROR: ${error}`))
    result.warnings.forEach((warning) => console.error(`WARNING: ${warning}`))
    process.exitCode = 1
  } else {
    console.log(`Curriculum validation passed with at least ${minimumActivitiesPerLevel} activities per level.`)
  }
} finally {
  await server.close()
}