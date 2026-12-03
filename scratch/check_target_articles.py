with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re

target_ids = ['art-020', 'art-021', 'art-106', 'art-108', 'art-068', 'art-069', 'art-057', 'art-059', 'art-116', 'art-117', 'art-146', 'art-153', 'art-136', 'art-137', 'art-127', 'art-128']

articles = re.split(r'\n\s*\{\s*\"id\":\s*\"(art-\d+)\"', text)

for i in range(1, len(articles), 2):
    art_id = articles[i]
    content = articles[i+1]
    if art_id in target_ids:
        title_m = re.search(r'\"title\":\s*\"([^\"]+)\"', content)
        slug_m = re.search(r'\"slug\":\s*\"([^\"]+)\"', content)
        has_v = 'videoExplainer' in content
        v_src = re.search(r'\"videoSrc\":\s*\"([^\"]+)\"', content)
        print(f"[{art_id}] {title_m.group(1)} | has_video: {has_v} | videoSrc: {v_src.group(1) if v_src else 'None'}")
