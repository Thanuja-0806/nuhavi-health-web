import fs from 'fs';

async function main() {
  try {
    const sharp = (await import('sharp')).default;
    const files = [
      'public/images/brand/nuhavi-health-logo.png',
      'public/images/brand/nuhavi-health-logo.jpg',
      'public/images/brand/nuhavi-icon.png'
    ];
    for (const f of files) {
      if (fs.existsSync(f)) {
        const meta = await sharp(f).metadata();
        const stat = fs.statSync(f);
        console.log(`${f} : Width=${meta.width}, Height=${meta.height}, Format=${meta.format}, Channels=${meta.channels}, Size=${stat.size} bytes`);
      } else {
        console.log(`${f} : NOT FOUND`);
      }
    }
  } catch (e) {
    console.error('Sharp error:', e.message);
  }
}

main();
