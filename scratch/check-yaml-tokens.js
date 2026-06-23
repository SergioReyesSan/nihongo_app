import fs from 'fs'
import path from 'path'
import YAML from 'yaml'

const lessonsDir = path.resolve('src/data/lessons')
const levels = ['n5', 'n4', 'n3', 'n2', 'n1']

for (const level of levels) {
  const levelDir = path.join(lessonsDir, level)
  if (!fs.existsSync(levelDir)) continue

  const files = fs.readdirSync(levelDir)

  for (const file of files) {
    if (!file.endsWith('.yaml')) continue

    const yamlFilePath = path.join(levelDir, file)
    const content = fs.readFileSync(yamlFilePath, 'utf8')
    const lesson = YAML.parse(content)

    if (lesson.activities) {
      lesson.activities.forEach((act, actIndex) => {
        if (act.type === 'sentence_builder') {
          if (!act.tokens || !Array.isArray(act.tokens)) {
            console.log(`${level}/${file}: activity ${act.id} has no tokens array`)
            return
          }
          act.tokens.forEach((tok, tokIndex) => {
            if (!tok.line || !tok.id) {
              console.log(`${level}/${file}: activity ${act.id} token at index ${tokIndex} is malformed:`, JSON.stringify(tok))
            }
          })
        }
      })
    }
  }
}
console.log('Check finished!')
