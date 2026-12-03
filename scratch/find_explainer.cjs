const fs = require('fs');
const path = require('path');

function walk(dir) {
  let list = [];
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      list = list.concat(walk(full));
    } else if (full.endsWith('.astro')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('MedicalVideoExplainer')) {
        const matches = content.match(/<MedicalVideoExplainer[^>]*\/>/g) || [];
        list.push({ file: full, matches });
      }
    }
  }
  return list;
}

const found = walk('src/pages/en/knowledge-centre');
console.log('Found in', found.length, 'files');
found.slice(0, 5).forEach(f => console.log(f.file, f.matches));
