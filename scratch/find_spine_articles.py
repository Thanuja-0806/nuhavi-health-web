import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# find all specialties
specs = set(re.findall(r"specialty:\s*'([^']+)'", text))
print("Specialties in knowledgeData.ts:", specs)

# find any articles mentioning spine
for art in text.split("id: 'art-")[1:]:
    full_art = "id: 'art-" + art
    art_id = re.search(r"id:\s*'([^']+)'", full_art)
    title = re.search(r"title:\s*'([^']+)'", full_art)
    slug = re.search(r"slug:\s*'([^']+)'", full_art)
    if 'spine' in (slug.group(1) if slug else '').lower() or 'spine' in (title.group(1) if title else '').lower():
        print(f"Spine match: art-{art_id.group(1) if art_id else ''} | {slug.group(1) if slug else ''} | {title.group(1) if title else ''}")
