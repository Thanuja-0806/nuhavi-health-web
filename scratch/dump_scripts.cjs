const fs = require('fs');
const content = fs.readFileSync('src/data/explainerScripts.ts', 'utf8');

// evaluate or parse explainerScriptsList
const scripts = [];
const blocks = content.split(/\{\s*"id":/g).slice(1);
for (const b of blocks) {
  const id = b.match(/^\s*"([^"]+)"/)?.[1];
  const title = b.match(/"title":\s*"([^"]+)"/)?.[1];
  const videoSrc = b.match(/"videoSrc":\s*"([^"]+)"/)?.[1];
  const specialtySlug = b.match(/"specialtySlug":\s*"([^"]+)"/)?.[1];
  scripts.push({ id, title, videoSrc, specialtySlug });
}

console.log(JSON.stringify(scripts, null, 2));
