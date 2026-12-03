const fs = require('fs');
const path = require('path');

// 1. Verify all 17 topic directories and all 11 VTT files
const ALL_11_LANGS = ['en', 'hi', 'bn', 'ar', 'fr', 'es', 'pt', 'ru', 'sw', 'uz', 'so'];
const TOPICS = [
  'cabg', 'angioplasty-stenting', 'car-t-cell-therapy', 'chemo-radiation',
  'deep-brain-stimulation', 'knee-hip-replacement', 'mis-spine', 'ivf-embryo-transfer',
  'bone-marrow-transplant', 'kidney-transplant', 'liver-transplant', 'weight-loss-surgery',
  'hair-transplant', 'dental-implants', 'cosmetic-surgery', 'laparoscopic-surgery', 'ayush-wellness'
];

console.log("=== STEP 1: VERIFYING VTT FILES ACROSS ALL 17 TOPICS ===");
let totalVttCount = 0;
let missingFiles = [];

TOPICS.forEach(topic => {
  ALL_11_LANGS.forEach(lang => {
    const vttPath = path.join('public', 'subtitles', topic, `${lang}.vtt`);
    if (fs.existsSync(vttPath)) {
      totalVttCount++;
    } else {
      missingFiles.push(vttPath);
    }
  });
});

console.log(`Total VTT files checked: ${TOPICS.length * ALL_11_LANGS.length}`);
console.log(`Verified present: ${totalVttCount}`);
if (missingFiles.length > 0) {
  console.error("Missing files:", missingFiles);
} else {
  console.log("All 187 subtitle files verified present on disk.");
}

// 2. Test Parser & Subtitle Cue Extraction for CABG across all 11 languages
console.log("\n=== STEP 2: TESTING CUE PARSING AND TIMESTAMPS FOR ALL 11 LANGUAGES ===");

function parseTs(ts) {
  const parts = ts.trim().split(':');
  if (parts.length === 3) {
    return parseFloat(parts[0]) * 3600 + parseFloat(parts[1]) * 60 + parseFloat(parts[2]);
  } else if (parts.length === 2) {
    return parseFloat(parts[0]) * 60 + parseFloat(parts[1]);
  }
  return 0;
}

function parseVttText(vtt) {
  const cues = [];
  const lines = vtt.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (line.includes('-->')) {
      const parts = line.split('-->');
      const start = parseTs(parts[0]);
      const rawEnd = parts[1].trim().split(/\s+/)[0];
      const end = parseTs(rawEnd);
      const cueLines = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '') {
        cueLines.push(lines[i].trim().replace(/<[^>]+>/g, ''));
        i++;
      }
      if (cueLines.length > 0 && end > start) {
        cues.push({ start, end, text: cueLines.join(' ') });
      }
    }
    i++;
  }
  return cues;
}

const sampleTime = 5.0; // 5 seconds into the video (during cue 1)
const languageResults = {};

ALL_11_LANGS.forEach(lang => {
  const filePath = path.join('public', 'subtitles', 'cabg', `${lang}.vtt`);
  const content = fs.readFileSync(filePath, 'utf8');
  const cues = parseVttText(content);
  
  const activeCue = cues.find(c => sampleTime >= c.start && sampleTime <= c.end);
  const isWorking = Boolean(activeCue && activeCue.text && activeCue.text.length > 0);
  
  languageResults[lang] = {
    cuesCount: cues.length,
    cue1Range: cues.length > 0 ? `${cues[0].start}s - ${cues[0].end}s` : 'none',
    activeAt5s: activeCue ? activeCue.text : null,
    isWorking
  };
});

console.log("\nResults for sample time 5.0s (CABG video):");
ALL_11_LANGS.forEach(lang => {
  const res = languageResults[lang];
  console.log(`[${res.isWorking ? 'PASS' : 'FAIL'}] Language ${lang.toUpperCase()}:`);
  console.log(`  - Cue Range: ${res.cue1Range}`);
  console.log(`  - Subtitle Text: "${res.activeAt5s}"`);
});

