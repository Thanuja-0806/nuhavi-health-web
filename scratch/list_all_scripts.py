import re

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# match every script object in the list
blocks = text.split('{')
print(f"Total blocks: {len(blocks)}")

count = 0
for b in blocks:
    if '"id":' in b or "'id':" in b or 'id:' in b:
        id_m = re.search(r'["\']?id["\']?:\s*["\']([^"\']+)["\']', b)
        title_m = re.search(r'["\']?title["\']?:\s*["\']([^"\']+)["\']', b)
        prod_m = re.search(r'["\']?isProduced["\']?:\s*(true|false)', b)
        src_m = re.search(r'["\']?videoSrc["\']?:\s*["\']([^"\']+)["\']', b)
        
        if id_m:
            count += 1
            sid = id_m.group(1)
            title = title_m.group(1) if title_m else 'No title'
            is_prod = prod_m.group(1) if prod_m else 'false'
            vsrc = src_m.group(1) if src_m else 'No video'
            print(f"{sid} | {title} | produced={is_prod} | src={vsrc}")

print(f"Total scripts found: {count}")
