const fs = require('fs');

const content = fs.readFileSync('src/data/specialtyArticlesData.ts', 'utf8');
const regex = /['"]([a-z-]+)['"]:\s*\{\s*popular:/g;
let m;
const keys = [];
while ((m = regex.exec(content)) !== null) {
  keys.push(m[1]);
}
console.log('Keys in specialtyArticlesData.ts:', keys);

// Check unifiedSpecialties.ts
const unContent = fs.readFileSync('src/data/unifiedSpecialties.ts', 'utf8');
const unRegex = /slug:\s*['"]([a-z-]+)['"]/g;
const unSlugs = [];
while ((m = unRegex.exec(unContent)) !== null) {
  if (!unSlugs.includes(m[1])) unSlugs.push(m[1]);
}
console.log('Slugs in unifiedSpecialties.ts:', unSlugs);
