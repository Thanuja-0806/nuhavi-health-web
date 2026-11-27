with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'\"id\":\s*\"(art-\d+)\".*?\"slug\":\s*\"([^\"]+)\".*?\"title\":\s*\"([^\"]+)\".*?\"videoExplainer\":\s*\{([^\}]+)\}', text, re.DOTALL)

print("Articles with videoExplainer:")
for m in matches:
    art_id, slug, title, v_body = m.groups()
    v_src = re.search(r'\"videoSrc\":\s*\"([^\"]+)\"', v_body)
    src_val = v_src.group(1) if v_src else "N/A"
    print(f"[{art_id}] slug: {slug} | videoSrc: {src_val} | title: {title}")
