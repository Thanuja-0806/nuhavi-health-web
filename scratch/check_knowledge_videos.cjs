const fs = require('fs');
const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const matches = [];
const regex = /videoExplainer:\s*\{([^}]+)\}/gs;
let m;
while ((m = regex.exec(content)) !== null) {
  const block = m[1];
  const title = block.match(/title:\s*['"]([^'"]+)['"]/)?.[1];
  const videoSrc = block.match(/videoSrc:\s*['"]([^'"]+)['"]/)?.[1];
  matches.push({ title, videoSrc });
}

console.log('Found', matches.length, 'videoExplainers in knowledgeData:');
console.log(JSON.stringify(matches.slice(0, 20), null, 2));
