import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

slugs = set(re.findall(r'specialtySlug:\s*[\'"]([^\'"]+)[\'"]', c))
print("Specialty slugs found in knowledgeData.ts:")
for s in sorted(slugs):
    # find one title
    m = re.search(r'specialtySlug:\s*[\'"]' + s + r'[\'"].*?specialtyTitle:\s*[\'"]([^\'"]+)[\'"]', c, re.DOTALL)
    title = m.group(1) if m else "Unknown"
    print(f"  {s:25} -> {title}")
