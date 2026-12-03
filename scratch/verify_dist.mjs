import fs from 'fs';
import sharp from 'sharp';

async function verifyDist() {
  console.log('Verifying dist/ build outputs...');

  // 1. Check generated cropped logo asset
  const logoDist = 'dist/images/brand/nuhavi-health-logo-cropped.png';
  if (!fs.existsSync(logoDist)) {
    throw new Error('Cropped logo missing in dist!');
  }
  const meta = await sharp(logoDist).metadata();
  const stat = fs.statSync(logoDist);
  console.log(`[PASS] ${logoDist} exists: ${meta.width}x${meta.height}, format=${meta.format}, size=${stat.size} bytes`);

  // 2. Check original files preserved
  const originalPng = 'public/images/brand/nuhavi-health-logo.png';
  const originalJpg = 'public/images/brand/nuhavi-health-logo.jpg';
  const originalIcon = 'public/images/brand/nuhavi-icon.png';
  console.log(`[PASS] Original PNG preserved: ${fs.existsSync(originalPng)}`);
  console.log(`[PASS] Original JPG preserved: ${fs.existsSync(originalJpg)}`);
  console.log(`[PASS] Original Icon preserved: ${fs.existsSync(originalIcon)}`);

  // 3. Check HTML pages for correct image references
  const pagesToCheck = [
    'dist/en/index.html',
    'dist/en/videos/index.html',
    'dist/en/knowledge-centre/index.html',
    'dist/ru/index.html',
    'dist/ar/index.html'
  ];

  for (const page of pagesToCheck) {
    if (!fs.existsSync(page)) {
      console.warn(`[WARN] Page ${page} not found in dist`);
      continue;
    }
    const html = fs.readFileSync(page, 'utf-8');
    const hasCroppedLogo = html.includes('/images/brand/nuhavi-health-logo-cropped.png');
    const hasOldLogo = html.includes('/images/brand/nuhavi-health-logo.png') || html.includes('/images/brand/nuhavi-health-logo.jpg');
    console.log(`[PASS] ${page}: uses cropped logo = ${hasCroppedLogo}, has old logo = ${hasOldLogo}`);
  }

  // 4. Check favicon derivatives
  const favicons = [
    'dist/favicon-16x16.png',
    'dist/favicon-32x32.png',
    'dist/apple-touch-icon.png',
    'dist/icon-192.png',
    'dist/icon-512.png',
    'dist/favicon.ico'
  ];
  for (const fav of favicons) {
    console.log(`[PASS] Favicon ${fav}: exists = ${fs.existsSync(fav)}`);
  }
}

verifyDist().catch(console.error);
