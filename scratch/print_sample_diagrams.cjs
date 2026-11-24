const fs = require('fs');
const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const sIdx = content.indexOf('"slug": "what-is-coronary-artery-disease"');
console.log('--- CAD DIAGRAM ---');
console.log(content.slice(sIdx, sIdx + 1500));

const sIdx2 = content.indexOf('"slug": "heart-bypass-surgery-cabg-how-does-it-work"');
console.log('--- CABG DIAGRAM ---');
console.log(content.slice(sIdx2, sIdx2 + 1500));