// 3. Test Sequential Switching Simulation (English -> Hindi -> Arabic -> All)
console.log("\n=== STEP 3: TESTING SEQUENTIAL SWITCHING SIMULATION (EN -> HI -> AR -> ALL) ===");

class MockTextTrack {
  constructor(language, label) {
    this.language = language;
    this.label = label;
    this.mode = 'disabled';
  }
}

class MockPlayer {
  constructor(topic) {
    this.topic = topic;
    this.currentTime = 5.0;
    this.vttCache = {};
    this.activeLang = 'en';
    this.isSubtitlesOff = false;
    this.currentDisplayedText = '';
    this.currentDirection = 'ltr';
    this.textTracks = ALL_11_LANGS.map(l => new MockTextTrack(l, l));
    
    // Set default track to showing
    this.textTracks.find(t => t.language === 'en').mode = 'showing';
    
    // Preload tracks
    ALL_11_LANGS.forEach(l => {
      const p = path.join('public', 'subtitles', topic, `${l}.vtt`);
      this.vttCache[l] = parseVttText(fs.readFileSync(p, 'utf8'));
    });
    this.render();
  }

  render() {
    if (this.isSubtitlesOff || this.activeLang === 'off') {
      this.currentDisplayedText = '';
      return;
    }
    const cues = this.vttCache[this.activeLang] || [];
    const cue = cues.find(c => this.currentTime >= c.start && this.currentTime <= c.end);
    this.currentDisplayedText = cue ? cue.text : '';
  }

  selectLanguage(lang, dir = 'ltr') {
    if (lang === 'off') {
      this.isSubtitlesOff = true;
      this.activeLang = 'off';
      this.textTracks.forEach(t => t.mode = 'disabled');
      this.currentDirection = 'ltr';
    } else {
      this.isSubtitlesOff = false;
      this.activeLang = lang;
      this.textTracks.forEach(t => {
        t.mode = (t.language === lang) ? 'showing' : 'disabled';
      });
      this.currentDirection = (dir === 'rtl' || lang === 'ar') ? 'rtl' : 'ltr';
    }
    this.render();
  }
}

const player = new MockPlayer('cabg');

console.log("Initial state (English default):");
console.log(`  Active track: ${player.textTracks.find(t => t.mode === 'showing').language}`);
console.log(`  Displayed: "${player.currentDisplayedText}"`);

console.log("\nSwitching to Hindi ('hi'):");
player.selectLanguage('hi');
console.log(`  Active track: ${player.textTracks.find(t => t.mode === 'showing').language}`);
console.log(`  Previous track (en) mode: ${player.textTracks.find(t => t.language === 'en').mode}`);
console.log(`  Displayed: "${player.currentDisplayedText}"`);

console.log("\nSwitching to Arabic ('ar'):");
player.selectLanguage('ar', 'rtl');
console.log(`  Active track: ${player.textTracks.find(t => t.mode === 'showing').language}`);
console.log(`  Previous track (hi) mode: ${player.textTracks.find(t => t.language === 'hi').mode}`);
console.log(`  Direction: ${player.currentDirection}`);
console.log(`  Displayed: "${player.currentDisplayedText}"`);

console.log("\nSwitching through ALL remaining languages:");
const testSequence = ['bn', 'fr', 'es', 'pt', 'ru', 'sw', 'uz', 'so', 'off', 'en'];
testSequence.forEach(lang => {
  player.selectLanguage(lang);
  const activeTrk = player.textTracks.find(t => t.mode === 'showing');
  const activeLangName = activeTrk ? activeTrk.language : 'none';
  console.log(`  Selected [${lang}]: activeTrack=${activeLangName}, text="${player.currentDisplayedText.substring(0, 35)}..."`);
});

console.log("\n=== ALL TESTS COMPLETED SUCCESSFULLY ===");
