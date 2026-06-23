import { createServer } from 'vite'
import fs from 'fs'
import path from 'path'
import YAML from 'yaml'

const server = await createServer({
  configFile: 'vite.config.ts',
  logLevel: 'error',
  server: {
    middlewareMode: true,
  },
})

async function run() {
  const lessonsDir = path.resolve('src/data/lessons')
  const levels = ['n5', 'n4', 'n3', 'n2', 'n1']

  for (const level of levels) {
    const levelDir = path.join(lessonsDir, level)
    if (!fs.existsSync(levelDir)) continue

    const files = fs.readdirSync(levelDir)
    for (const file of files) {
      if (!file.endsWith('.ts') || file === 'index.ts') continue

      const tsFilePath = path.join(levelDir, file)
      const relativePath = `/${path.relative(process.cwd(), tsFilePath)}`

      try {
        const module = await server.ssrLoadModule(relativePath)
        const exports = Object.values(module)
        const lesson = exports.find(
          (exp) => exp && typeof exp === 'object' && 'id' in exp && 'level' in exp
        )

        if (!lesson) {
          console.error(`Could not find lesson object in ${file}`)
          continue
        }

        const yamlStr = YAML.stringify(lesson, {
          lineWidth: 0, // Disable line wrapping for cleaner format
        })

        const yamlFilePath = tsFilePath.replace(/\.ts$/, '.yaml')
        fs.writeFileSync(yamlFilePath, yamlStr, 'utf8')
        console.log(`Converted: ${file} -> ${path.basename(yamlFilePath)}`)

        // Delete the original TS file
        fs.unlinkSync(tsFilePath)
      } catch (err) {
        console.error(`Failed to migrate ${file}:`, err)
      }
    }
  }
}

try {
  await run()
} finally {
  await server.close()
}
