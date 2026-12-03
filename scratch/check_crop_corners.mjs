import sharp from 'sharp';

async function check() {
  const { data, info } = await sharp('public/images/brand/nuhavi-health-logo-cropped.png')
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  function p(x, y) {
    const idx = (y * width + x) * channels;
    return [data[idx], data[idx+1], data[idx+2]];
  }
  console.log('Top-left (0,0):', p(0, 0));
  console.log('Top-right (width-1, 0):', p(width-1, 0));
  console.log('Bottom-left (0, height-1):', p(0, height-1));
  console.log('Bottom-right (width-1, height-1):', p(width-1, height-1));
}

check().catch(console.error);
