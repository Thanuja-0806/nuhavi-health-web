import sharp from 'sharp';

async function findExactBounds() {
  const { data, info } = await sharp('public/images/brand/nuhavi-health-logo.png')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;

  let minX = width, minY = height, maxX = 0, maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      // Actual brand colors:
      // Navy: r~15, g~35, b~64 (lum ~30)
      // Gold: r~196, g~154, b~60 (lum ~160)
      // Gray tagline: r~100, g~116, b~139 (lum ~110)
      // Off-white border noise: r=243 (lum ~243)
      if (lum < 235) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  console.log(`Exact Brand Content Box:`);
  console.log(`  minX = ${minX}`);
  console.log(`  minY = ${minY}`);
  console.log(`  maxX = ${maxX}`);
  console.log(`  maxY = ${maxY}`);
  console.log(`  width = ${maxX - minX + 1}`);
  console.log(`  height = ${maxY - minY + 1}`);

  // Let's also inspect what's at minX, maxX, minY, maxY
  console.log(`  Top element begins at y = ${minY}`);
  console.log(`  Bottom element ends at y = ${maxY}`);
  console.log(`  Left element begins at x = ${minX}`);
  console.log(`  Right element ends at x = ${maxX}`);
}

findExactBounds().catch(console.error);
