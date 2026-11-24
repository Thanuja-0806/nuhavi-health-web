const fs = require('fs');
const orig = JSON.parse(fs.readFileSync('scratch/original_59_diagrams_summary.json', 'utf8'));
console.log('Keys of first entry:', Object.keys(orig[0]));
console.log('First entry:', JSON.stringify(orig[0], null, 2));
