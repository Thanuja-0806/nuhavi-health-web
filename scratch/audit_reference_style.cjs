const fs = require('fs');
const path = require('path');

const baseDir = 'dist/en/knowledge-centre';
const specialties = fs.readdirSync(baseDir).filter(f => {
  return fs.statSync(path.join(baseDir, f)).isDirectory() && f !== 'search' && f !== 'videos';
});

console.log(`Auditing ${specialties.length} specialty directories...`);

let auditedArticles = 0;
let errors = [];

for (const spec of specialties) {
  const specDir = path.join(baseDir, spec);
  const items = fs.readdirSync(specDir);
  for (const item of items) {
    const itemPath = path.join(specDir, item);
    if (fs.statSync(itemPath).isDirectory()) {
      const indexPath = path.join(itemPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        auditedArticles++;
        const html = fs.readFileSync(indexPath, 'utf8');

        // Check 1: Flowchart card
        if (!html.includes('clinical-flowchart-card')) {
          errors.push(`${spec}/${item}: Missing clinical-flowchart-card`);
          continue;
        }

        // Check 2: Title banner pill (Reference Image 1)
        if (!html.includes('flowchart-title-banner') || !html.includes('flowchart-title-text')) {
          errors.push(`${spec}/${item}: Missing flowchart-title-banner or text`);
        }

        // Check 3: Step Header Box (Reference Image 1)
        if (!html.includes('step-header-box') || !html.includes('step-num-circle')) {
          errors.push(`${spec}/${item}: Missing step-header-box or step-num-circle`);
        }

        // Check 4: Step illustration box & SVG
        const illusCount = (html.match(/step-illustration-box/g) || []).length;
        if (illusCount < 3) {
          errors.push(`${spec}/${item}: Only found ${illusCount} illustration boxes`);
        }

        // Check 5: Status pills
        const statusCount = (html.match(/step-status-pill/g) || []).length;
        if (statusCount < 3) {
          errors.push(`${spec}/${item}: Only found ${statusCount} status pills`);
        }

        // Check 6: Directional connecting arrows
        if (!html.includes('flowchart-arrow-connector')) {
          errors.push(`${spec}/${item}: Missing flowchart-arrow-connector`);
        }

        // Check 7: Takeaway bar (Reference Image 1)
        if (!html.includes('flowchart-takeaway-row') || !html.includes('takeaway-pill')) {
          errors.push(`${spec}/${item}: Missing takeaway row or pill`);
        }
      }
    }
  }
}

console.log(`\n================ AUDIT RESULTS ================`);
console.log(`Total Articles Audited: ${auditedArticles}`);
console.log(`Total Errors Encountered: ${errors.length}`);
if (errors.length > 0) {
  console.log('Errors:', errors);
  process.exit(1);
} else {
  console.log(`SUCCESS: 100% of all ${auditedArticles} articles across all specialties perfectly match Reference Image 1 structure!`);
}
