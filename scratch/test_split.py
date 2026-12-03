import os
import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Split articles by 'slug:' or '"slug":'
article_blocks = re.split(r'[{\s](?:slug|"slug"):\s*["\']', text)
print(f"Total blocks split: {len(article_blocks)}")

articles_with_video = []

for block in article_blocks[1:]:
    slug_match = re.match(r'^([^"\']+)', block)
    if not slug_match:
        continue
    slug = slug_match.group(1)
    
    # Check if videoExplainer exists in this block
    ve_match = re.search(r'(?:"videoExplainer"|videoExplainer):\s*\{([^}]+)\}', block)
    if ve_match:
        ve_body = ve_match.group(1)
        src_m = re.search(r'(?:"videoSrc"|videoSrc):\s*["\']([^"\']+)["\']', ve_body)
        title_m = re.search(r'(?:"title"|title):\s*["\']([^"\']+)["\']', ve_body)
        v_src = src_m.group(1) if src_m else 'None'
        v_title = title_m.group(1) if title_m else 'None'
        articles_with_video.append((slug, v_title, v_src))

print(f"Total articles with videoExplainer: {len(articles_with_video)}")
for item in articles_with_video:
    vid_file = os.path.join('public', item[2].lstrip('/'))
    print(f"- Article: {item[0]} -> Video: {item[2]} (Exists on disk: {os.path.exists(vid_file)})")
