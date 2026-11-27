with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'"id":\s*"(art-\d+)".*?"slug":\s*"([^"]+)".*?"specialtySlug":\s*"([^"]+)"', text, re.DOTALL)
for aid, slug, spec in matches:
    if 'bone-marrow' in spec or 'bmt' in spec or 'bone-marrow' in slug or 'transplant' in slug:
        print(f"{aid} | {slug} | {spec}")
