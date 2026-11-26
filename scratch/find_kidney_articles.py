import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

matches = [m.start() for m in re.finditer(r'"specialtySlug":\s*"kidney-transplant"', text)]
print(f'Matches for kidney-transplant articles: {len(matches)}')
for idx in matches:
    id_start = text.rfind('"id":', 0, idx)
    block = text[id_start:idx+300]
    id_m = re.search(r'"id":\s*"([^"]+)"', block)
    slug_m = re.search(r'"slug":\s*"([^"]+)"', block)
    title_m = re.search(r'"title":\s*"([^"]+)"', block)
    print(f"ID: {id_m.group(1) if id_m else 'N/A'}, Slug: {slug_m.group(1) if slug_m else 'N/A'}, Title: {title_m.group(1) if title_m else 'N/A'}")
