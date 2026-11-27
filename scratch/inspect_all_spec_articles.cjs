const fs = require('fs');

const content = fs.readFileSync('src/data/specialtyArticlesData.ts', 'utf8');

// Parse specialtyPopularLatestMap
const regex = /'([a-z-]+)':\s*\{\s*popular:\s*\[([\s\S]*?)\],\s*latest:\s*\[([\s\S]*?)\]/g;
let m;
const allBySpec = {};
while ((m = regex.exec(content)) !== null) {
  const spec = m[1];
  const popStr = m[2];
  const latStr = m[3];
  
  const parseItems = (str) => {
    const itemRegex = /title:\s*['"]([^'"]+)['"],\s*href:\s*['"]([^'"]+)['"],\s*slug:\s*['"]([^'"]+)['"]/g;
    let item;
    const items = [];
    while ((item = itemRegex.exec(str)) !== null) {
      items.push({ title: item[1], href: item[2], slug: item[3] });
    }
    return items;
  };

  const pop = parseItems(popStr);
  const lat = parseItems(latStr);
  
  allBySpec[spec] = { popular: pop, latest: lat };
}

console.log('Specialties found in specialtyArticlesData.ts:', Object.keys(allBySpec));
for (const [spec, data] of Object.entries(allBySpec)) {
  const uniqueSlugs = new Set([...data.popular.map(x => x.slug), ...data.latest.map(x => x.slug)]);
  console.log(`${spec}: ${data.popular.length} pop, ${data.latest.length} lat (${uniqueSlugs.size} unique slugs)`);
}
