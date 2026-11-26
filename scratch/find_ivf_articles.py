with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re
articles = text.split("id: 'art-")
for art in articles[1:]:
    full = "id: 'art-" + art
    aid = re.search(r"id:\s*'([^']+)'", full)
    title = re.search(r"title:\s*'([^']+)'", full)
    slug = re.search(r"slug:\s*'([^']+)'", full)
    spec = re.search(r"specialtySlug:\s*'([^']+)'", full)
    if spec and spec.group(1) == 'ivf':
        print(f"art-{aid.group(1) if aid else ''} | {slug.group(1) if slug else ''} | {title.group(1) if title else ''}")
