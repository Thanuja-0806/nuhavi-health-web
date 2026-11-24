const fs = require('fs');

const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

// Find start of knowledgeArticles array
const startIdx = content.indexOf('export const knowledgeArticles: KnowledgeArticle[] = [');
if (startIdx === -1) {
  console.error('Could not find start of knowledgeArticles');
  process.exit(1);
}

// Split by article start: '  {\n    "id":'
const articleBlocks = content.slice(startIdx).split(/\n  \{\s*\n\s*"id":/g).slice(1);
console.log('Found article blocks:', articleBlocks.length);

const results = [];
let genericCount = 0;
const stepTitleFreq = {};
const diagTitleFreq = {};
const specialtyCounts = {};

articleBlocks.forEach((block, idx) => {
  const slugMatch = block.match(/"slug":\s*"([^"]+)"/);
  const titleMatch = block.match(/"title":\s*"([^"]+)"/);
  const specMatch = block.match(/"specialtySlug":\s*"([^"]+)"/);
  
  const slug = slugMatch ? slugMatch[1] : `art-${idx}`;
  const title = titleMatch ? titleMatch[1] : `Title-${idx}`;
  const specialty = specMatch ? specMatch[1] : 'unknown';

  specialtyCounts[specialty] = (specialtyCounts[specialty] || 0) + 1;

  const diagMatch = block.match(/"diagram":\s*\{([\s\S]*?)(?:(?="sections"|"faqs"|"keyPoints"|"tableOfContents")|\}\s*,\s*\n)/);
  if (diagMatch) {
    const diagBlock = diagMatch[1];
    const dTitleMatch = diagBlock.match(/"title":\s*"([^"]+)"/);
    const dTitle = dTitleMatch ? dTitleMatch[1] : 'Untitled Diagram';
    diagTitleFreq[dTitle] = (diagTitleFreq[dTitle] || 0) + 1;

    // Steps
    const stepMatches = [...diagBlock.matchAll(/"title":\s*"([^"]+)"[\s\S]*?"description":\s*"([^"]+)"[\s\S]*?"illustrationKey":\s*"([^"]+)"/g)];
    const stepTitles = stepMatches.map(m => m[1]);
    const stepKeys = stepMatches.map(m => m[3]);

    stepTitles.forEach(st => {
      stepTitleFreq[st] = (stepTitleFreq[st] || 0) + 1;
    });

    const isGeneric = stepTitles.some(st => 
      st === 'Initial Evaluation' || 
      st === 'Pathology & Planning' || 
      st === 'Targeted Intervention' || 
      st === 'Recovery & Monitoring'
    );

    if (isGeneric) {
      genericCount++;
    }

    results.push({
      slug,
      title,
      specialty,
      diagramTitle: dTitle,
      stepCount: stepTitles.length,
      stepTitles,
      stepKeys,
      isGeneric
    });
  } else {
    results.push({
      slug,
      title,
      specialty,
      noDiagram: true
    });
  }
});

console.log('Total articles analyzed:', results.length);
console.log('Specialties count:', Object.keys(specialtyCounts).length);
console.log('Articles per specialty:', specialtyCounts);
console.log('Generic template diagram count:', genericCount);

const sortedDiagTitles = Object.entries(diagTitleFreq).sort((a,b) => b[1] - a[1]);
console.log('Top diagram titles:');
sortedDiagTitles.slice(0, 10).forEach(([t, c]) => console.log(`  ${c}x "${t}"`));

const sortedStepTitles = Object.entries(stepTitleFreq).sort((a,b) => b[1] - a[1]);
console.log('Top step titles:');
sortedStepTitles.slice(0, 15).forEach(([t, c]) => console.log(`  ${c}x "${t}"`));

fs.writeFileSync('scratch/current_audit_results.json', JSON.stringify(results, null, 2));
console.log('Saved scratch/current_audit_results.json');
