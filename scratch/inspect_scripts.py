import re

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# find all scripts with isProduced
for block in text.split('{\n    "id":'):
    if not block.strip():
        continue
    id_match = re.search(r'^\s*"([^"]+)"', block)
    title_match = re.search(r'"title":\s*"([^"]+)"', block)
    is_produced = re.search(r'"isProduced":\s*([a-zA-Z]+)', block)
    video_src = re.search(r'"videoSrc":\s*"([^"]+)"', block)
    if id_match:
        sid = id_match.group(1)
        title = title_match.group(1) if title_match else ""
        prod = is_produced.group(1) if is_produced else "false"
        vsrc = video_src.group(1) if video_src else "None"
        print(f"{sid} | {prod} | {vsrc} | {title}")
