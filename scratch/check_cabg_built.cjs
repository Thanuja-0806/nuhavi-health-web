const fs = require('fs');

const p = 'dist/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/index.html';
if (!fs.existsSync(p)) {
  console.log('File does not exist:', p);
  process.exit(1);
}

const html = fs.readFileSync(p, 'utf8');
console.log('File size:', html.length);
console.log('Has clinical-flowchart-card:', html.includes('clinical-flowchart-card'));
console.log('Has step-illustration-box:', html.includes('step-illustration-box'));
console.log('Has old process-diagram-card:', html.includes('process-diagram-card'));

const match = html.match(/<section class="clinical-flowchart-card"[\s\S]*?<\/section>/);
if (match) {
  console.log('Flowchart section length:', match[0].length);
  const stepTitles = [...match[0].matchAll(/<h3 class="step-title"[^>]*>([\s\S]*?)<\/h3>/g)].map(m => m[1].trim());
  console.log('Step titles:', stepTitles);
  const svgs = [...match[0].matchAll(/<svg[\s\S]*?<\/svg>/g)];
  console.log('Total SVGs in diagram:', svgs.length);
  const illusBoxes = [...match[0].matchAll(/class="step-illustration-box"[\s\S]*?<\/div>/g)];
  console.log('Illustration boxes count:', illusBoxes.length);
  console.log('First illustration snippet:', illusBoxes[0] ? illusBoxes[0][0].slice(0, 300) : 'none');
} else {
  console.log('NO flowchart section found!');
}
