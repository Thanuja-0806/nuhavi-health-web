const fs = require('fs');

const content = fs.readFileSync('src/data/specialtyArticlesData.ts', 'utf8');

const regex = /'([a-z-]+)':\s*\{\s*popular:\s*\[([\s\S]*?)\],\s*latest:\s*\[([\s\S]*?)\]/g;
let m;
const allArticles = [];
while ((m = regex.exec(content)) !== null) {
  const spec = m[1];
  const parseItems = (str, type) => {
    const itemRegex = /num:\s*['"]([^'"]+)['"],\s*title:\s*['"]([^'"]+)['"],\s*href:\s*['"]([^'"]+)['"],\s*slug:\s*['"]([^'"]+)['"]/g;
    let item;
    while ((item = itemRegex.exec(str)) !== null) {
      allArticles.push({
        specialty: spec,
        type: type,
        num: item[1],
        title: item[2],
        href: item[3],
        slug: item[4]
      });
    }
  };
  parseItems(m[2], 'popular');
  parseItems(m[3], 'latest');
}

console.log('Total article entries in specialtyArticlesData.ts:', allArticles.length);
fs.writeFileSync('scratch/all_specialtyArticlesData_entries.json', JSON.stringify(allArticles, null, 2), 'utf8');
console.log('Written to scratch/all_specialtyArticlesData_entries.json');
