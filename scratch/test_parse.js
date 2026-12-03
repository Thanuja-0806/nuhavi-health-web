const fs = require('fs');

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
      const end = parseTs(parts[1].split(' ')[0]);
      const cueLines = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '') {
        cueLines.push(lines[i].trim().replace(/<[^>]+>/g, ''));
        i++;
      }
      if (cueLines.length > 0) {
        cues.push({ start, end, text: cueLines.join(' ') });
      }
    }
    i++;
  }
  return cues;
}

const vtt = fs.readFileSync('public/subtitles/cabg/hi.vtt', 'utf8');
const cues = parseVttText(vtt);
console.log('Parsed cues count:', cues.length);
console.log('Cue 0:', cues[0]);
