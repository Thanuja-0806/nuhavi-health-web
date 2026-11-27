const fs = require('fs');

const content = fs.readFileSync('scratch/all_specialtyArticlesData_entries.json', 'utf8');
const entries = JSON.parse(content);

const specs = ['liver-transplant', 'dental-care', 'ayush-wellness', 'general-surgery', 'cosmetic-surgery'];

specs.forEach(s => {
  console.log(`\n=== Specialty: ${s} ===`);
  const items = entries.filter(e => e.specialty === s);
  items.forEach(it => {
    console.log(`- [${it.type}] ${it.num}: "${it.title}" (slug: ${it.slug})`);
  });
});
