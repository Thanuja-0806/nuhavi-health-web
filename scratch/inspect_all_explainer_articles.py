import json, re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as fp:
    c = fp.read()

# find all occurrences of "videoExplainer": { ... }
# Let's find by regex
matches = re.findall(r'"videoExplainer"\s*:\s*\{([^}]+)\}', c)
print(f'Total videoExplainer blocks found: {len(matches)}')
for i, m in enumerate(matches):
    vid = re.search(r'"videoSrc"\s*:\s*"([^"]+)"', m)
    title = re.search(r'"title"\s*:\s*"([^"]+)"', m)
    print(f'{i+1}: {title.group(1) if title else "No Title"} -> {vid.group(1) if vid else "No Vid"}')
