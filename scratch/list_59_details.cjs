const fs = require('fs');
const report = JSON.parse(fs.readFileSync('scratch/all_155_flowcharts_audit.json', 'utf8'));

const orig59 = report.filter(a => {
  const genericTakeaway = a.takeaway && a.takeaway.includes('evidence-based protocols');
  const genericStatus = a.steps.some(s => s.status && (s.status.includes('clinical presentation') || s.status.includes('Pathological progression') || s.status.includes('clinical intervention') || s.status.includes('Restored physiological')));
  return genericTakeaway || genericStatus;
});

console.log('59 Articles to enrich:');
orig59.forEach((a, i) => {
  console.log(`${i + 1}. [${a.slug}] "${a.title}" (${a.steps.length} steps)`);
  a.steps.forEach(s => {
    console.log(`     Step ${s.num}: "${s.title}" - ${s.desc}`);
  });
});
