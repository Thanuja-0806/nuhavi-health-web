const fs = require('fs');
const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const sIdx = content.indexOf('"slug": "understanding-parkinsons-disease"');
console.log('--- PARKINSONS DIAGRAM ---');
console.log(content.slice(sIdx, sIdx + 1500));

const sIdx2 = content.indexOf('"slug": "understanding-cancer-how-does-it-develop"');
console.log('--- CANCER DEVELOP DIAGRAM ---');
console.log(content.slice(sIdx2, sIdx2 + 1500));
