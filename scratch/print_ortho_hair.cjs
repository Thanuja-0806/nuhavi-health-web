const fs = require('fs');
const c = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const regex = /"specialtySlug":\s*"([^"]+)",[\s\S]*?"slug":\s*"([^"]+)"/g;
let m;
const ortho = [];
const hair = [];

while ((m = regex.exec(c)) !== null) {
  if (m[1] === 'orthopedics') ortho.push(m[2]);
  if (m[1] === 'hair-transplantation') hair.push(m[2]);
}

console.log('Orthopedics slugs:');
ortho.forEach(s => console.log('  ' + s));

console.log('Hair slugs:');
hair.forEach(s => console.log('  ' + s));
