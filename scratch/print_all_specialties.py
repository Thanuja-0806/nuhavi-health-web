import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

pos = c.find('export const specialtyCategories')
end = c.find('];', pos)
cat_text = c[pos:end]

slugs = re.findall(r'slug:\s*[\'"]([^\'"]+)[\'"]', cat_text)
titles = re.findall(r'title:\s*[\'"]([^\'"]+)[\'"]', cat_text)
for s, t in zip(slugs, titles):
    print(f"{t:30} -> /en/knowledge-centre/{s}/")
