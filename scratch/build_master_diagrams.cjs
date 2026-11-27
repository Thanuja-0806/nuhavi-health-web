const fs = require('fs');

// Let's create the comprehensive mapping of diagrams for all articles!
console.log('Building diagram master dictionary...');

// Let's read the 105 articles
const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const knArticles = JSON.parse(arrayText);

console.log('Loaded original articles count:', knArticles.length);
