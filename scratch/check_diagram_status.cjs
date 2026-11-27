const fs = require('fs');

const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const diagMatches = content.match(/"diagram":\s*\{/g);
console.log('Total "diagram": { found:', diagMatches ? diagMatches.length : 0);

// Let's also check the articles count
const slugMatches = content.match(/slug:\s*['"][^'"]+['"]/g);
console.log('Total articles count in knowledgeData.ts:', slugMatches ? slugMatches.length : 0);

// Let's inspect a few sample diagrams
const sampleMatches = content.match(/"diagram":\s*\{[\s\S]*?"steps":\s*\[[\s\S]*?\][\s\S]*?\}/g);
if (sampleMatches && sampleMatches.length > 0) {
  console.log('Sample diagram 0:\n', sampleMatches[0].slice(0, 400));
  if (sampleMatches[1]) {
    console.log('Sample diagram 1:\n', sampleMatches[1].slice(0, 400));
  }
}
