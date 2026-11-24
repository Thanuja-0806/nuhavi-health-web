const fs = require('fs');

const spArticles = fs.readFileSync('src/data/specialtyArticlesData.ts', 'utf8');
const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const knArticles = JSON.parse(arrayText);
const knSlugs = new Set(knArticles.map(a => a.slug));

// Check each of the 5 specialties in specialtyArticlesData
const targetSpecs = ['liver-transplant', 'dental-care', 'ayush-wellness', 'general-surgery', 'cosmetic-surgery'];

targetSpecs.forEach(spec => {
  const specMatch = spArticles.indexOf(`'${spec}':`);
  if (specMatch !== -1) {
    const chunk = spArticles.slice(specMatch, specMatch + 2000);
    const regex = /title:\s*['"]([^'"]+)['"],\s*href:\s*['"]([^'"]+)['"],\s*slug:\s*['"]([^'"]+)['"]/g;
    let m;
    console.log(`\n=== Specialty: ${spec} ===`);
    while ((m = regex.exec(chunk)) !== null) {
      console.log(` - ${m[1]} (slug: ${m[3]}, in knowledgeData: ${knSlugs.has(m[3])})`);
    }
  }
});
