const fs = require('fs');
const { execSync } = require('child_process');

const original = execSync('git show HEAD:src/data/knowledgeData.ts', { maxBuffer: 20 * 1024 * 1024 }).toString('utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = original.indexOf(marker);
const arrayText = original.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const articles = JSON.parse(arrayText);

console.log('Total HEAD articles:', articles.length);

const analysis = articles.map((a, idx) => {
  return {
    index: idx + 1,
    id: a.id,
    specialty: a.specialtySlug,
    slug: a.slug,
    title: a.title,
    hasOriginalDiagram: !!(a.diagram && a.diagram.steps && a.diagram.steps.length > 0),
    originalDiagramTitle: a.diagram ? a.diagram.title : null,
    originalSteps: a.diagram ? a.diagram.steps : null,
    sectionHeadings: a.sections ? a.sections.map(s => s.heading) : [],
    overview: a.overview ? a.overview.slice(0, 150) + '...' : ''
  };
});

fs.writeFileSync('scratch/article_content_analysis.json', JSON.stringify(analysis, null, 2), 'utf8');
console.log('Saved to scratch/article_content_analysis.json');
