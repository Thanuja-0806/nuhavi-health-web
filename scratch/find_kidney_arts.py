with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re

# Find all articles
# Each article starts with: { "id": "art-XXX",
articles = re.split(r'\n\s*\{\s*\"id\":\s*\"(art-\d+)\"', text)

print(f"Total split sections: {len(articles)}")
# articles[0] is header
# then articles[1] is art-id, articles[2] is article content, articles[3] is art-id, articles[4] is article content...

for i in range(1, len(articles), 2):
    art_id = articles[i]
    content = articles[i+1]
    
    spec_m = re.search(r'\"specialtySlug\":\s*\"([^\"]+)\"', content)
    spec_slug = spec_m.group(1) if spec_m else "unknown"
    
    slug_m = re.search(r'\"slug\":\s*\"([^\"]+)\"', content)
    slug = slug_m.group(1) if slug_m else "unknown"
    
    title_m = re.search(r'\"title\":\s*\"([^\"]+)\"', content)
    title = title_m.group(1) if title_m else "unknown"
    
    if any(k in slug.lower() or k in title.lower() or k in spec_slug.lower() for k in ['kidney', 'nephrology', 'renal']):
        print(f"[{art_id}] spec: {spec_slug} | slug: {slug} | title: {title}")
