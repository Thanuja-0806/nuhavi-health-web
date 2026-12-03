const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'en', 'videos', 'index.html'), 'utf8');
const scriptPayloadMatch = html.match(/id="video-scripts-payload"[^>]*>([\s\S]*?)<\/script>/);

if (scriptPayloadMatch) {
  const data = JSON.parse(scriptPayloadMatch[1]);
  console.log('Total items in video-scripts-payload:', data.length);
  const sample = data[0];
  console.log('Sample item id:', sample.id, 'title:', sample.title);
  console.log('Sample tracks in payload:');
  sample.availableTracks.forEach(t => {
    console.log('  code:', t.code, 'hasAudio:', t.hasAudio, 'audioSrc:', t.audioSrc);
  });
} else {
  console.log('No video-scripts-payload found in HTML');
}
