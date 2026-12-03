import sharp from 'sharp';

async function generateCroppedLogo() {
  const pngPath = 'public/images/brand/nuhavi-health-logo.png';
  const outputPath = 'public/images/brand/nuhavi-health-logo-cropped.png';

  // Crop box:
  // minX = 61, minY = 208, maxX = 826, maxY = 675
  // Width = 766, Height = 468
  // Adding 12px padding on all sides:
  const padding = 12;
  const left = 61 - padding; // 49
  const top = 208 - padding;  // 196
  const width = 766 + (padding * 2); // 790
  const height = 468 + (padding * 2); // 492

  console.log(`Extracting: left=${left}, top=${top}, width=${width}, height=${height}`);

  await sharp(pngPath)
    .extract({
      left,
      top,
      width,
      height
    })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  const meta = await sharp(outputPath).metadata();
  console.log(`Generated cropped logo: ${outputPath} (${meta.width}x${meta.height})`);
}

generateCroppedLogo().catch(console.error);
