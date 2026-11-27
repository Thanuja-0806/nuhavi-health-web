import re

with open(r'scratch\ar_clean.html', 'r', encoding='utf-8') as f:
    c = f.read()

headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', c, re.DOTALL)
print(f"Total headings in Arabic: {len(headings)}")
for tag, h in headings:
    clean = re.sub(r'<[^>]+>', '', h).strip()
    clean = ' '.join(clean.split())
    print(f"  <{tag}> {clean}")
