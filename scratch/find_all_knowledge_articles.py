import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# find all article objects: "id": "art-..."
article_chunks = text.split('"id": "')
print(f"Total articles found: {len(article_chunks)-1}")

articles = []
for chunk in article_chunks[1:]:
    art_id = chunk.split('"')[0]
    slug_m = re.search(r'"slug":\s*"([^"]+)"', chunk)
    slug = slug_m.group(1) if slug_m else ""
    spec_m = re.search(r'"specialtySlug":\s*"([^"]+)"', chunk)
    spec = spec_m.group(1) if spec_m else ""
    title_m = re.search(r'"title":\s*"([^"]+)"', chunk)
    title = title_m.group(1) if title_m else ""
    
    # check if has videoExplainer
    has_video = '"videoExplainer":' in chunk
    video_title = ""
    video_src = ""
    if has_video:
        vt_m = re.search(r'"videoExplainer":\s*\{[\s\S]*?"title":\s*"([^"]+)"', chunk)
        vs_m = re.search(r'"videoExplainer":\s*\{[\s\S]*?"videoSrc":\s*"([^"]+)"', chunk)
        if vt_m: video_title = vt_m.group(1)
        if vs_m: video_src = vs_m.group(1)
    
    articles.append({
        "id": art_id,
        "slug": slug,
        "specialtySlug": spec,
        "title": title,
        "has_video": has_video,
        "video_title": video_title,
        "video_src": video_src
    })

print(f"\nArticles with videoExplainer: {len([a for a in articles if a['has_video']])}")
for a in articles:
    if a['has_video']:
        print(f"[{a['specialtySlug']}] {a['slug']} -> {a['video_title']} ({a['video_src']})")
