const fs = require('fs');
const html = fs.readFileSync('dist/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/index.html', 'utf8');

const matches = [...html.matchAll(/<img[^>]+src="([^">]+)"[^>]*>/g)].map(m => m[0]);
console.log('All image tags in CAD page:');
matches.filter(m => m.includes('flowchart') || m.includes('cad-step')).forEach(m => console.log('  ' + m));
