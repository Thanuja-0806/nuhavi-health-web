const fs = require('fs');

const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const articles = JSON.parse(arrayText);

console.log('Total articles in knowledgeData.ts:', articles.length);

const bySpecialty = {};
let totalSteps = 0;
let missingDiagramCount = 0;
let missingStepsCount = 0;

articles.forEach(a => {
  const spec = a.specialtySlug;
  if (!bySpecialty[spec]) bySpecialty[spec] = { total: 0, stepsCount: 0 };
  bySpecialty[spec].total++;

  if (!a.diagram || !a.diagram.steps || a.diagram.steps.length === 0) {
    missingDiagramCount++;
    console.error(`Missing diagram in [${spec}] ${a.slug}`);
  } else {
    bySpecialty[spec].stepsCount += a.diagram.steps.length;
    totalSteps += a.diagram.steps.length;
    a.diagram.steps.forEach(st => {
      if (!st.status || !st.statusType || !st.illustrationKey) {
        missingStepsCount++;
        console.error(`Step missing fields in [${spec}] ${a.slug} step ${st.number}`);
      }
    });
  }
});

console.log('\n=== Summary of All 15 Specialties ===');
for (const [spec, data] of Object.entries(bySpecialty)) {
  console.log(`${spec.padEnd(25)} : ${data.total} articles, ${data.stepsCount} illustrated flowchart steps`);
}

console.log(`\nGrand Total: ${articles.length} articles across ${Object.keys(bySpecialty).length} specialties.`);
console.log(`Grand Total Illustrated Steps: ${totalSteps}`);
console.log(`Missing Diagrams: ${missingDiagramCount}, Missing Step Fields: ${missingStepsCount}`);
