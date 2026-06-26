import fs from 'fs';
import path from 'path';
import YAML from 'yaml';

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach((file) => {
    if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
      arrayOfFiles = getAllFiles(path.join(dirPath, file), arrayOfFiles);
    } else {
      if (file.endsWith('.yaml')) {
        arrayOfFiles.push(path.join(dirPath, file));
      }
    }
  });

  return arrayOfFiles;
}

const lessonsDir = path.resolve('src/data/lessons');
const files = getAllFiles(lessonsDir);

files.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  let lesson;
  try {
    lesson = YAML.parse(content);
  } catch (e) {
    console.error(`Failed to parse ${filePath}: ${e.message}`);
    return;
  }

  let modified = false;

  // 1. Fix Lesson level properties
  if (lesson.description && !lesson.scenario) {
    lesson.scenario = lesson.description;
    delete lesson.description;
    modified = true;
  }

  if (lesson.activities && Array.isArray(lesson.activities)) {
    lesson.activities.forEach((activity, activityIndex) => {
      // Ensure mandatory properties for all activities
      if (!activity.id) {
        activity.id = `${lesson.id}-act-${activityIndex}`;
        modified = true;
      }
      if (!activity.prompt) {
        activity.prompt = 'Please complete the activity.';
        modified = true;
      }

      // 2. Sentence Builder Fix
      if (activity.type === 'sentence_builder') {
        if (!activity.feedback) {
          activity.feedback = 'Great job!';
          modified = true;
        }
        if (activity.tokens && Array.isArray(activity.tokens)) {
          activity.tokens.forEach((token, tokenIndex) => {
            // If token is flat (has kanji, hiragana, etc. directly)
            if (token.kanji && !token.line) {
              token.line = {
                kanji: token.kanji,
                hiragana: token.hiragana || '',
                romaji: token.romaji || '',
                english: token.english || ''
              };
              delete token.kanji;
              delete token.hiragana;
              delete token.romaji;
              delete token.english;
              modified = true;
            }
          });
        }
        if (!activity.solutionTokenIds) {
          activity.solutionTokenIds = activity.tokens?.map((t) => t.id) || [];
          modified = true;
        }
      }

      // 3. Particle Sniper Fix
      if (activity.type === 'particle_sniper') {
        if (activity.choices && Array.isArray(activity.choices)) {
          activity.choices.forEach((choice, choiceIndex) => {
            // Handle the 'choice' vs 'particle' discrepancy
            if (choice.choice && typeof choice.choice === 'object') {
              choice.particle = choice.choice.kanji || '';
              delete choice.choice;
              modified = true;
            }

            // Ensure mandatory properties
            if (!choice.id) {
              choice.id = `${activity.id}-choice-${choiceIndex}`;
              modified = true;
            }
            if (!choice.particle) {
              choice.particle = '';
              modified = true;
            }
            if (!choice.romaji) {
              choice.romaji = '';
              modified = true;
            }
            if (!choice.explanation) {
              choice.explanation = 'N/A';
              modified = true;
            }
            if (!choice.feedback) {
              choice.feedback = 'N/A';
              modified = true;
            }
          });
        }
      }

      // 4. Multiple Choice Fix
      if (activity.type === 'multiple_choice') {
        if (activity.options && Array.isArray(activity.options)) {
          activity.options.forEach((option, optionIndex) => {
            // If it's the old format: option is the MatrixLine
            if (option.kanji && !option.choice) {
              const oldOption = option;
              option.choice = {
                kanji: oldOption.kanji,
                hiragana: oldOption.hiragana || '',
                romaji: oldOption.romaji || '',
                english: oldOption.english || ''
              };
              option.id = `${activity.id}-opt-${optionIndex}`;
              option.isCorrect = false;
              option.feedback = 'N/A';
              modified = true;
            } else {
              // It's the new format or partially there
              if (!option.id) {
                option.id = `${activity.id}-opt-${optionIndex}`;
                modified = true;
              }
              if (option.isCorrect === undefined) {
                option.isCorrect = false;
                modified = true;
              }
              if (!option.feedback) {
                option.feedback = 'N/A';
                modified = true;
              }
            }
          });
        }
      }

      // 5. Dialogue Branch Fix
      if (activity.type === 'dialogue_branch') {
        if (activity.options && Array.isArray(activity.options)) {
          activity.choices = activity.options;
          delete activity.options;
          modified = true;
        }
        if (!activity.nodes) {
          activity.nodes = [];
          modified = true;
        }
      }

      // 6. Reading Matrix Fix
      if (activity.type === 'reading_matrix') {
        if (activity.passages && Array.isArray(activity.passages)) {
          activity.passage = activity.passages;
          delete activity.passages;
          modified = true;
        }
        if (!activity.passage) {
          activity.passage = [];
          modified = true;
        }
        if (!activity.questions) {
          activity.questions = [];
          modified = true;
        }
      }
    });
  }

  // 7. Fix typos in MatrixLine properties (romaji, romaji, romai)
  const fixMatrixLine = (line) => {
    if (!line || typeof line !== 'object') return;
    if (line.romaji) { line.romaji = line.romaji; delete line.romaji; modified = true; }
    if (line.romai) { line.romaji = line.romai; delete line.romai; modified = true; }
  };

  if (lesson.vocabulary) lesson.vocabulary.forEach(fixMatrixLine);
  if (lesson.practiceLines) lesson.practiceLines.forEach(fixMatrixLine);
  if (lesson.grammarDetails) lesson.grammarDetails.forEach(gd => fixMatrixLine(gd.example));
  if (lesson.activities) {
    lesson.activities.forEach(act => {
      if (act.target) fixMatrixLine(act.target);
      if (act.beforeGap) fixMatrixLine(act.beforeGap);
      if (act.afterGap) fixMatrixLine(act.afterGap);
      if (act.listeningCue) fixMatrixLine(act.listeningCue);
      if (act.tokens) act.tokens.forEach(t => fixMatrixLine(t.line));
      if (act.choices) act.choices.forEach(c => {
        if (c.choice) fixMatrixLine(c.choice);
      });
      if (act.options) act.options.forEach(o => fixMatrixLine(o.choice));
      if (act.questions) act.questions.forEach(q => {
        fixMatrixLine(q.line);
        if (q.options) q.options.forEach(o => fixMatrixLine(o.choice));
      });
      if (act.passage) act.passage.forEach(fixMatrixLine);
    });
  }

  if (modified) {
    fs.writeFileSync(filePath, YAML.stringify(lesson), 'utf8');
    console.log(`Fixed: ${filePath}`);
  }
});
