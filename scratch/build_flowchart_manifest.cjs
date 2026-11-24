const fs = require('fs');

// Load original 59 diagrams
const origHead = JSON.parse(fs.readFileSync('scratch/original_head_diagrams.json', 'utf8'));
const origMap = new Map();
origHead.forEach(d => origMap.set(d.slug, d));

console.log('Original diagrams loaded:', origMap.size);

// Load all articles to get the complete list of 155 articles
const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const startIdx = content.indexOf('export const knowledgeArticles: KnowledgeArticle[] = [');
const blocks = content.slice(startIdx).split(/\n  \{\s*\n\s*"id":/g).slice(1);

const articles = blocks.map((b, idx) => {
  const idMatch = b.match(/"id":\s*"([^"]+)"/);
  const slugMatch = b.match(/"slug":\s*"([^"]+)"/);
  const titleMatch = b.match(/"title":\s*"([^"]+)"/);
  const specMatch = b.match(/"specialtySlug":\s*"([^"]+)"/);
  const specTitleMatch = b.match(/"specialtyTitle":\s*"([^"]+)"/);
  const overviewMatch = b.match(/"overview":\s*"([^"]+)"/);

  return {
    id: idMatch ? idMatch[1] : `art-${idx+1}`,
    slug: slugMatch ? slugMatch[1] : '',
    title: titleMatch ? titleMatch[1] : '',
    specialtySlug: specMatch ? specMatch[1] : '',
    specialtyTitle: specTitleMatch ? specTitleMatch[1] : '',
    overview: overviewMatch ? overviewMatch[1] : ''
  };
});

console.log('Total articles found in knowledgeData.ts:', articles.length);
fs.writeFileSync('scratch/all_articles_manifest.json', JSON.stringify(articles, null, 2));
