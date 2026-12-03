import os

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

current_slug = None
current_title = None
articles_with_video = []

for i, line in enumerate(lines):
    line_s = line.strip()
    if line_s.startswith("slug:"):
        current_slug = line_s.split(":")[1].strip(" '\",")
    if line_s.startswith("title:") and current_slug:
        current_title = line_s.split(":", 1)[1].strip(" '\",")
    if "videoExplainer:" in line_s and "null" not in line_s:
        # read next lines for videoSrc
        v_src = ""
        v_title = ""
        for j in range(i+1, min(i+15, len(lines))):
            if "videoSrc:" in lines[j]:
                v_src = lines[j].split(":", 1)[1].strip(" '\",")
            if "title:" in lines[j] and not v_title:
                v_title = lines[j].split(":", 1)[1].strip(" '\",")
            if "}" in lines[j]:
                break
        articles_with_video.append((current_slug, current_title, v_title, v_src))

print(f"Total articles with videoExplainer: {len(articles_with_video)}")
for item in articles_with_video:
    vid_file = os.path.join('public', item[3].lstrip('/'))
    print(f"Slug: {item[0]} | Video: {item[3]} (Exists: {os.path.exists(vid_file)})")
