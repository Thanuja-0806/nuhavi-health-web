const fs = require('fs');

const orig = JSON.parse(fs.readFileSync('scratch/original_head_diagrams.json', 'utf8'));
console.log('Original diagrams count:', orig.length);

const summary = orig.map(o => {
  return {
    slug: o.slug,
    specialty: o.specialty,
    title: o.title,
    diagramTitle: o.diagram.title,
    stepCount: o.diagram.steps.length,
    stepHeadings: o.diagram.steps.map(s => s.title)
  };
});

fs.writeFileSync('scratch/original_59_diagrams_summary.json', JSON.stringify(summary, null, 2), 'utf8');
console.log('Saved to scratch/original_59_diagrams_summary.json');
