const http = require('http');
const { spawn } = require('child_process');

async function probe() {
  console.log('Starting preview server on port 4329...');
  const server = spawn('cmd.exe', ['/c', 'npx astro preview --port 4329'], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }
  });

  server.stdout.on('data', (d) => console.log('[server stdout]:', d.toString().trim()));
  server.stderr.on('data', (d) => console.error('[server stderr]:', d.toString().trim()));

  // Wait for server to be ready
  await new Promise((r) => setTimeout(r, 4000));

  const pages = [
    '/en/cookies/',
    '/en/contact/',
    '/en/disclaimer/',
    '/en/partnerships/',
    '/en/observerships/',
    '/en/standards/',
    '/en/terms/',
    '/en/travel-visa/',
    '/en/grievance/',
    '/en/request-opinion/'
  ];

  function fetchUrl(path) {
    return new Promise((resolve, reject) => {
      const req = http.get(`http://localhost:4329${path}`, (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => resolve({ status: res.statusCode, length: data.length }));
      });
      req.on('error', reject);
    });
  }

  for (const p of pages) {
    try {
      const res = await fetchUrl(p);
      console.log(`Page: ${p.padEnd(25)} | HTTP Status: ${res.status} | Length: ${res.length} bytes`);
    } catch (err) {
      console.error(`Failed ${p}:`, err.message);
    }
  }

  console.log('Stopping preview server...');
  server.kill();
  process.exit(0);
}

probe().catch(console.error);
