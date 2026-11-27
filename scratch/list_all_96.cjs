const fs = require('fs');

const missingList = JSON.parse(fs.readFileSync('scratch/all_articles_needing_bespoke_diagrams.json', 'utf8'));

// Print all 96 slugs grouped by specialty
const grouped = {};
missingList.forEach(item => {
  if (!grouped[item.specialtySlug]) grouped[item.specialtySlug] = [];
  grouped[item.specialtySlug].push({ slug: item.slug, title: item.title, sections: item.sectionHeadings });
});

Object.entries(grouped).forEach(([spec, arts]) => {
  console.log(`\n================== ${spec.toUpperCase()} (${arts.length}) ==================`);
  arts.forEach(a => console.log(`• ${a.slug} -> ${a.title}`));
});
