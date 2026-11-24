const fs = require('fs');

console.log('Preparing comprehensive data builder for knowledgeData.ts...');

// Read knowledgeArticles from knowledgeData.ts
const originalData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = originalData.indexOf(marker);
if (startIdx === -1) {
  console.error('Marker not found!');
  process.exit(1);
}

const prefix = originalData.slice(0, startIdx + marker.length);
const arrayText = originalData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const articles = JSON.parse(arrayText);

console.log('Original articles loaded:', articles.length);
