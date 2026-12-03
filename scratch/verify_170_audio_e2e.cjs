const fs = require('fs');
const path = require('path');
const { getAvailableSubtitleTracks, TOPIC_SUBTITLE_LANGUAGES } = require('../src/data/videoLanguagesData.ts');

const topics = Object.keys(TOPIC_SUBTITLE_LANGUAGES);
const requiredLangs = ['hi', 'bn', 'ar', 'fr', 'es', 'pt', 'ru', 'sw', 'uz', 'so'];

console.log('=== VERIFYING ALL 170 AUDIO FILES & DATA MAPPINGS ===\n');

let totalVerifiedFiles = 0;
let missingFiles = 0;
let errors = [];

topics.forEach(topic => {
  const tracks = getAvailableSubtitleTracks(topic);
  const trackMap = new Map(tracks.map(t => [t.code, t]));
  
  // 1. Check English
  const enTrack = trackMap.get('en');
  if (!enTrack || !enTrack.hasAudio) {
    errors.push(`[${topic}] English track missing or hasAudio=false`);
  }

  // 2. Check 10 non-English languages
  requiredLangs.forEach(lang => {
    const tr = trackMap.get(lang);
    if (!tr) {
      errors.push(`[${topic}] Missing track for ${lang}`);
      missingFiles++;
      return;
    }

    if (!tr.audioSrc) {
      errors.push(`[${topic}] audioSrc undefined for ${lang}`);
      missingFiles++;
      return;
    }

    const expectedRel = `/audio/${topic}/${lang}.mp3`;
    if (tr.audioSrc !== expectedRel) {
      errors.push(`[${topic}] audioSrc mismatch: expected ${expectedRel}, got ${tr.audioSrc}`);
    }

    const diskPath = path.join(__dirname, '..', 'public', 'audio', topic, `${lang}.mp3`);
    if (!fs.existsSync(diskPath)) {
      errors.push(`[${topic}] Missing file on disk: ${diskPath}`);
      missingFiles++;
    } else {
      const stats = fs.statSync(diskPath);
      if (stats.size < 1000) {
        errors.push(`[${topic}] File too small (${stats.size} bytes): ${diskPath}`);
      } else {
        totalVerifiedFiles++;
      }
    }
  });
});

console.log(`Total Topics: ${topics.length}`);
console.log(`Total Audio Files Verified on Disk (> 1KB): ${totalVerifiedFiles} / 170`);
console.log(`Missing Files: ${missingFiles}`);

if (errors.length > 0) {
  console.error('\nErrors encountered:');
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
} else {
  console.log('\n[SUCCESS] All 170 audio files and language mappings verified 100% valid!');
}
