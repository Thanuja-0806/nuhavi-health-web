const fs = require('fs');

const spArticles = fs.readFileSync('src/data/specialtyArticlesData.ts', 'utf8');
console.log('--- specialtyArticlesData.ts first 500 chars ---');
console.log(spArticles.slice(0, 500));

const spData = fs.readFileSync('src/data/specialtyData.ts', 'utf8');
console.log('\n--- specialtyData.ts first 500 chars ---');
console.log(spData.slice(0, 500));

const unSpec = fs.readFileSync('src/data/unifiedSpecialties.ts', 'utf8');
console.log('\n--- unifiedSpecialties.ts first 500 chars ---');
console.log(unSpec.slice(0, 500));
