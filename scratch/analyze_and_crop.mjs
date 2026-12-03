import sharp from 'sharp';
import fs from 'fs';

async function process() {
  const pngPath = 'public/images/brand/nuhavi-health-logo.png';
  const jpgPath = 'public/images/brand/nuhavi-health-logo.jpg';

  console.log('Inspecting source images...');
  const pngMeta = await sharp(pngPath).metadata();
  const jpgMeta = await sharp(jpgPath).metadata();

  console.log(`PNG: ${pngMeta.width}x${pngMeta.height}, channels=${pngMeta.channels}`);
  console.log(`JPG: ${jpgMeta.width}x${jpgMeta.height}, channels=${jpgMeta.channels}`);

  // Get raw pixel buffer of PNG to find bounding box of content
  const { data, info } = await sharp(pngPath)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const channels = info.channels;

  let minX = width, minY = height, maxX = 0, maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      
      // Check if pixel is not white (allow slight threshold for antialiased white background, e.g. < 250)
      if (r < 250 || g < 250 || b < 250) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  console.log(`Content bounding box: left=${minX}, top=${minY}, right=${maxX}, bottom=${maxY}`);
  const contentWidth = maxX - minX + 1;
  const contentHeight = maxY - minY + 1;
  console.log(`Content dimensions: ${contentWidth} x ${contentHeight}`);

  // Add small balanced margin (e.g. 10-15px) so elements aren't right against the raster edge
  const paddingX = 12;
  const paddingY = 12;

  const cropLeft = Math.max(0, minX - paddingX);
  const cropTop = Math.max(0, minY - paddingY);
  const cropRight = Math.min(width - 1, maxX + paddingX);
  const cropBottom = Math.min(height - 1, maxY + paddingY);

  const cropWidth = cropRight - cropLeft + 1;
  const cropHeight = cropBottom - cropTop + 1;

  console.log(`Crop region with padding: left=${cropLeft}, top=${cropTop}, width=${cropWidth}, height=${cropHeight}`);

  // Create high-resolution cropped PNG derivative
  // Name: public/images/brand/nuhavi-health-logo-cropped.png
  const outputPath = 'public/images/brand/nuhavi-health-logo-cropped.png';

  await sharp(pngPath)
    .extract({
      left: cropLeft,
      top: cropTop,
      width: cropWidth,
      height: cropHeight
    })
    .png({ compressionLevel: 9, quality: 100 })
    .toFile(outputPath);

  const outMeta = await sharp(outputPath).metadata();
  const outStat = fs.statSync(outputPath);
  console.log(`Created: ${outputPath}`);
  console.log(`Final dimensions: ${outMeta.width} x ${outMeta.height}, size: ${outStat.size} bytes`);
}

process().catch(console.error);
