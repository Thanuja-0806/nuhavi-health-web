import sharp from 'sharp';
import fs from 'fs';

async function updateFavicons() {
  const iconSrc = 'public/images/brand/nuhavi-icon.png';
  if (!fs.existsSync(iconSrc)) {
    console.error('Icon source not found!');
    return;
  }

  console.log('Generating favicon derivatives from nuhavi-icon.png...');

  // 16x16
  await sharp(iconSrc)
    .resize(16, 16, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/favicon-16x16.png');

  // 32x32
  await sharp(iconSrc)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/favicon-32x32.png');

  // 180x180 (apple-touch-icon)
  await sharp(iconSrc)
    .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/apple-touch-icon.png');

  // 192x192 (PWA / android)
  await sharp(iconSrc)
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/icon-192.png');

  // 512x512
  await sharp(iconSrc)
    .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('public/icon-512.png');

  console.log('Favicons updated successfully.');
}

updateFavicons().catch(console.error);
