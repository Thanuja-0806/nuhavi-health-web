const fs = require('fs');
const path = require('path');

const distHtml = fs.readFileSync(path.join(__dirname, '..', 'dist', 'en', 'videos', 'index.html'), 'utf8');
const audioMatches = distHtml.match(/data-audio="([^"]*)"/g) || [];
console.log('Total data-audio attributes found in dist/en/videos/index.html:', audioMatches.length);
console.log('Sample data-audio attributes:\n', audioMatches.slice(0, 15).join('\n'));
