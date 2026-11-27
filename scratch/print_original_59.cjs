const fs = require('fs');
const data = JSON.parse(fs.readFileSync('scratch/original_59_diagrams_summary.json', 'utf8'));
data.forEach((d, idx) => {
  console.log(`${idx + 1}. [${d.specialty}] ${d.slug} (${d.stepCount} steps) -> "${d.diagramTitle}"`);
  console.log(`   Steps: ${d.stepHeadings.join(' | ')}`);
});
