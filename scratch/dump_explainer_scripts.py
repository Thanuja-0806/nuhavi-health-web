import re

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# find all objects in explainerScriptsList
scripts = re.findall(r'\{\s*"id":\s*"([^"]+)",\s*"title":\s*"([^"]+)",\s*"specialtySlug":\s*"([^"]+)",[\s\S]*?"videoSrc":\s*"([^"]+)"', text)
print(f"Total scripts found: {len(scripts)}")
for s in scripts:
    print(s)
