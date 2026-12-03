import sharp from 'sharp';

async function checkPixels() {
  const { data, info } = await sharp('public/images/brand/nuhavi-health-logo.png')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;

  function getPixel(x, y) {
    const idx = (y * width + x) * channels;
    return [data[idx], data[idx + 1], data[idx + 2]];
  }

  console.log('Top-left (0,0):', getPixel(0, 0));
  console.log('Top-right (width-1, 0):', getPixel(width - 1, 0));
  console.log('Bottom-left (0, height-1):', getPixel(0, height - 1));
  console.log('Bottom-right (width-1, height-1):', getPixel(width - 1, height - 1));
  console.log('Center (width/2, height/2):', getPixel(Math.floor(width/2), Math.floor(height/2)));

  // Sample row 0, 10, 50, 100, 200, 230, etc.
  for (let y = 0; y < height; y += 40) {
    let nonWhiteCount = 0;
    for (let x = 0; x < width; x++) {
      const p = getPixel(x, y);
      // Let's print non-white if luminance < 240
      const lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
      if (lum < 240) {
        nonWhiteCount++;
      }
    }
    console.log(`Row y=${y}: non-white pixels count = ${nonWhiteCount}`);
  }

  // Also check column non-white counts
  for (let x = 0; x < width; x += 40) {
    let nonWhiteCount = 0;
    for (let y = 0; y < height; y++) {
      const p = getPixel(x, y);
      const lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
      if (lum < 240) {
        nonWhiteCount++;
      }
    }
    console.log(`Col x=${x}: non-white pixels count = ${nonWhiteCount}`);
  }
}

checkPixels().catch(console.error);
