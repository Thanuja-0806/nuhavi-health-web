with open(r'src\pages\en\hospitals\index.astro', 'r', encoding='utf-8') as f:
    c = f.read()

import re
print("Length of hospitals/index.astro:", len(c))
# find all section tags or div class names
sections = re.findall(r'<section[^>]*class=["\']([^"\']*)["\'][^>]*>', c)
print("Sections in existing hospitals:", sections)
headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', c, re.DOTALL)
print("Headings in existing hospitals:")
for tag, h in headings:
    clean = re.sub(r'<[^>]+>', '', h).strip()
    print(f"  <{tag}> {clean}")
