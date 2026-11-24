const http = require('http');

function check(url) {
  return new Promise((resolve) => {
    http.get('http://localhost:4321' + url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const titleMatch = data.match(/<h2 class="flowchart-title-text"[^>]*>([\s\S]*?)<\/h2>/);
        const title = titleMatch ? titleMatch[1].trim() : 'MISSING';
        const steps = [...data.matchAll(/<h3 class="step-card-title"[^>]*>([\s\S]*?)<\/h3>/g)].map(m => m[1].trim());
        const statuses = [...data.matchAll(/<span class="status-text"[^>]*>([\s\S]*?)<\/span>/g)].map(m => m[1].trim());
        const hasRealImages = data.includes('step-real-image');
        const realImages = [...data.matchAll(/<img[^>]+class="step-real-image"[^>]+src="([^">]+)"/g)].map(m => m[1]);
        const hasSvg = data.includes('medical-svg-viewport');
        const takeawayMatch = data.match(/<span class="takeaway-text"[^>]*>([\s\S]*?)<\/span>/);
        const takeaway = takeawayMatch ? takeawayMatch[1].trim() : 'MISSING';
        resolve({
          url,
          status: res.statusCode,
          title,
          steps,
          statuses,
          hasRealImages,
          realImages,
          hasSvg,
          takeaway
        });
      });
    }).on('error', err => resolve({ url, error: err.message }));
  });
}

async function run() {
  const r1 = await check('/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/');
  console.log('=== CAD ARTICLE (Matches Reference Image 1 & 2 directly) ===');
  console.log(JSON.stringify(r1, null, 2));

  const r2 = await check('/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/');
  console.log('\n=== HEART ATTACK WARNING ARTICLE (Fixes user screenshot) ===');
  console.log(JSON.stringify(r2, null, 2));
}
run();
