const fs = require('fs');
const content = fs.readFileSync('src/data/explainerScripts.ts', 'utf8');
const lines = content.split('\n');
let currentId = '';
let currentTitle = '';
let currentProduced = false;
let currentVideoSrc = '';
const results = [];

for (const line of lines) {
  const idMatch = line.match(/id:\s*['"]([^'"]+)['"]/);
  if (idMatch) currentId = idMatch[1];
  const titleMatch = line.match(/title:\s*['"]([^'"]+)['"]/);
  if (titleMatch) currentTitle = titleMatch[1];
  const prodMatch = line.match(/isProduced:\s*(true|false)/);
  if (prodMatch) currentProduced = prodMatch[1] === 'true';
  const videoMatch = line.match(/videoSrc:\s*['"]([^'"]+)['"]/);
  if (videoMatch) {
    currentVideoSrc = videoMatch[1];
    results.push({ id: currentId, title: currentTitle, isProduced: currentProduced, videoSrc: currentVideoSrc });
  }
}

console.log(JSON.stringify(results, null, 2));
