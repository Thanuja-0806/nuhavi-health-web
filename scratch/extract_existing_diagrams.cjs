const fs = require('fs');

const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const knArticles = JSON.parse(arrayText);

console.log('Total articles in knowledgeData.ts:', knArticles.length);

const existingDiagrams = {};
const missingDiagrams = {};

knArticles.forEach(a => {
  if (a.diagram && a.diagram.steps && a.diagram.steps.length > 0) {
    existingDiagrams[a.slug] = {
      id: a.id,
      specialty: a.specialtySlug,
      title: a.title,
      diagramTitle: a.diagram.title,
      stepCount: a.diagram.steps.length,
      steps: a.diagram.steps
    };
  } else {
    missingDiagrams[a.slug] = {
      id: a.id,
      specialty: a.specialtySlug,
      title: a.title
    };
  }
});

console.log('Existing diagrams count:', Object.keys(existingDiagrams).length);
console.log('Missing diagrams count:', Object.keys(missingDiagrams).length);

fs.writeFileSync('scratch/existing_diagrams.json', JSON.stringify(existingDiagrams, null, 2), 'utf8');
fs.writeFileSync('scratch/missing_diagrams.json', JSON.stringify(missingDiagrams, null, 2), 'utf8');
console.log('Saved to scratch/existing_diagrams.json and scratch/missing_diagrams.json');
