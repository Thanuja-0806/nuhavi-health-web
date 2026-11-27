with open(r'scratch\index_clean.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re

# Find all a tags
links = re.findall(r'<a\s+[^>]*href=["\']([^"\']*)["\'][^>]*>(.*?)</a>', c, re.DOTALL)
print(f"Total links in index_clean.html: {len(links)}")
for href, text in links:
    clean = re.sub(r'<[^>]+>', '', text).strip()
    clean = ' '.join(clean.split())
    print(f"  {clean[:40]:40} -> {href}")
