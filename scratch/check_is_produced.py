import json
import re

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's check isProduced in each script
chunks = text.split('{\n    "id":')
print(f"Total script chunks: {len(chunks)-1}")

for c in chunks[1:]:
    sid = c.split('"')[1]
    title_m = re.search(r'"title":\s*"([^"]+)"', c)
    title = title_m.group(1) if title_m else ""
    is_prod_m = re.search(r'"isProduced":\s*(true|false)', c)
    is_prod = is_prod_m.group(1) if is_prod_m else "not set"
    vsrc_m = re.search(r'"videoSrc":\s*"([^"]+)"', c)
    vsrc = vsrc_m.group(1) if vsrc_m else ""
    print(f"[{sid}] {title}: isProduced={is_prod}, videoSrc={vsrc}")
