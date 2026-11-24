const fs = require('fs');
const { execSync } = require('child_process');

const original = execSync('git show HEAD:src/data/knowledgeData.ts', { maxBuffer: 20 * 1024 * 1024 }).toString('utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = original.indexOf(marker);
const arrayText = original.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const articles = JSON.parse(arrayText);

const missingArticles = articles.filter(a => !a.diagram || !a.diagram.steps || a.diagram.steps.length === 0);

console.log('Missing articles count:', missingArticles.length);

const detailed = missingArticles.map(a => {
  return {
    slug: a.slug,
    specialty: a.specialtySlug,
    title: a.title,
    overview: a.overview,
    sections: a.sections.map(s => {
      return {
        heading: s.heading,
        paragraphs: s.paragraphs ? s.paragraphs.slice(0, 2) : [],
        bullets: s.bullets ? s.bullets.map(b => b.text).slice(0, 3) : []
      };
    })
  };
});

fs.writeFileSync('scratch/missing_articles_detailed.json', JSON.stringify(detailed, null, 2), 'utf8');
console.log('Saved to scratch/missing_articles_detailed.json');
