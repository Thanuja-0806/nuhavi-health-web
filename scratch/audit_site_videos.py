import os, re, json

print("=== SCANNING FOR ALL VIDEO USAGES ACROSS THE WEBSITE ===")

# 1. Main videos page
videos_page = 'src/pages/en/videos/index.astro'
if os.path.exists(videos_page):
    print(f"Found main videos page: {videos_page}")
    with open(videos_page, 'r', encoding='utf-8') as f:
        vcontent = f.read()
    # Check for video array or data imports
    video_matches = re.findall(r'(\/[^\s\'\"]+\.mp4)', vcontent)
    print(f"  Direct mp4 matches in videos page: {set(video_matches)}")

# 2. Knowledge articles
knowledge_data = 'src/data/knowledgeData.ts'
if os.path.exists(knowledge_data):
    with open(knowledge_data, 'r', encoding='utf-8') as f:
        kd = f.read()
    articles = re.split(r'\n\s*\{\s*\"id\":\s*\"(art-\d+)\"', kd)
    print(f"Found {len(articles)//2} articles in knowledgeData.ts")
    articles_with_video = []
    for i in range(1, len(articles), 2):
        art_id = articles[i]
        c = articles[i+1]
        if 'videoExplainer' in c:
            v_match = re.search(r'\"videoExplainer\":\s*\{([^\}]+)\}', c)
            v_src = re.search(r'\"videoSrc\":\s*\"([^\"]+)\"', c)
            title_m = re.search(r'\"title\":\s*\"([^\"]+)\"', c)
            slug_m = re.search(r'\"slug\":\s*\"([^\"]+)\"', c)
            spec_m = re.search(r'\"specialtySlug\":\s*\"([^\"]+)\"', c)
            articles_with_video.append({
                'id': art_id,
                'title': title_m.group(1) if title_m else '',
                'slug': slug_m.group(1) if slug_m else '',
                'specialty': spec_m.group(1) if spec_m else '',
                'videoSrc': v_src.group(1) if v_src else 'N/A'
            })
    print(f"Articles with videoExplainer ({len(articles_with_video)}):")
    for a in articles_with_video:
        print(f"  [{a['id']}] {a['specialty']} / {a['slug']} -> {a['videoSrc']} ({a['title']})")

# 3. Explainer scripts data
explainer_data = 'src/data/explainerScripts.ts'
if os.path.exists(explainer_data):
    print(f"Found explainerScripts.ts: {explainer_data}")
    with open(explainer_data, 'r', encoding='utf-8') as f:
        ed = f.read()
    scripts_matches = re.findall(r'(\/[^\s\'\"]+\.mp4)', ed)
    print(f"  Direct mp4 matches in explainerScripts.ts: {set(scripts_matches)}")

# 4. Search entire src for any other mp4 references
print("\nSearching entire src/ for other .mp4 references:")
for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith(('.astro', '.ts', '.js', '.jsx', '.tsx', '.json')):
            fp = os.path.join(root, file)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
                matches = re.findall(r'([^\s\'\"\`]+\.mp4)', content)
                if matches and fp not in [knowledge_data, explainer_data]:
                    print(f"  {fp}: {set(matches)}")
