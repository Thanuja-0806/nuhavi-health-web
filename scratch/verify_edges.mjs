import sharp from 'sharp';

async function verifyEdges() {
  const { data, info } = await sharp('public/images/brand/nuhavi-health-logo.png')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;

  function getPixel(x, y) {
    const idx = (y * width + x) * channels;
    return [data[idx], data[idx + 1], data[idx + 2]];
  }

  console.log('Testing top edge around y=208:');
  for (let y = 205; y <= 212; y++) {
    let nonWhite = 0;
    for (let x = 0; x < width; x++) {
      const p = getPixel(x, y);
      const lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
      if (lum < 235) nonWhite++;
    }
    console.log(`  y=${y}: nonWhite=${nonWhite}`);
  }

  console.log('Testing bottom edge around y=675:');
  for (let y = 672; y <= 678; y++) {
    let nonWhite = 0;
    for (let x = 0; x < width; x++) {
      const p = getPixel(x, y);
      const lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
      if (lum < 235) nonWhite++;
    }
    console.log(`  y=${y}: nonWhite=${nonWhite}`);
  }

  console.log('Testing left edge around x=61:');
  for (let x = 58; x <= 64; x++) {
    let nonWhite = 0;
    for (let y = 0; y < height; y++) {
      const p = getPixel(x, y);
      const lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
      if (lum < 235) nonWhite++;
    }
    console.log(`  x=${x}: nonWhite=${nonWhite}`);
  }

  console.log('Testing right edge around x=826:');
  for (let x = 824; x <= 830; x++) {
    let nonWhite = 0;
    for (let y = 0; y < height; y++) {
      const p = getPixel(x, y);
      const lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
      if (lum < 235) nonWhite++;
    }
    console.log(`  x=${x}: nonWhite=${nonWhite}`);
  }
}

verifyEdges().catch(console.error);
