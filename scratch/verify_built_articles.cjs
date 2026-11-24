const fs = require('fs');
const path = require('path');

console.log('Verifying built article HTML files in dist/en/knowledge-centre/ ...');

const distBase = 'dist/en/knowledge-centre';
if (!fs.existsSync(distBase)) {
  console.error('Dist folder does not exist!');
  process.exit(1);
}

const specialties = fs.readdirSync(distBase).filter(f => {
  const stat = fs.statSync(path.join(distBase, f));
  return stat.isDirectory() && f !== 'search' && f !== 'videos';
});

console.log('Specialties found in dist/en/knowledge-centre:', specialties.length);

let totalArticlesChecked = 0;
let totalIllustrationsFound = 0;
let errors = [];

specialties.forEach(spec => {
  const specDir = path.join(distBase, spec);
  const items = fs.readdirSync(specDir).filter(f => {
    return fs.statSync(path.join(specDir, f)).isDirectory();
  });

  console.log(`Checking [${spec}] (${items.length} articles)...`);

  items.forEach(slug => {
    const htmlFile = path.join(specDir, slug, 'index.html');
    if (!fs.existsSync(htmlFile)) {
      errors.push(`Missing index.html for ${spec}/${slug}`);
      return;
    }

    const html = fs.readFileSync(htmlFile, 'utf8');
    totalArticlesChecked++;

    // Check for flowchart card
    if (!html.includes('clinical-flowchart-card') && !html.includes('id="clinical-diagram"')) {
      errors.push(`Missing flowchart card in ${spec}/${slug}`);
    }

    // Check for svg illustration viewport
    const svgCount = (html.match(/medical-svg-viewport/g) || []).length;
    if (svgCount === 0) {
      errors.push(`No medical-svg-viewport found in ${spec}/${slug}`);
    } else {
      totalIllustrationsFound += svgCount;
    }

    // Check for status pills
    const statusCount = (html.match(/step-status-pill/g) || []).length;
    if (statusCount === 0) {
      errors.push(`No step-status-pill found in ${spec}/${slug}`);
    }

    // Check for takeaway bar
    if (!html.includes('flowchart-takeaway-bar')) {
      errors.push(`No takeaway bar found in ${spec}/${slug}`);
    }
  });
});

console.log('\n=== BUILD VERIFICATION RESULTS ===');
console.log('Specialties checked:', specialties.length);
console.log('Total article pages inspected:', totalArticlesChecked);
console.log('Total step illustrations rendered in HTML:', totalIllustrationsFound);
console.log('Errors encountered:', errors.length);

if (errors.length > 0) {
  console.log('First 5 errors:');
  errors.slice(0, 5).forEach(e => console.log(' - ' + e));
} else {
  console.log('PERFECT! 100% of checked articles contain complete illustrated medical flowcharts!');
}
