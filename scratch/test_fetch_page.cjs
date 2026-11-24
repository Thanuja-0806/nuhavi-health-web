const http = require('http');

http.get('http://127.0.0.1:4321/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status code:', res.statusCode);
    console.log('Includes clinical-flowchart-card:', data.includes('clinical-flowchart-card'));
    console.log('Includes process-diagram-card:', data.includes('process-diagram-card'));
    console.log('Includes step-illustration-box:', data.includes('step-illustration-box'));
    console.log('Includes svg:', data.includes('<svg'));
    const match = data.match(/<section class="clinical-flowchart-card"[\s\S]*?<\/section>/);
    if (match) {
      console.log('Flowchart section length:', match[0].length);
      console.log('Preview:');
      console.log(match[0].slice(0, 500));
    }
  });
}).on('error', (err) => {
  console.error('Request error:', err.message);
});
