const fs = require('fs');
const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

const startIdx = content.indexOf('export const knowledgeArticles: KnowledgeArticle[] = [');
const blocks = content.slice(startIdx).split(/\n  \{\s*\n\s*"id":/g).slice(1);

const origHead = JSON.parse(fs.readFileSync('scratch/original_head_diagrams.json', 'utf8'));
const origMap = new Map();
origHead.forEach(d => origMap.set(d.slug, d));

const needDiagrams = [];

blocks.forEach(b => {
  const slug = (b.match(/"slug":\s*"([^"]+)"/) || [])[1];
  const title = (b.match(/"title":\s*"([^"]+)"/) || [])[1];
  const specialtySlug = (b.match(/"specialtySlug":\s*"([^"]+)"/) || [])[1];
  const overview = (b.match(/"overview":\s*"([^"]+)"/) || [])[1];

  if (!origMap.has(slug)) {
    // Extract section headings
    const sectionHeadings = [...b.matchAll(/"heading":\s*"([^"]+)"/g)].map(m => m[1]);
    needDiagrams.push({
      slug,
      title,
      specialtySlug,
      overview,
      sectionHeadings
    });
  }
});

console.log('Total articles needing bespoke diagrams:', needDiagrams.length);
fs.writeFileSync('scratch/all_articles_needing_bespoke_diagrams.json', JSON.stringify(needDiagrams, null, 2));

// Summary per specialty
const counts = {};
needDiagrams.forEach(a => counts[a.specialtySlug] = (counts[a.specialtySlug] || 0) + 1);
console.log('Per specialty breakdown:', counts);
