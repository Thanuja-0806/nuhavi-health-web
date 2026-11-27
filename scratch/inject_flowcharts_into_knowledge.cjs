const fs = require('fs');

const masterFlowcharts = JSON.parse(fs.readFileSync('scratch/master_155_flowcharts.json', 'utf8'));

const filePath = 'src/data/knowledgeData.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Find the knowledgeArticles array start
const prefix = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIndex = content.indexOf(prefix);
if (startIndex === -1) {
  console.error('Could not find knowledgeArticles array');
  process.exit(1);
}

// Find where the array ends
const afterPrefix = content.substring(startIndex + prefix.length);
// Find the closing bracket followed by semicolon or export
let bracketDepth = 0;
let endIndex = -1;
let inString = false;
let escape = false;

for (let i = 0; i < afterPrefix.length; i++) {
  const char = afterPrefix[i];
  if (escape) {
    escape = false;
    continue;
  }
  if (char === '\\') {
    escape = true;
    continue;
  }
  if (char === '"' || char === "'") {
    if (!inString) inString = char;
    else if (inString === char) inString = false;
    continue;
  }
  if (!inString) {
    if (char === '[') bracketDepth++;
    else if (char === ']') {
      bracketDepth--;
      if (bracketDepth === 0) {
        endIndex = startIndex + prefix.length + i + 1;
        break;
      }
    }
  }
}

if (endIndex === -1) {
  console.error('Could not find closing bracket for knowledgeArticles');
  process.exit(1);
}

const articlesJsonStr = content.substring(startIndex + prefix.length, endIndex);
let articles;
try {
  articles = JSON.parse(articlesJsonStr);
} catch (e) {
  console.error('Failed to parse articles JSON:', e.message);
  process.exit(1);
}

console.log(`Parsed ${articles.length} articles from knowledgeData.ts`);

let matched = 0;
for (const art of articles) {
  if (masterFlowcharts[art.slug]) {
    art.diagram = masterFlowcharts[art.slug];
    matched++;
  } else {
    console.warn(`No master flowchart for slug: ${art.slug}`);
  }
}

console.log(`Updated ${matched} / ${articles.length} articles with enriched master flowcharts!`);

// Reconstruct file
const updatedContent = content.substring(0, startIndex + prefix.length) +
  JSON.stringify(articles, null, 2) +
  content.substring(endIndex);

fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully wrote updated src/data/knowledgeData.ts!');
