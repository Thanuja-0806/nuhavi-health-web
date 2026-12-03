import os
import re

print("=== 1. VIDEOS IN public/videos ===")
if os.path.exists('public/videos'):
    for f in sorted(os.listdir('public/videos')):
        if f.endswith('.mp4'):
            print(f, f"({os.path.getsize(os.path.join('public/videos', f))} bytes)")

print("\n=== 2. READING src/data/explainerScripts.ts ===")
if os.path.exists('src/data/explainerScripts.ts'):
    with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
        content = f.read()
    # find all video objects
    topics = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"]', content)
    titles = re.findall(r'title:\s*[\'"]([^\'"]+)[\'"]', content)
    print("Found video IDs in explainerScripts.ts:")
    for t in topics:
        print(" -", t)

print("\n=== 3. ARTICLES IN knowledgeData.ts WITH videoExplainer ===")
with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    k_content = f.read()

# Let's find article definitions
# Each article has slug: '...', specialtySlug: '...', title: '...'
article_blocks = k_content.split("slug: '")
print(f"Total article blocks split by slug: {len(article_blocks)-1}")

articles_info = []
for block in article_blocks[1:]:
    slug = block.split("'")[0]
    spec_m = re.search(r"specialtySlug:\s*'([^']+)'", block)
    spec = spec_m.group(1) if spec_m else "unknown"
    title_m = re.search(r"title:\s*'([^']+)'", block)
    title = title_m.group(1) if title_m else "unknown"
    has_video = "videoExplainer:" in block
    video_src = ""
    if has_video:
        v_m = re.search(r"videoSrc:\s*'([^']+)'", block)
        if v_m:
            video_src = v_m.group(1)
    articles_info.append({"slug": slug, "specialty": spec, "title": title, "has_video": has_video, "video_src": video_src})

articles_with_video = [a for a in articles_info if a["has_video"]]
print(f"\nArticles currently with videoExplainer: {len(articles_with_video)}")
for a in articles_with_video:
    print(f"  {a['specialty']}/{a['slug']} -> {a['video_src']}")
