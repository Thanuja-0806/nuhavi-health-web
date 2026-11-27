const http = require('http');

const urls = [
  '/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/',
  '/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/',
  '/en/knowledge-centre/orthopedics/hip-replacement-surgery-explained/',
  '/en/knowledge-centre/spine-surgery/understanding-slip-disc-and-its-symptoms/',
  '/en/knowledge-centre/cosmetic-surgery/rhinoplasty-aesthetic-functional-correction/',
  '/en/knowledge-centre/hair-transplantation/fue-hair-transplant-explained/'
];

async function checkUrl(url) {
  return new Promise((resolve) => {
    http.get('http://localhost:4321' + url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const titleMatch = data.match(/<h2 class="flowchart-title-text"[^>]*>([\s\S]*?)<\/h2>/);
        const title = titleMatch ? titleMatch[1].trim() : 'MISSING';
        const steps = [...data.matchAll(/<h3 class="step-card-title"[^>]*>([\s\S]*?)<\/h3>/g)].map(m => m[1].trim());
        const hasSvg = data.includes('medical-svg-viewport');
        const takeawayMatch = data.match(/<span class="takeaway-text"[^>]*>([\s\S]*?)<\/span>/);
        const takeaway = takeawayMatch ? takeawayMatch[1].trim() : 'MISSING';
        resolve({
          url,
          status: res.statusCode,
          title,
          steps,
          hasSvg,
          takeaway: takeaway.slice(0, 45) + '...'
        });
      });
    }).on('error', (e) => {
      resolve({ url, error: e.message });
    });
  });
}

async function run() {
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(JSON.stringify(res, null, 2));
  }
}
run();
