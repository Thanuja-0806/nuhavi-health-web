with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

articles_with_video = []
lines = text.splitlines()
cur_slug = ''
for i, l in enumerate(lines):
    if '"slug":' in l or "'slug':" in l or 'slug:' in l:
        parts = l.split(':')
        if len(parts) > 1:
            cur_slug = parts[1].strip().strip('",\'')
    if 'videoExplainer:' in l or '"videoExplainer":' in l or "'videoExplainer':" in l:
        articles_with_video.append(cur_slug)

print('Articles with videoExplainer in knowledgeData.ts:')
for a in articles_with_video:
    print(' -', a)
print('Total count:', len(articles_with_video))
