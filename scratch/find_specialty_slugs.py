import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

# find specialties array
m = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"]\s*,\s*title:\s*[\'"]([^\'"]+)[\'"]\s*,\s*slug:\s*[\'"]([^\'"]+)[\'"]', c)
print(f"Found {len(m)} specialties:")
for sp_id, title, slug in m:
    print(f"  {title:35} -> slug: {slug}")
