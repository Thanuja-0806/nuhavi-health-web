const fs = require('fs');
const origHead = JSON.parse(fs.readFileSync('scratch/original_head_diagrams.json', 'utf8'));
console.log('original_head_diagrams length:', origHead.length);
console.log('Sample entry 0:', JSON.stringify(origHead[0], null, 2));
console.log('Sample entry 1:', JSON.stringify(origHead[1], null, 2));
