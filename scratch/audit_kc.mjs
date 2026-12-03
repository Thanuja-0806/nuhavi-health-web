import fs from 'node:fs';
import path from 'node:path';

const kd = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const lines = kd.split('\n');
let curSpec = '';
const specs = {};
const reviewers = {};
const dates = {};
const drafts = {};
const videos = {};
const samples = [];

for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  let m;
  if ((m = l.match(/specialtySlug:\s*['"]([^'"]+)['"]/))) {
    curSpec = m[1];
    specs[curSpec] = (specs[curSpec] || 0) + 1;
  }
  if ((m = l.match(/reviewer:\s*['"]([^'"]+)['"]/))) {
    reviewers[m[1]] = (reviewers[m[1]] || 0) + 1;
  }
  if ((m = l.match(/reviewDate:\s*['"]([^'"]+)['"]/))) {
    dates[m[1]] = (dates[m[1]] || 0) + 1;
  }
  if ((m = l.match(/draftStatus:\s*['"]([^'"]+)['"]/))) {
    drafts[m[1]] = (drafts[m[1]] || 0) + 1;
  }
  if (l.includes('videoExplainer:')) {
    videos[curSpec] = (videos[curSpec] || 0) + 1;
    samples.push({ line: i + 1, spec: curSpec, text: l.trim() });
  }
}

console.log(JSON.stringify({
  specialtyCount: Object.keys(specs).length,
  totalArticles: Object.values(specs).reduce((a, b) => a + b, 0),
  specs,
  reviewers,
  dates,
  drafts,
  videos,
  sampleVideos: samples.slice(0, 10),
}, null, 2));

// Check root directory & src for any reviewer/doctor assignments or November 2026 dates
const searchTerms = ['smaran', 'suhasini', 'november 2026', 'nov 2026', '2026-11', 'draft —', 'clinical explainer video', 'watch the explainer video', 'to be assigned'];
const found = {};
searchTerms.forEach((t) => (found[t] = []));

function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.git', '.astro'].includes(e.name)) continue;
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(astro|ts|tsx|js|mjs|cjs|md|mdx|json|txt)$/.test(e.name)) {
      const txt = fs.readFileSync(f, 'utf8').toLowerCase();
      for (const t of searchTerms) {
        if (txt.includes(t)) found[t].push(f);
      }
    }
  }
}
walk('.');
console.log('\nGLOBAL MATCHES:', JSON.stringify(found, null, 2));
