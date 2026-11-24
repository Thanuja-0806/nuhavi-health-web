import re

with open('src/pages/en/index.astro', 'r', encoding='utf-8') as f:
    c = f.read()

links = re.findall(r'href=["\']([^"\']+)["\']', c)
for l in sorted(set(links)):
    print(' ', l)
