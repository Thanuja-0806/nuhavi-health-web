const fs = require('fs');
const c = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const matches = [...c.matchAll(/"specialtySlug":\s*"([^"]+)"/g)].map(m => m[1]);
console.log('Total articles found:', matches.length);
const distinct = [...new Set(matches)];
console.log('Distinct specialties:', distinct);

for (const spec of distinct) {
  const count = matches.filter(s => s === spec).length;
  console.log(`- ${spec}: ${count} articles`);
}
