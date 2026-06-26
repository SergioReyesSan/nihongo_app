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

function fixMatrixLine(line, context) {
  if (!line || typeof line !== 'object') return;
  
  // Check if it looks like a MatrixLine
  if ('kanji' in line || 'hiragana' in line || 'english' in line) {
    if (typeof line.romaji !== 'string' || line.romaji.trim() === '') {
      line.romaji = 'tbd';
      return true;
    }
  }
  return false;
}

function traverseAndFix(obj) {
  let modified = false;

  if (Array.isArray(obj)) {
    for (const item of obj) {
      if (typeof item === 'object' && item !== null) {
        if (traverseAndFix(item)) modified = true;
      }
    }
  } else if (typeof obj === 'object' && obj !== null) {
    // Check if this object itself is a MatrixLine
    if (fixMatrixLine(obj)) {
      modified = true;
    }

    // Recursively traverse properties
    for (const key in obj) {
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        if (traverseAndFix(obj[key])) modified = true;
      }
    }
  }

  return modified;
}

files.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  let lesson;
  try {
    lesson = YAML.parse(content);
  } catch (e) {
    console.error(`Failed to parse ${filePath}: ${e.message}`);
    return;
  }

  if (traverseAndFix(lesson)) {
    fs.writeFileSync(filePath, YAML.stringify(lesson), 'utf8');
    console.log(`Fixed missing romaji in: ${filePath}`);
  }
});
