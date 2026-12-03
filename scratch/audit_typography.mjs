import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (p.endsWith('.astro')) out.push(p);
  }
  return out;
}

const pageFiles = walk('src/pages');
const compFiles = walk('src/components');

console.log('=== NON-.nh-pg PAGES ===');
for (const f of pageFiles) {
  const s = fs.readFileSync(f, 'utf8');
  if (!s.includes('nh-pg')) {
    const ff = [...new Set([...s.matchAll(/font-family\s*:([^;}\n]+)/g)].map((m) => m[1].trim()))];
    console.log(f, '| font-family:', ff.length ? ff : ['(inherits global.css: Inter + Cormorant Garamond)']);
  }
}

console.log('\n=== PAGES & COMPONENTS WITH EXPLICIT font-family ===');
for (const f of [...pageFiles, ...compFiles]) {
  const s = fs.readFileSync(f, 'utf8');
  const ff = [...new Set([...s.matchAll(/font-family\s*:([^;}\n]+)/g)].map((m) => m[1].trim()))];
  if (ff.length) {
    console.log(f, '->', ff);
  }
}
