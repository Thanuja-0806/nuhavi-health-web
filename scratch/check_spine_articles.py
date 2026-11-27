import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

articles = text.split("id: 'art-")
for art in articles[1:]:
    full_art = "id: 'art-" + art
    art_id = re.search(r"id:\s*'([^']+)'", full_art)
    title = re.search(r"title:\s*'([^']+)'", full_art)
    slug = re.search(r"slug:\s*'([^']+)'", full_art)
    specialty = re.search(r"specialty:\s*'([^']+)'", full_art)
    has_video = "videoExplainer:" in full_art[:1500]
    
    if specialty and 'spine' in specialty.group(1).lower():
        print(f"{art_id.group(1) if art_id else '??'} | {slug.group(1) if slug else '??'} | Video: {has_video} | {title.group(1) if title else '??'}")
