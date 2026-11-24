const fs = require('fs');
const data = JSON.parse(fs.readFileSync('scratch/article_content_analysis.json', 'utf8'));
const withoutDiag = data.filter(d => !d.hasOriginalDiagram);
console.log('Articles without original diagram:', withoutDiag.length);
withoutDiag.forEach((d, idx) => {
  console.log(`${idx + 1}. [${d.specialty}] "${d.title}" (${d.slug})`);
  console.log(`   Sections: ${d.sectionHeadings.join(' | ')}`);
  console.log(`   Overview: ${d.overview}`);
});
