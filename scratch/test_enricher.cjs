const fs = require('fs');

const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);
const prefix = knData.slice(0, startIdx + marker.length);
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const articles = JSON.parse(arrayText);

console.log('Successfully loaded', articles.length, 'articles.');

// Verify we can serialize back cleanly
const testOutput = prefix + JSON.stringify(articles.slice(0, 2), null, 2) + ';\n';
console.log('Sample serialized output length:', testOutput.length);
