const http = require('http');

const urls = [
  'http://127.0.0.1:4321/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/',
  'http://127.0.0.1:4321/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/',
  'http://127.0.0.1:4321/en/knowledge-centre/liver-transplant/what-happens-during-liver-transplant-surgery/',
  'http://127.0.0.1:4321/en/knowledge-centre/orthopedics/when-do-you-need-a-knee-replacement/',
  'http://127.0.0.1:4321/en/knowledge-centre/dental-care/all-on-4-and-all-on-6-dental-implants-explained/'
];

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', err => reject(err));
  });
}

async function run() {
  for (const url of urls) {
    try {
      const res = await fetchUrl(url);
      console.log(`\nURL: ${url}`);
      console.log(`Status: ${res.status}`);
      const hasCard = res.data.includes('clinical-flowchart-card');
      const hasSvg = res.data.includes('medical-svg-viewport');
      const hasArrow = res.data.includes('flowchart-arrow-wrap');
      const hasPills = res.data.includes('step-status-pill');
      const hasTakeaway = res.data.includes('flowchart-takeaway-bar');
      console.log(` - Flowchart Card: ${hasCard}`);
      console.log(` - Medical SVG: ${hasSvg}`);
      console.log(` - Connectors: ${hasArrow}`);
      console.log(` - Status Badges: ${hasPills}`);
      console.log(` - Takeaway Bar: ${hasTakeaway}`);
    } catch (e) {
      console.error(`Failed ${url}:`, e.message);
    }
  }
}

run();
