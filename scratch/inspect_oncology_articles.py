import re

with open("src/data/knowledgeData.ts", "r", encoding="utf-8") as f:
    content = f.read()

# Let's search for "specialtySlug": "oncology"
pos = 0
while True:
    pos = content.find('"specialtySlug": "oncology"', pos)
    if pos == -1:
        break
    start = content.rfind('{', 0, pos)
    # find id, title, slug
    snippet = content[start:start+1200]
    id_m = re.search(r'"id":\s*"(art-\d+)"', snippet)
    slug_m = re.search(r'"slug":\s*"(.*?)"', snippet)
    title_m = re.search(r'"title":\s*"(.*?)"', snippet)
    has_video = '"videoExplainer"' in snippet
    print(f"ID: {id_m.group(1) if id_m else '?'}, Slug: {slug_m.group(1) if slug_m else '?'}, Title: {title_m.group(1) if title_m else '?'}, Video: {has_video}")
    pos += 25
