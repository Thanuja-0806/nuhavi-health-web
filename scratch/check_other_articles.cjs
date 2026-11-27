const fs = require('fs');
const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const otherSpecs = ['liver-transplant', 'dental-care', 'ayush-wellness', 'general-surgery', 'cosmetic-surgery'];

// Let's find all articles in these 5 specialties
const startIdx = content.indexOf('export const knowledgeArticles: KnowledgeArticle[] = [');
const blocks = content.slice(startIdx).split(/\n  \{\s*\n\s*"id":/g).slice(1);

const otherArticles = [];
blocks.forEach(b => {
  const specMatch = b.match(/"specialtySlug":\s*"([^"]+)"/);
  const spec = specMatch ? specMatch[1] : '';
  if (otherSpecs.includes(spec)) {
    const slugMatch = b.match(/"slug":\s*"([^"]+)"/);
    const titleMatch = b.match(/"title":\s*"([^"]+)"/);
    otherArticles.push({
      specialty: spec,
      slug: slugMatch ? slugMatch[1] : '',
      title: titleMatch ? titleMatch[1] : ''
    });
  }
});

console.log('Total articles in the other 5 specialties:', otherArticles.length);
otherSpecs.forEach(spec => {
  const items = otherArticles.filter(a => a.specialty === spec);
  console.log(`\n--- ${spec} (${items.length} articles) ---`);
  items.forEach(a => console.log(`  ${a.slug} | ${a.title}`));
});
