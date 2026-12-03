import fs from 'node:fs';

const fullPath = 'C:/Users/91818/.gemini/antigravity/brain/1bcfac5d-74b9-4b59-96d1-37ca1872742f/.system_generated/logs/transcript_full.jsonl';
const lines = fs.readFileSync(fullPath, 'utf8').split('\n').filter(Boolean);

console.log('Total lines in transcript_full:', lines.length);

for (let i = 0; i < lines.length; i++) {
  const row = JSON.parse(lines[i]);
  const content = typeof row.content === 'string' ? row.content : JSON.stringify(row.content || '');
  if (row.source === 'USER_EXPLICIT') {
    console.log(`[USER line ${i + 1} step ${row.step_index}]:`, content.slice(0, 180).replace(/\s+/g, ' '));
  }
  if (/Ngozi|Patient journeys|Farrukh|Dushanbe|FICTIONAL SAMPLE/i.test(content) && i < lines.length - 30) {
    console.log(`[MATCH BEFORE 2350 line ${i + 1} step ${row.step_index}]:`, content.slice(0, 200).replace(/\s+/g, ' '));
  }
}
