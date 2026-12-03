const fs = require('fs');
const path = require('path');

const SUPPORTED_LANGS = ['en', 'hi', 'bn', 'ar', 'fr', 'es', 'pt', 'ru', 'sw', 'uz', 'so'];

const topicDirs = fs.readdirSync('public/subtitles').filter(f => fs.statSync(path.join('public/subtitles', f)).isDirectory());

console.log('Found', topicDirs.length, 'topic directories:');

const auditResults = {};

topicDirs.forEach(topic => {
  auditResults[topic] = {};
  SUPPORTED_LANGS.forEach(lang => {
    const vttPath = path.join('public/subtitles', topic, `${lang}.vtt`);
    if (fs.existsSync(vttPath)) {
      const content = fs.readFileSync(vttPath, 'utf8');
      const lines = content.split('\n').filter(l => l.trim().length > 0);
      const cueLines = lines.filter(l => !l.startsWith('WEBVTT') && !l.includes('-->') && !/^\d+$/.test(l.trim()));
      auditResults[topic][lang] = {
        exists: true,
        size: fs.statSync(vttPath).size,
        cuesCount: cueLines.length,
        sample: cueLines.slice(0, 2).join(' | ')
      };
    } else {
      auditResults[topic][lang] = { exists: false };
    }
  });
});

console.log(JSON.stringify(auditResults, null, 2));
