const fs = require('fs');

const missing10 = JSON.parse(fs.readFileSync('scratch/missing_articles_detailed.json', 'utf8'));
console.log('missing in first 10 count:', missing10.length);
console.log('Sample missing 0:', missing10[0].slug, missing10[0].title);
console.log('Sample missing sections:', missing10[0].sections.map(s => s.heading));

const spEntries = JSON.parse(fs.readFileSync('scratch/all_specialtyArticlesData_entries.json', 'utf8'));
console.log('spEntries (other 5 specialties) count:', spEntries.length);
console.log('Sample other 0:', spEntries[0].slug, spEntries[0].title, spEntries[0].specialtySlug);
