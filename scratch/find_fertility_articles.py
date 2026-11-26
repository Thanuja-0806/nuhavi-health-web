with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'"id":\s*"(art-\d+)".*?"slug":\s*"([^"]+)".*?"specialtySlug":\s*"([^"]+)"', text, re.DOTALL)
print(f"Total articles found: {len(matches)}")
for aid, slug, spec in matches:
    if 'ivf' in slug or 'fertility' in slug or 'ivf' in spec or 'fertility' in spec:
        print(f"{aid} | {slug} | {spec}")
