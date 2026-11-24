const fs = require('fs');

// Script to test building and enriching the full 155 articles dataset
console.log('Testing full database enrichment...');

const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);
const prefix = knData.slice(0, startIdx + marker.length);
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const originalArticles = JSON.parse(arrayText);

console.log('Original articles:', originalArticles.length);

// Read specialty entries
const spEntries = JSON.parse(fs.readFileSync('scratch/all_specialtyArticlesData_entries.json', 'utf8'));
const newSpecs = ['liver-transplant', 'dental-care', 'ayush-wellness', 'general-surgery', 'cosmetic-surgery'];

const newArticlesMap = {};
spEntries.filter(e => newSpecs.includes(e.specialty)).forEach(e => {
  if (!newArticlesMap[e.slug]) {
    newArticlesMap[e.slug] = {
      specialty: e.specialty,
      title: e.title,
      slug: e.slug
    };
  }
});

console.log('New unique articles to create for 5 specialties:', Object.keys(newArticlesMap).length);
