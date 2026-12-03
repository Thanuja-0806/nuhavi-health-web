const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'en', 'videos', 'index.html'), 'utf8');

// Check card buttons
const cardButtonsWithAudio = html.match(/class="nvp-cc-option[^"]*"[^>]*data-audio="\/audio\/[^"]+"/g) || [];
console.log('Card buttons with data-audio="/audio/...":', cardButtonsWithAudio.length);

// Check if any data-audio is empty string on language buttons
const cardButtonsEmptyAudio = html.match(/class="nvp-cc-option[^"]*"[^>]*data-lang="(?!en|off)[^"]+"[^>]*data-audio=""/g) || [];
console.log('Non-En Card buttons with empty data-audio:', cardButtonsEmptyAudio.length);
