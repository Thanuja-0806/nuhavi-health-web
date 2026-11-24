const fs = require('fs');
const data = JSON.parse(fs.readFileSync('scratch/master_155_flowcharts.json', 'utf8'));

const report = [];

for (const [slug, diag] of Object.entries(data)) {
  report.push({
    slug,
    title: diag.title,
    takeaway: diag.takeaway,
    steps: diag.steps.map(s => ({
      num: s.number,
      title: s.title,
      desc: s.description,
      status: s.status,
      statusType: s.statusType,
      illustrationKey: s.illustrationKey
    }))
  });
}

fs.writeFileSync('scratch/all_155_flowcharts_audit.json', JSON.stringify(report, null, 2), 'utf8');
console.log('Saved scratch/all_155_flowcharts_audit.json with', report.length, 'articles.');
