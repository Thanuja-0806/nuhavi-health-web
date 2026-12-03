import re

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    scripts_text = f.read()

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    k_text = f.read()

scripts = re.findall(r'\{\s*"id":\s*"([^"]+)",\s*"title":\s*"([^"]+)",[\s\S]*?"videoSrc":\s*"([^"]+)"', scripts_text)

print(f"Scripts in explainerScripts.ts: {len(scripts)}")
for sid, title, src in scripts:
    # check if this src is in knowledgeData.ts
    found = src in k_text
    print(f"[{sid}] {title} -> {src} | In knowledgeData: {found}")
